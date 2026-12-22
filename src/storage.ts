import { readFile, writeFile } from "node:fs/promises";
import type { Ledger, Transaction } from "./types.ts";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isTransaction(v: unknown): v is Transaction {
  if (!isRecord(v)) return false;
  const base =
    typeof v.id === "string" &&
    typeof v.amount === "number" &&
    typeof v.fee === "number" &&
    typeof v.date === "string" &&
    (v.note === undefined || typeof v.note === "string");
  if (!base) return false;
  switch (v.type) {
    case "send":
    case "receive":
      return typeof v.contact === "string";
    case "withdraw":
      return typeof v.agentCode === "string";
    case "airtime":
      return typeof v.phone === "string";
    default:
      return false;
  }
}

function isLedger(value: unknown): value is Ledger {
  return (
    isRecord(value) &&
    typeof value.owner === "string" &&
    typeof value.balance === "number" &&
    Array.isArray(value.transactions) &&
    value.transactions.every(isTransaction)
  );
}

export async function loadLedger(file: string): Promise<Ledger> {
  try {
    const raw: unknown = JSON.parse(await readFile(file, "utf8"));
    if (!isLedger(raw)) throw new Error("Ledger file is corrupted");
    return raw;
  } catch (err) {
    // Only a missing file means "start empty"; never hide corruption
    if (err instanceof Error && "code" in err && err.code === "ENOENT") {
      return { owner: "me", balance: 0, transactions: [] };
    }
    throw err;
  }
}

export async function saveLedger(file: string, ledger: Ledger): Promise<void> {
  await writeFile(file, JSON.stringify(ledger, null, 2));
}
