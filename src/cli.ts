import { loadLedger, saveLedger } from "./storage.ts";
import { addTransaction } from "./ledger.ts";
import { totalsByType, totalsByMonth, topContacts } from "./summary.ts";
import { formatMoney, formatDate } from "./format.ts";
import type { NewTransaction, Transaction, TransactionType } from "./types.ts";

const FILE = "data/transactions.json";

function parseAmount(input: string | undefined): number {
  const n = Number(input);
  if (!input || !Number.isInteger(n) || n <= 0) {
    throw new Error(`Invalid amount "${input}". Use a whole number of RWF, e.g. 5000.`);
  }
  return n;
}

function parseType(input: string | undefined): TransactionType {
  const types = ["send", "receive", "withdraw", "airtime"] as const;
  const match = types.find((t) => t === input);
  if (match) return match;
  throw new Error(`Type must be one of: ${types.join(", ")}`);
}

function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

function buildTransaction(type: TransactionType, amount: number, who: string): NewTransaction {
  switch (type) {
    case "send":
    case "receive":
      return { type, amount, contact: who };
    case "withdraw":
      return { type, amount, agentCode: who };
    case "airtime":
      return { type, amount, phone: who };
    default:
      return assertNever(type);
  }
}

function detail(t: Transaction): string {
  switch (t.type) {
    case "send":
    case "receive":
      return t.contact;
    case "withdraw":
      return `agent ${t.agentCode}`;
    case "airtime":
      return t.phone;
    default:
      return assertNever(t);
  }
}

async function main(): Promise<void> {
  const [command, type, amount, who] = process.argv.slice(2);
  const ledger = await loadLedger(FILE);

  if (command === "add") {
    if (!who) throw new Error("Missing contact, agent code or phone number");
    addTransaction(ledger, buildTransaction(parseType(type), parseAmount(amount), who));
    await saveLedger(FILE, ledger);
    console.log("Added. Balance:", formatMoney(ledger.balance));
  } else if (command === "list") {
    for (const t of ledger.transactions) {
      console.log(formatDate(t.date), t.type, formatMoney(t.amount), "fee", t.fee, detail(t));
    }
    console.log("Balance:", formatMoney(ledger.balance));
  } else if (command === "summary") {
    console.log(totalsByType(ledger.transactions));
    console.log(totalsByMonth(ledger.transactions));
    console.log(topContacts(ledger.transactions));
  } else {
    console.log("Usage: add <type> <amount> <who> | list | summary");
  }
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
