# DOCS.md — developer's board

## Active

Mutable. Rewritten in place. Source of truth: `JOURNAL.md`.

- Phase: R&D complete, repo initialized, spec proposed.
- Pick: VHS first. Hi8/VHS-C second. MiniDV/DV third.
- Open decision: price — five owner-creative interviews OR launch at $300 and let the first ten jobs set the number.
- Blocker: no source footage supplied; proof clip needs source or public-domain fallback.
- Blocker: no git remote; push/verify waits on owner.
- Next gate: one 30-second before/after proof clip. No app code before it passes.
- Expo: later, after service proof. Scaffold with `npx --yes @expo/agent-cli@latest new <directory>`.

## Tasks

Append-only, dated. A tick is a claim — never build on an unchecked box.

### 2026-11-18

- [x] Research demand and physics; save to `docs/research.md`.
- [x] Pick VHS as first format.
- [x] Create project home at `~/Desktop/vhs`.
- [x] Initialize git repo on branch `main`.
- [x] Download and store 4 reference images in `references/assets/`.
- [x] Write README, DOCS, JOURNAL, AGENTS, LEARNING, CONSTRAINTS, SPEC, references.
- [x] Document easiest device, recording limits, differentiation.
- [ ] Commit the initialized repo.
- [ ] Resolve price path (interviews vs $300 launch).
- [ ] Source footage or public-domain fallback for proof clip.
- [ ] Build VHS CPU filtergraph (fixed seed, deterministic).
- [ ] Produce one 30-second before/after proof clip.
- [ ] Owner review of proof clip — the visual gate.
- [ ] Add git remote and push; verify with `git ls-remote origin refs/heads/main`.
- [ ] After proof: scaffold Expo shell, upload → preset → preview → download.

## Review

Close in the same ledger. Add a review section when the proof clip lands.
