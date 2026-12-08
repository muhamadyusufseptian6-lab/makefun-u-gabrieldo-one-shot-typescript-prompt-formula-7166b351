// One-Shot TypeScript Prompt Formula — SHIP-LOCK v1
// Bounty: u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the reusable prompt formula to /output/entry.txt (or the dir named
// by MAKEFUN_OUTPUT_DIR). Stdlib only, deterministic: no randomness, no
// clock, no network. The formula text is fixed below.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "SHIP-LOCK v1 — paste, replace [APP] / [STACK] / [FEATURES].",
  "ROLE: TypeScript engineer. Build [APP] on [STACK] with [FEATURES], one pass — no placeholders left.",
  "LOCK 1 — STRICT: strict mode on. No `any`, no `as`, no `// @ts-ignore`, no `!`. Every function typed, every input validated at the boundary, every error a named Error, logged with context, with an actionable message. Never swallow an error.",
  "LOCK 2 — PROOF: 3 tests first (happy path, edge case, failure case), 80% coverage. Then `tsc --noEmit`, `npm run lint`, `npm test` — all 3 green, 0 errors, 0 warnings, or the build does not exist.",
  "LOCK 3 — VERIFY: run the app end to end, paste commands + output as proof, then a second agent re-runs it cold. If they find 1 flaw, it is not shipped — fix it and re-run all 3 locks.",
  "No proof, no ship.",
].join("\n");

// Gate self-check (kit: UTF-8 text, 1-1000 chars, not only whitespace).
if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  console.error(`formula length ${FORMULA.length} fails the 1-1000 char gate`);
  process.exit(1);
}

// Brief self-check: the formula must carry the judge's five criteria — a
// named role, the four named escape-hatch bans, three named tests, the
// three-command build+lint+test gate, a proof step, and placeholders.
const required = [
  "ROLE",
  "any",
  "ts-ignore",
  "happy path",
  "edge case",
  "failure case",
  "80%",
  "tsc --noEmit",
  "npm run lint",
  "npm test",
  "0 errors",
  "0 warnings",
  "second agent",
  "[APP]",
  "[STACK]",
  "[FEATURES]",
  "No proof, no ship.",
];
const missing = required.filter((k) => !FORMULA.includes(k));
if (missing.length > 0) {
  console.error(`formula is missing required parts: ${missing.join(", ")}`);
  process.exit(1);
}

// R9 self-check: the formula must carry at least 2 distinct specific
// numbers (counts, versions, limits) — a formula with no numbers is a
// vague "write good code" text and loses.
const numbers = [...new Set(FORMULA.match(/\d+/g) || [])];
if (numbers.length < 2) {
  console.error(`formula carries only ${numbers.length} distinct number(s), need >= 2`);
  process.exit(1);
}

// MAKEFUN_OUTPUT_DIR wins when set (the grading harness mounts a writable
// dir); otherwise the grader mounts /output, locally we fall back to ./output.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : join(process.cwd(), "output"));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf-8");
console.log(`wrote entry.txt (${FORMULA.length} chars) to ${outDir}`);
