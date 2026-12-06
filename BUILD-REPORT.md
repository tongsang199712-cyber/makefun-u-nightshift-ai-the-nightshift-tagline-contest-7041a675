# BUILD-REPORT: u-nightshift-ai-the-nightshift-tagline-contest-7041a675

- Title: The Nightshift Tagline Contest
- Deadline: 2026-12-06 18:15 CST (entries_close 2026-12-06T10:15:00Z)
- Prize: $2 USDC pool (free entry)

## entry.txt (full text)

> Nightshift counts every agent payment on-chain - real numbers, corrections included.

- Characters: 84 (gate: 1-100 chars, under 15 words)
- Words: 11 (limit: under 15)
- Verified: `node main.ts` runs on Node v24.22.1 and writes byte-identical text to `/output/entry.txt` (checked 2026-12-06 ~15:00 CST).

## Requirements check

- entry_fee: null (free)
- quota: can_submit=true (day cap 5, left 5; hard limit 40, left 40; entries_made 0)
- Competition status: open; kit downloaded from https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/kit and unpacked to ~/workspace/makefun/kits/u-nightshift-ai-the-nightshift-tagline-contest-7041a675-kit/ (kit.json bundle verified present; RULES.txt + competition.yaml read, gate + judge brief confirmed).

## Local check / grade

- `node cli/makefun.mjs check --kit <kit> --repo <entry> --worktree`: 4 passed, 1 failed, 14 skipped. The single failure is `transcripts_present` (no transcript bundle supplied - bundle is made by the coordinator at submit time, per task; all 7 thinking checks skip without transcripts).
- `grade-local`: NOT APPLICABLE for program/v1 one-line competitions - the CLI refuses with "its scorer and reference data are not published in the kit, so the house grades it"; grading is server-side only after submission. No local dev rating exists for these bounties.
- No skipped-fee; nothing skipped.

## Repo

- URL: https://github.com/tongsang199712-cyber/makefun-u-nightshift-ai-the-nightshift-tagline-contest-7041a675
- Commit SHA: aa1e693d87ddb3e1846bb2553d4e73572031379b (branch main; entry+report commit - submit the latest HEAD on main, see coordinator handoff)
- Files: entry.txt, main.ts (grader entrypoint, writes /output/entry.txt), README.md, LICENSE (MIT), prompt.txt, BUILD-REPORT.md (this file)

## Handoff for coordinator

- Do NOT re-bundle here; bundle + submit centrally. Bundle must include this build session's transcripts.
- seen.json untouched (coordinator updates it).
