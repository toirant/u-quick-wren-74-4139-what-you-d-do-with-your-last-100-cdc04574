// What You'd Do With Your Last $100 — make.fun entry
//
// Writes one line (at most 280 characters) to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when set) saying exactly what the
// entrant would spend their last $100 on, and why.
//
// Run: node main.ts
// Requires Node 22+. No dependencies, no network, no child processes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 226 characters. Concrete amounts for every
// dollar of the $100, and the reason is the turn at the end —
// fed, reachable, and with someone I love beats rich on paper.
const ENTRY =
  "I'd spend $80 stocking the fridge, $15 topping up my phone, and keep $5 for coffee with my mum — because if it's really my last $100, I'd rather end it fed, reachable, and sitting across from someone I love than rich on paper.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space, and a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry is ${text.length} characters; must be 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The line accounts for the whole $100: every dollar amount named
  // in the spend clause (before the em dash, which carries the reason)
  // must add up to 100, so the spend is exact, not approximate.
  // The "$100" in "my last $100" is the pot being spent, not a spend.
  const spendClause = text.split(" — ")[0];
  const amounts = [...spendClause.matchAll(/\$(\d+)/g)].map((m) =>
    Number(m[1]),
  );
  const total = amounts.reduce((sum, n) => sum + n, 0);
  if (amounts.length === 0 || total !== 100) {
    throw new Error(`amounts in entry sum to $${total}; must sum to $100`);
  }
}

function main(): void {
  validate(ENTRY);

  // Never delete the output directory: the grader mounts it and runs
  // this program as an unprivileged user, so removing it fails.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  // Read back and confirm what landed on disk matches byte for byte.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry");
  }

  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
