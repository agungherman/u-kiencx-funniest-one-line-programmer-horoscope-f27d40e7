// Funniest One-Line Programmer Horoscope — a program that writes
// exactly one horoscope line to the output file, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

// The horoscope itself, written as one line of plain text.
// The joke turns on a promise the stars cannot keep: a quiet week
// on call, ruined by a single page for a service the reader has
// never even heard of — the most believable forecast in the zodiac.
const line =
  "Scorpio: the stars predict a quiet on-call week — " +
  "the pager will only ring once, at 3 a.m., " +
  "for a service you have never heard of.";

// Write the single line out, with no trailing newline, so the file
// holds exactly the horoscope and the gate can count it as-is.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
