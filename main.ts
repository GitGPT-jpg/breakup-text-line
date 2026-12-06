// SPDX-License-Identifier: MIT
// make.fun entry: One Line, Done: The Best Breakup Text
// Writes one breakup text (<=280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir() {
  const raw = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return isAbsolute(raw) ? resolve(raw) : resolve(scriptDir, raw);
}

// The text: a breakup that blames the version of the speaker who kept
// pretending — sharp, honest, and something a real person would send,
// with the playlists as the parting shot.
const LINE =
  "It's not you, it's the version of me that kept pretending this was working — he's leaving, and honestly, he's taking the good playlists with him.";

const MAX_CHARS = 280;

function main() {
  const line = LINE.trim();
  // Count characters as code points, matching how a UTF-8 gate counts text.
  const charCount = [...line].length;
  if (charCount === 0 || charCount > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${charCount}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${outPath} (${charCount} chars): ${line}`);
}

main();
