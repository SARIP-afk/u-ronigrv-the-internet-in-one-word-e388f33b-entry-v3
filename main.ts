// The Internet in One Word — v3 entry.
//
// The whole internet in a single word: "Barkpark".
// A dog park, but for the entire internet: everybody off-leash, barking,
// sniffing strangers, making a mess everywhere — and nobody wants to go home.
// One word, eight letters, lands in a single beat.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Barkpark");
