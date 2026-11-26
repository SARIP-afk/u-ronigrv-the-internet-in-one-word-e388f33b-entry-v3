// The Internet in One Word — v3 entry.
//
// The whole internet in a single word: "Barkpark".
// A dog park, but for the entire internet: everybody off-leash, barking,
// sniffing strangers, making a mess everywhere — and nobody wants to go home.
// One word, eight letters, lands in a single beat.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Barkpark";
// The sealed gate requires UTF-8 text of 1 to 30 characters, not only
// whitespace: refuse to write anything that would fail it.
if (WORD.length < 1 || WORD.length > 30 || !WORD.trim()) {
  throw new Error(`entry word must be 1-30 non-blank characters, got ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
