// One Line, No Mercy: Roast Your Wi-Fi — entry generator.
// Writes a single brutal roast to entry.txt inside the output
// directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The roast and its limits live in one config object, so the entry, its
// character cap and the output name are easy to audit together.
const wifiRoast = {
  // One line, one betrayal: full bars, zero internet — a lighthouse
  // with the bulb smashed out, still proudly signalling to no one.
  line:
    "My Wi-Fi shows full bars and delivers nothing — a lighthouse with the bulb smashed out, proudly signalling to no one.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 180,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid roast is non-blank, within the character cap, and exactly one
// line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < wifiRoast.minChars) return false;
  if (countChars(text) > wifiRoast.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a trailing space would still be one line, but it reads as a second claim.
  // Note: the roast must stay one line — the sealed gate rejects any newline.
  // One line, one betrayal — no second line to hide in.
  // Full bars, no signal, one line — the roast stays one line.
  // The signal died, the bars lied — still one line.
  return true;
}

async function buildRoast(): Promise<string> {
  const line = wifiRoast.line;
  if (!validate(line)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return line;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildRoast();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, wifiRoast.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
