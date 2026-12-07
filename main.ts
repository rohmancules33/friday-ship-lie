import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// This program only copies lie.txt to <out>/entry.txt verbatim —
// it never edits, trims, or reformats the text, so the gate sees
// exactly the entry as written (1–140 characters, one line).
const here = dirname(fileURLToPath(import.meta.url));
const lie = readFileSync(join(here, "lie.txt"), "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), lie);
