# Design brief — 2026-11-18 vhs product mock

Role: throwaway UI prototype (prototype skill, UI branch, sub-shape B).
Question: **"What should the full /vhs product look like, and how do we pitch it as end-to-end ownership?"**
Status: owner gate pending. No winner folded into production. No backend.

## Why a throwaway page

No app code exists yet (project rule: none before the 30-second proof clip passes owner review).
There is no nearby page to host variants, so sub-shape B — a standalone page — is correct.
Lives on branch `prototype/vhs-product`. Undo = delete this folder. Formatter-ignored.

## What is real vs simulated

Real:
- Tokens from `apps/web/src/tokens.css` (no new palette).
- Source frames from `references/footage/frames/` (1993 NV-S6, 1994 PXL-2000, VCR mechanism).
- The job contract wording from ADR-002, gates from `DOCS.md`, scope/sequence from research.

Simulated / fabricated — labelled on every surface:
- All job data (`job_7f3a`, hashes, statuses, progress).
- The "finished" frame is a different reference still, not a render. Captions read
  `SIMULATED OUTPUT · NOT A RENDER`. Download answers `NO FILE — MOCK`.
- The render progress is a `setInterval`, not an FFmpeg run.

## The three variants

A — **The Console** (default). Dense tool, 60/30/10 split. Hero + job inspector,
tabs for SOURCE / PRESET / RENDER / OUTPUT, live status bar. Speaks to a buyer
who wants to see the machine. Highest information density; matches the house
"density is the signal of a tool" rule.

B — **The Editorial**. Magazine spread, serif headline "Your footage, finished in
1993." Sells the outcome and the story before the mechanics. Best pure pitch,
weakest at showing the deterministic proof that is the actual product.

C — **The Machine Room**. Conveyor of four cells, seed/hash strip, request log,
job table. Leads with the guarantee and the API contract. Strongest for the
end-to-end-ownership pitch; coldest as a marketing surface.

## PM brief overlay

Reachable from every variant via `PM` or `?pm=1`. One line, buyer/job, the
ownership chain `OFFER → INTAKE → CONTRACT → RENDER → PROOF → DELIVERY → PRICE
→ REPEAT`, scope cuts v1/v2/v3, gates G0–G4, metrics, risks, spend gates, job
contract. This is the "product management, end-to-end ownership" layer the owner
asked for — it sits above the UI variants rather than replacing them.

## Interaction

- Variant switcher: floating bottom bar, arrows, or `←`/`→` keys.
- Deep links: `?variant=A|B|C`, `?surface=site|app`, `?step=source|preset|render|output|failed`, `?pm=1`.
- Live actions: pick source, pick preset, start render (simulated), simulate failure, retry, download (honest refusal).

## Recommendation

**A — The Console**, with C's hash/proof strip borrowed into its job inspector.
It is the only variant that shows both the pitch and the proof at once, and it
fits the 60/30/10 density rule already in the tokens. B is the best headline but
the product guarantee — not the headline — is what gets sold. Keep B's serif
line as the site's hero copy if the owner likes it.

The owner picks. Until then the winner stays in this branch. Never promote a
variant into `apps/web` before the golden-master hash and the proof clip pass.

## Screenshots

Captured from the real surface in headless Chrome, 1440×900, device scale 1.

- `shot.png` — A site
- `shot-flow.png` — A app, output step
- `shot-b.png` — B site
- `shot-c.png` — C site
- `shot-pm.png` — PM brief overlay

## Gate

Owner visual gate only. This is a visual deliverable; visual proof is required
and is supplied above. A green DOM check is not a substitute.
