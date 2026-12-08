# SHIP-LOCK v1: 3 locks, 3 tests, 80% coverage, 0 errors — one-shot TypeScript, no proof, no ship

[![make.fun bounty](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/muhamadyusufseptian6-lab/makefun-u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/muhamadyusufseptian6-lab/makefun-u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula a developer pastes to an AI coding agent to ship a
clean, zero-bug TypeScript app in one shot. `main.ts` writes the formula to
`entry.txt` (800 characters).

## The formula (what `main.ts` writes)

**SHIP-LOCK v1** — one mechanism, three locks:

1. **STRICT** — strict mode on. No `any`, no `as`, no `// @ts-ignore`, no `!`.
   Every function typed, every input validated at the boundary, every error a
   named Error, logged with context, with an actionable message.
2. **PROOF** — 3 tests first (happy path, edge case, failure case), 80%
   coverage. Then `tsc --noEmit`, `npm run lint`, `npm test` — all 3 green,
   0 errors, 0 warnings, or the build does not exist.
3. **VERIFY** — run the app end to end, paste commands + output as proof,
   then a second agent re-runs it cold. If they find 1 flaw, it is not
   shipped — fix it and re-run all 3 locks.

No proof, no ship.

Placeholders `[APP]`, `[STACK]`, `[FEATURES]` make it reusable across any
project: swap them in, the 3 locks never change.

## Run

```sh
npx tsx main.ts   # writes entry.txt to $MAKEFUN_OUTPUT_DIR, /output, or ./output
```

Deterministic: two runs produce byte-identical `entry.txt`
(sha256 `766c3f35eb7827651c71390301d9c62127be0846c1fed1054ba226fc7b14676c`).

## Referral

Built with make.fun — referral code `515temp1`.
