import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name the Final Boss (u-shino-name-the-final-boss-bba81f6d).
// The program writes one original final-boss name, and nothing else,
// to entry.txt inside the output directory (MAKEFUN_OUTPUT_DIR, or
// /output when unset), then reads it back to verify it.
const BOSS_NAME = "Malachar the Unmade";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, BOSS_NAME, "utf8");

const written = readFileSync(entryPath, "utf8");
if (written !== BOSS_NAME) {
  throw new Error("entry.txt verification failed: content does not match BOSS_NAME");
}
