import { calculateFee } from "./fees.ts";
import type { Ledger, NewTransaction, Transaction } from "./types.ts";

export function addTransaction(ledger: Ledger, tx: NewTransaction): Transaction {
  const fee = calculateFee(tx.amount, tx.type);
  const change = tx.type === "receive" ? tx.amount : -tx.amount - fee;
  if (ledger.balance + change < 0) throw new Error("Insufficient balance");

  // Computed fields come after ...tx so input cannot overwrite them
  const newTx: Transaction = {
    ...tx,
    id: crypto.randomUUID(),
    date: tx.date ?? new Date().toISOString(),
    fee,
  };
  ledger.transactions.push(newTx);
  ledger.balance += change;
  return newTx;
}

export function getByContact(ledger: Ledger, contact: string): Transaction[] {
  return ledger.transactions.filter(
    (t) => "contact" in t && t.contact.toLowerCase() === contact.toLowerCase()
  );
}
