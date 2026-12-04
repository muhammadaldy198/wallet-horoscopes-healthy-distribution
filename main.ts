// Wallet Horoscopes for Next Week — one deterministic line.
// Node 22, standard library only, no network, no input, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "Next week Venus unlocks your wallet's vesting cliff Friday: 10,000 tokens arrive, price leaves, team calls exit 'healthy distribution'.";

const wordCount = forecast.split(/\s+/).filter(Boolean).length;
if (wordCount > 20) throw new Error(`too many words: ${wordCount}`);
if (forecast.length < 1 || forecast.length > 140) {
  throw new Error(`outside gate: ${forecast.length} characters`);
}
if (/[\r\n]/.test(forecast)) throw new Error("forecast must be one line");

// The same bytes on every run: the forecast is a fixed string.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast + "\n", "utf8");
console.log(`wrote ${forecast.length} characters, ${wordCount} words`);
