# Design brief — 2026-11-18 vhs product presentation

Role: throwaway presentation page (prototype, UI branch, standalone sub-shape).
Question: **"What is the full /vhs product, and how do we build it on the right foundation?"**
Status: owner direction pending. No winner folded into production. No backend.

## Supersession

This replaced the earlier three-variant mock (`?variant=A|B|C`), which the owner
rejected as half-baked. There are no variants now: one comprehensive light-mode
page carries the whole idea. Nothing from the old variants was promoted into
production. This supersedes that mock; no winner exists to pick.

## Structure

Ten chapters, rail navigation, light default, optional dark toggle.
The one-click moment leads; the foundation is stated plainly right after it.

1. Overview — the hook, before/after frames, fourfacts.
2. One click — three lanes: what the user does, what the interface shows,
   what fires behind the click. Ends with the reproducibility promise.
3. Foundation — transparency: exists now / does not exist yet, locked vs
   open decisions, why this foundation, what would change it.
4. Idea — the problem, offer, buyer, why now, and the guarantee thesis.
5. Ownership — the end-to-end chain and the PM bet.
6. Product — the interactive job flow and job inspector (simulated).
7. Pipeline — the fixed deterministic stages and artifact physics.
8. Proof — hash for repeatability, owner eye for authenticity.
9. System — free Cloudflare surface, job contract, spend gates.
10. Plan — gate ladder, scope cuts, metrics, risks, honesty block.

## What is real vs simulated

Real:
- Real 1993/1994 reference frames from `references/footage/frames/`.
- Job contract from ADR-002; gates and scope from `DOCS.md` and research.
- Free-tier numbers checked against Cloudflare docs on 2026-11-18.

Simulated / fabricated — labelled on every surface:
- All job ids, hashes, statuses, progress, and the "target" frame.
- Render progress is a `setInterval`, not an FFmpeg run.
- Download answers `NO FILE — MOCK`.
- Banner states: throwaway, fabricated data, no backend, owner gate pending.

The simulated-vs-real boundary is explicit because the owner asked for a
transparent foundation: the UI is real, the work behind it is not — yet.

## Screenshots

Captured from the real surface in headless Chrome, 1440×900, device scale 1.
`shot-hero.png` (light) and `shot-dark.png` (dark toggle). Hash-anchored captures
of lower chapters did not scroll under headless, so only the two verified views
are kept. `shot-b.png`, `shot-c.png`, `shot-flow.png`, `shot-pm.png` are from the
superseded three-variant mock and stay only as its historical record.

## Gate

Owner visual gate only. Visual deliverable; visual proof is required and
supplied above. A green DOM check is not a substitute. No app code is written
until the 30-second before/after proof clip passes this gate.
