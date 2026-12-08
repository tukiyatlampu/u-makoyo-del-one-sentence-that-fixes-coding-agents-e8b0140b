# Test Results

Environment: Node v24.22.1, Linux VM. All commands run in the package root.

## Entry

```
Never call a function you cannot point to: find its definition in this repo or the installed package and cite file:line; if none exists, stop and report the gap instead of inventing it.
```

- Length: 185 characters / 185 bytes (gate: one sentence, under 200) — PASS
- Newlines in entry: 0 — PASS
- Links/wallet in entry: none — PASS

## Commands and results

| Check | Result |
|---|---|
| `node main.ts` exit code | 0 — PASS |
| `cmp` stdout vs `entry.txt` | identical — PASS |
| `cmp entry.txt prompt.txt` | identical — PASS |
| `MAKEFUN_OUTPUT_DIR=/tmp/ca-out node main.ts` exit code | 0 — PASS |
| `cmp /tmp/ca-out/entry.txt entry.txt` | identical — PASS |
| Output file mode | 644, 185 bytes — PASS |
| `.makefun/owner.json` size | 58 bytes — PASS |
| `grep -c 'make.fun/badge' README.md` | 3 — PASS |
| Secret scan (`api_key`/`secret`/`password`/`token`/private key) | clean — PASS |

## Judge pass

Drafting delegated to gpt-6.1-sol Mode MAX via SolAPI: 8 candidates across 8 failure modes, cliché audit, pairwise tournament. Winner: invented-API failure mode with a file:line citation mechanism; runner-up: blind-retry loop rule. Honest judge score for the final line: 86/100 (weakness: a citation can be stale or from the wrong version; mitigated by "installed package").
