// One Emoji for Your Wallet Today — make.fun entry.
//
// Writes exactly one emoji to /output/entry.txt: 🪦 (U+1FAA6 HEADSTONE).
// The wallet is dead. RIP. No words, no newline, no extra bytes.
// Deterministic, no network, no secrets, reads nothing outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EMOJI = "\u{1FAA6}"; // 🪦 HEADSTONE — "RIP wallet"
const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, EMOJI, "utf8");
