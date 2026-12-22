import { loadLedger, saveLedger } from "./storage.js";
import { addTransaction } from "./ledger.js";
import { totalsByType, totalsByMonth, topContacts } from "./summary.js";
import { formatMoney, formatDate } from "./format.js";

const FILE = "data/transactions.json";
const [command, type, amount, who] = process.argv.slice(2);
const ledger = await loadLedger(FILE);

if (command === "add") {
  addTransaction(ledger, { type, amount, contact: who });
  await saveLedger(FILE, ledger);
  console.log("Added. Balance:", formatMoney(ledger.balance));
} else if (command === "list") {
  for (const t of ledger.transactions) {
    console.log(formatDate(t.date), t.type, formatMoney(t.amount), "fee", t.fee, t.contact || "");
  }
  console.log("Balance:", formatMoney(ledger.balance));
} else if (command === "summary") {
  console.log(totalsByType(ledger.transactions));
  console.log(totalsByMonth(ledger.transactions));
  console.log(topContacts(ledger.transactions));
} else {
  console.log("Usage: add <type> <amount> <who> | list | summary");
}
