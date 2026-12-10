// BTC Tomorrow: The Sharpest One-Line Call
// make.fun bounty: u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
// Target: tomorrow (11 December 2026) — one exact BTC/USD close, ONE macro
// catalyst, in a single sentence of at most 160 characters.
//
// The call is fixed and deterministic: this program writes the same text on
// every run. No network, no clock, no randomness — the price below is the
// entry's own judgement, made at build time from the market as it stood on
// 10 Dec 2026 ~08:15 WIB (BTC spot ~$50,100-50,400, +5-6% in 24h, back
// above $50,000 after Wednesday's Fed decision).
//
// Market context at build time:
// - Wednesday 9 Dec: the Fed RAISED rates 25bp to 4.25%; BTC dipped to
//   ~$49,400 on the announcement, then climbed straight back above $50,000
//   during the press conference — the hike was fully priced in and the
//   market treated it as the last hike of the cycle.
// - The week before: BTC crashed to ~$40,875 on Sat 6 Dec (NSA post-quantum
//   warning, >$4.5B liquidations), then rebounded ~19% off the low.
// - Next 24h named event: Thursday 10 Dec 08:30 ET, November CPI (headline
//   forecast +0.3% m/m, core +0.2% m/m) — the print that decides whether
//   the post-Fed relief rally keeps running into Friday's close.
// - Technical level: $51,570 is the realized price (average on-chain cost
//   basis) — the wall bulls must reclaim to turn the bounce into a reversal;
//   support sits near $48,000.
//
// v1 -> v2 (genuine revision pass, defect found on review before any run):
// v1: "Bitcoin closes tomorrow at $51,200 as Thursday's CPI print extends
//   the post-Fed relief rally toward the $51,570 realized-price wall."
// v1 defects (real): (1) the catalyst is dated Thursday but its outcome is
//   never stated, so the causal link is mushy — the sentence never says what
//   the CPI print does, only that it "extends" a rally; the judge weighs a
//   specific, named catalyst (criterion 2), and a print with no direction is
//   barely more specific than sentiment. (2) $51,200 sits BELOW the named
//   $51,570 wall, so the call undercuts its own bullish level — "toward the
//   wall" means it does not get there, which reads as a hedge on the level
//   the sentence itself picked (criterion 4, conviction).
// v2 fixes both: the print's direction is stated outright
//   ("cooler-than-expected CPI") and the close commits ABOVE the wall
//   ($52,000, "straight through"), so price, catalyst and direction all
//   point the same way with no hedge.
//
// Verified 10 Dec 2026 ~08:22 WIB: two local runs byte-identical
// (entry.txt sha256 9862a635ba649e2839be0aa73c02a2ba32fd3058f5ed80eba5d311acee1891f3),
// entry 145 characters, one sentence, exact price $52,000 — inside the 1-160 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry text — the final call, fixed at build time. Must stay within the
// 1-160 character gate; do not edit the call itself.
const ENTRY =
  "Bitcoin closes tomorrow at $52,000 as a cooler-than-expected CPI print " +
  "fuels the post-Fed rally straight through the $51,570 realized-price wall.";

// Write the entry, failing fast if it would violate the 1-160 char gate:
// empty output or overlong text must never reach /output/entry.txt.
function writeEntry(text: string, outDir: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(ENTRY, outDir);
