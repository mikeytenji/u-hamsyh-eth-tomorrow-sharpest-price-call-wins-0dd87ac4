// ETH Tomorrow: Sharpest Price Call Wins — entry program.
// Writes one sharp ETH price call (1-2 sentences, <=240 chars) to
// /output/entry.txt and prints it to stdout.
// No network, no exec, no wallet: pure stdlib string logic only.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const CALL =
  "Tomorrow ETH drops to $1,380 as Wednesday's Fed hike to 4.00-4.25% keeps risk off and the ETF outflow streak extends. Invalidated above $1,470.";

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.length > 0) {
    return isAbsolute(dir) ? dir : join(process.cwd(), dir);
  }
  return "/output";
}

function main(): void {
  // Gate: entry must be 1-240 chars and 1-2 sentences, else refuse to write.
  const length = [...CALL].length;
  if (length < 1 || length > 240) {
    throw new Error("call length out of range: " + String(length));
  }
  // Split on ". " so decimal points inside prices (4.00-4.25%) are not
  // mistaken for sentence boundaries.
  const sentences = CALL.split(". ").filter((part) => part.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error("call must be 1-2 sentences, got " + String(sentences.length));
  }
  // Single-line guard: reject LF (code point 10) or CR (code point 13)
  // anywhere in the entry line, checked by code point, no escapes.
  for (const ch of CALL) {
    const cp = ch.codePointAt(0) as number;
    if (cp === 10 || cp === 13) {
      throw new Error("call must be a single line");
    }
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, CALL, "utf8");
  chmodSync(target, 0o644);
  console.log(CALL);
}

main();
