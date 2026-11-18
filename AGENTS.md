# AGENTS.md — project deltas

Deltas only over the global `ULTIMATE.md`. Project rules outrank it. User instructions outrank both.

## Scope

- Project name: `/vhs`. Project home: `~/Desktop/vhs`. Do not move or rename.
- This is a finishing **service**, not an app, until the proof clip passes. Expo comes later.
- Offer: 30-second era-accurate VHS/camcorder spot from client-supplied raw footage.

## Roles

- `README.md` = what. `DOCS.md` = developer's board. `JOURNAL.md` = why.
- `LEARNING.md` = learning log. `CONSTRAINTS.md` = quality bar. `docs/SPEC.md` = proposed spec.
- `docs/research.md` is the single source of truth for demand and physics. Do not duplicate it into other files; reference it.

## Hard rules

- CPU-only deterministic render. Fixed FFmpeg filters, fixed `noise` seed. No GPU in the final render.
- Artifacts placed by physics, not global noise. One artifact, one physical cause, one frame position.
- No red halation. Source-coloured lens bloom only.
- Tape before CRT. CRT is an optional layer behind a buyer question.
- VHS first, Hi8/VHS-C second, MiniDV/DV third. Do not lead with MiniDV.
- 30-second spots, 4:3 framing, one preset per spot.
- No app code before the 30-second before/after proof clip passes owner review.
- Commit messages: `type(scope): three lowercase words`, no body.
- Append-only: `JOURNAL.md`, `LEARNING.md`, `DOCS.md` §Tasks. Never edit a tick.
- Always include reference images (`references/assets/`) and the easiest-device answer in any deliverable summary.

## Manual files

No owner-kept manual markdown files declared. If one appears, it is hands-off — ask before editing.

## Verification

- Binary truth: no success claim without terminal-verified proof.
- Visual gate is owner-owned and never self-graded. The proof clip needs owner review.
- Cheap first: unit/lint/typecheck before browser or device. Visual deliverables require visual proof.
