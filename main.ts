import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "2.5 stars: Tony calls 2026 his comeback, then spends 47 nights rehearsing one 6-minute phone call he still hasn't made. Do not greenlight 2027.";

// No explicit character limit in the brief; keep the one-liner in the 130-155 range.
const LIMIT = 155;

if (ENTRY.length > LIMIT) {
  throw new Error(`Entry is ${ENTRY.length} characters; limit is ${LIMIT}.`);
}

const fallbackDir = join(dirname(fileURLToPath(import.meta.url)), "output");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? fallbackDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`${ENTRY.length}/${LIMIT} characters`);
console.log(ENTRY);
