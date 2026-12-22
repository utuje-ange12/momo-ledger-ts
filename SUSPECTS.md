# Suspects (written before migrating)
Name: <UTUJE ANGE FIDELE> (working individually)

- cli.js: amount comes from the command line as a string.
- cli.js: the transaction type is never validated.
- storage.js: every read error returns an empty ledger, so the next save could wipe real data.
- ledger.js: `...tx` comes after `fee`, `id` and `date`, so input can overwrite them.
- ledger.js: Date.now() ids can collide.
- ledger.js: no check for insufficient balance.
- fees.js: zero and negative amounts are accepted.
- summary.js / cli.js: `contact` does not exist for airtime or withdrawals.
