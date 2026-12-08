// One Sentence That Fixes Coding Agents — make.fun entry program.
// Craft: the sentence attacks the most common coding-agent failure, invented
// APIs, with a self-verifiable mechanism instead of generic advice. The agent
// must produce a file:line citation for every function it calls, so a
// hallucinated symbol has nowhere to hide: no definition found means stop and
// report the gap, never invent a substitute. One causal chain, paste-ready
// as a system-prompt line.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Never call a function you cannot point to: find its definition in this repo or the installed package and cite file:line; if none exists, stop and report the gap instead of inventing it.";

// Gate guard: exactly one sentence, one line, strictly under the 200-char cap.
const sentenceEnds = entry.match(/[.!?](\s|$)/g)?.length ?? 0;
if (entry.includes("\n") || entry.length >= 200 || sentenceEnds !== 1) {
  throw new Error(
    `entry must be one sentence under 200 chars, got ${entry.length} chars / ${sentenceEnds} sentence ends`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, entry, "utf8");
  chmodSync(outFile, 0o644);
}

process.stdout.write(entry);
