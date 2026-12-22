import { describe, expect, it } from "vitest";
import { calculateFee } from "../src/fees.ts";
import { addTransaction } from "../src/ledger.ts";

describe("calculateFee", () => {
  it("handles band edges", () => {
    expect(calculateFee(1000, "send")).toBe(20);
    expect(calculateFee(1001, "send")).toBe(100);
    expect(calculateFee(5000, "receive")).toBe(0);
  });
  it("rejects zero and negatives", () => {
    expect(() => calculateFee(0, "send")).toThrow(RangeError);
    expect(() => calculateFee(-5, "send")).toThrow(RangeError);
  });
});

describe("addTransaction", () => {
  it("deducts amount and fee", () => {
    const ledger = { owner: "me", balance: 5000, transactions: [] };
    addTransaction(ledger, { type: "send", amount: 1000, contact: "Aline" });
    expect(ledger.balance).toBe(3980);
  });
  it("blocks overdrafts without changing the ledger", () => {
    const ledger = { owner: "me", balance: 100, transactions: [] };
    expect(() => addTransaction(ledger, { type: "send", amount: 1000, contact: "A" })).toThrow();
    expect(ledger).toEqual({ owner: "me", balance: 100, transactions: [] });
  });
});
