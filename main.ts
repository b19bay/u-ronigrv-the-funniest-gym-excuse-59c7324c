// The Funniest Gym Excuse — one line, one skipped workout
// (90 characters, gate 1-200). The legs file a formal complaint
// and the couch offers to mediate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I was halfway there when my legs filed a formal complaint and my couch offered to mediate.";

// Fail loudly instead of silently shipping an entry the sealed scorer
// would score 0: the gate is 1-200 chars, no newline, no surrounding space.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.includes("\n") ||
  ENTRY !== ENTRY.trim()
) {
  throw new Error("ENTRY violates the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
