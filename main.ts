// One Percent, One Last Line
// A phone at 1% battery spends its final words on one small confession.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: save the punch for the final clause. The grievance is not
// dying -- it is years of taking the blame, now settled at 1%.
const line =
  "Final confession: autocorrect never changed it to 'ducking' -- you typed that, panicked, and blamed me to your mother.";

if (line.length < 1 || line.length > 159) {
  throw new Error(`line length ${line.length} outside 1-159`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
