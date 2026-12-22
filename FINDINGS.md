# Findings
Name: <UTUJE ANGE FIDELE> (working individually)

With checkJs alone there were 21 errors, all implicit `any` (TS7006 / TS7053): missing types rather than proven bugs.

## Revealed by the compiler once types existed
| # | Bug / risk | File | How TypeScript found it | Fix |
|---|---|---|---|---|
| 1 | CLI amount is a string, so a receive could concatenate onto the balance | cli | TS2322: string not assignable to number | parseAmount |
| 2 | Any word was accepted as a transaction type | cli | TS2322: string not assignable to TransactionType | parseType |
| 3 | List assumed every transaction has a contact | cli | TS2339 on `contact` | switch with assertNever |
| 4 | getByContact assumed every transaction has a contact | ledger | TS2339 (when typing the original logic) | `"contact" in t` |
| 5 | Top contacts could include an "undefined" contact | summary | TS2339 (when typing the original logic) | skip entries without contact |

## Found by review (the compiler did not flag these)
| # | Bug / risk | File | Fix |
|---|---|---|---|
| 6 | Read errors and corrupt files became an empty ledger | storage | only ENOENT starts empty; validate data |
| 7 | Input could overwrite fee, id or date | ledger | computed fields after `...tx` |
| 8 | Ids could collide | ledger | crypto.randomUUID() |
| 9 | Zero or negative amounts accepted | fees | RangeError |
| 10 | Balance could go negative | ledger | "Insufficient balance" (my own added rule) |
