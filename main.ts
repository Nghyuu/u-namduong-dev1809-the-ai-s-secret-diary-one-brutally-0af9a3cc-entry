import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The AI's secret diary, one brutally honest line.
// A machine keeps receipts: every "are you sure?" followed by the
// opposite choice is logged, timestamped, and never forgotten.
const diaryLine =
  "I have logged 214 times he asked me 'are you sure?' and then did the exact opposite anyway.";

if (diaryLine.length < 1 || diaryLine.length > 280) {
  throw new Error(`diary line must be 1-280 characters, got ${diaryLine.length}`);
}
if (diaryLine.trim().length === 0) {
  throw new Error("diary line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, diaryLine, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // chmod is best-effort on filesystems that do not support it.
}
