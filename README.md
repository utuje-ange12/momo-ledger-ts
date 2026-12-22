\# momo-ledger-ts



A small Node.js command-line app that records mobile money transactions

(send, receive, withdraw, airtime), migrated from JavaScript to strict TypeScript.



Author: UTUJE ANGE FIDELE && AKOGUTETA LAURA ANAISE



\## Requirements

\- Node.js 22.18 or newer

\- Git



\## Setup

```bash

npm install

```



\## Usage

Run these after the migration is complete:

```bash

node src/cli.ts list

node src/cli.ts summary

node src/cli.ts add send 5000 Aline

```



\## Checks

```bash

npm run typecheck

npm test

```



\## Documents

\- SUSPECTS.md: risks noted before migrating

\- FINDINGS.md: bugs found by the compiler and by review

