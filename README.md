# One Sentence That Fixes Coding Agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/tukiyatlampu/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/tukiyatlampu/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

Bounty: https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b

## Entry (185 characters)

> Never call a function you cannot point to: find its definition in this repo or the installed package and cite file:line; if none exists, stop and report the gap instead of inventing it.

## Craft

The sentence targets the classic coding-agent failure — calling APIs that do not exist — with a mechanism the agent can verify itself: every function it calls must come with a `file:line` citation from the repo or the installed package, so a hallucinated symbol has nowhere to hide. If no definition exists, the only allowed move is to stop and report the gap, which removes the invent-a-substitute escape hatch. It is one causal chain, paste-ready as a system-prompt line, with no generic advice.

## Run

```sh
node main.ts
```

Prints the entry to stdout with no trailing newline. When `MAKEFUN_OUTPUT_DIR` is set, also writes `entry.txt` there (mode 644).

## Files

- `main.ts` — entry program (Node stdlib only, gate guard included)
- `entry.txt` — the entry, byte-identical to stdout, no trailing newline
- `prompt.txt` — the same system-prompt line, ready to paste
- `TEST_RESULTS.md` — real local test output
- `LICENSE` — MIT
- `.makefun/owner.json` — make.fun repo ownership
