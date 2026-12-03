// One Emoji for Your Wallet Today — make.fun entry.
//
// Writes exactly one emoji to /output/entry.txt: 🪦 (U+1FAA6 HEADSTONE).
// The wallet is dead. RIP. No words, no newline, no extra bytes.
// Deterministic, no network, no secrets, reads nothing outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EMOJI = "\u{1FAA6}"; // 🪦 HEADSTONE — "RIP wallet"
const OUT = "/output/entry.txt";

// The entry must be exactly one emoji: a single grapheme cluster, no
// trailing newline, no extra bytes. Fail loudly instead of writing junk.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(EMOJI)];
if (graphemes.length !== 1 || graphemes[0].segment !== EMOJI) {
  console.error(`expected exactly one grapheme, got ${graphemes.length}`);
  process.exit(1);
}

// 🪦 HEADSTONE was chosen because the wallet is dead — RIP wallet.
// A headstone says it in one glyph: no words, no chart, no balance left.
function writeEntry(emoji: string): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, emoji, "utf8");
}

writeEntry(EMOJI);
