import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Separate the setup from the closing clause; preserve the exact spacing.
const setup = "You added a comment that says 'I know this is wrong, but'";
const closingClause = " and then 900 lines that prove the 'but' was load-bearing.";
const entry = setup + closingClause;

if (entry.length < 1 || entry.length > 280) {
  throw new Error("Entry must be between 1 and 280 characters.");
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line without line breaks.");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
