// One Star, Every Morning
// Writes a one-line one-star alarm clock review (max 140 characters) to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;
const entry =
  "One star: it wakes me up every morning like it has a personal grudge and absolutely no snooze-button mercy.";

if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty");
}
if (entry.length > MAX_CHARS) {
  throw new Error(`Entry is ${entry.length} characters, over the ${MAX_CHARS} cap`);
}

if (entry !== entry.trim() || entry.includes("  ")) {
  throw new Error("Entry must have no leading/trailing or double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, entry + "\n", "utf8");

const readBack = readFileSync(target, "utf8").replace(/\r?\n$/, "");
if (readBack !== entry) {
  throw new Error("Read-back does not match the entry line");
}
console.log(entry);
console.log(`(${entry.length}/${MAX_CHARS} characters -> ${target})`);
