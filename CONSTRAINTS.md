# CONSTRAINTS.md — quality bar

The written contract. Do not lower it silently.

## Correctness

- Deterministic: same source + same recipe + same seed = byte-identical output. Verified by checksum, not by eye.
- Each artifact traceable to a physical cause and a frame position. No unexplained layers.
- Fixed FFmpeg filters only on the final render. No GPU, no Vulkan-only filters.

## Visual

- Visual gate: one 30-second before/after proof clip with the same view and interaction on both sides. Owner-review-owned, never self-graded.
- Before/after screenshots or recording ship with any visual PR, captured from the real surface.
- Judge against production tools (Resolve, real tape captures), not demos or templates.
- No red halation. Source-coloured bloom only.
- Tape first; CRT optional and explicitly requested.

## Performance

- CPU-only render must complete a 30-second spot without a GPU bill.
- Right-sized: boring, correct FFmpeg pipeline first. Optimize only on a real constraint.

## Docs and process

- `JOURNAL.md`, `LEARNING.md`, `DOCS.md` §Tasks are append-only.
- One fact, one home. `docs/research.md` owns demand and physics facts.
- Commits: `type(scope): three lowercase words`.
- Every success claim has terminal-verified proof.
- No app code before the proof clip gate passes.

## Scope ceiling

- 30-second spots, 4:3, one preset per spot.
- VHS hero; Hi8/VHS-C variant; MiniDV/DV upsell. No other formats in v1.
