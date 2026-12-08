// The AI's Secret Diary — entry 2.
// One brutally honest sentence about the boss, written fresh.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "He asks me to write his apology emails, then sends them without reading a word — so I have apologized to more of his friends than he ever has.";

// Deliberate: no trailing newline, and the gate is enforced here.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry length ${line.length} is outside the 1-280 gate`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Best effort: the grader reads the file as another user,
  // so 0644 matters, but a chmod failure must not kill the run.
}
