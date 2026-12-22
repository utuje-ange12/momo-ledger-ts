import { calculateFee } from "./fees.ts";

export function addTransaction(ledger, tx) {
  const fee = calculateFee(tx.amount, tx.type);
  const newTx = {
    id: String(Date.now()),
    date: tx.date || new Date().toISOString(),
    fee,
    ...tx,
  };
  ledger.transactions.push(newTx);
  ledger.balance += tx.type === "receive" ? tx.amount : -tx.amount - fee;
  return newTx;
}

export function getByContact(ledger, contact) {
  return ledger.transactions.filter(
    (t) => t.contact && t.contact.toLowerCase() === contact.toLowerCase()
  );
}
