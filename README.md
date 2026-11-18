# /vhs

Deterministic, CPU-only period-camera finishing service.

Send raw brand footage. Get back a 30-second, era-accurate VHS/camcorder spot.

Status: free-first system design decided (ADR-002); monorepo skeleton in place; no application code yet. Research source of truth: `docs/research.md`. Next step: the smallest prototype still in `docs/prototype.md`.

## Repo layout

- `apps/web` — website and app flow, Next.js on Vercel.
- `apps/worker` — FFmpeg render worker, container off Vercel.
- `packages/pipeline` — pure deterministic recipe, no I/O.
- `packages/shared` — types and contracts, framework agnostic.
- `docs/` — handbook, research, business, prototype, benchmarks, decisions.
- `references/` — reference images and real tape footage.

Stack and folder rules: `docs/decisions/ADR-001-stack.md`.

## The offer

A service, not an app. The deliverable is a finished file, not a screen.

- Input: raw brand footage (client supplies).
- Output: one 30-second spot, VHS-era look, deliverable file.
- Price: $200–$500 per spot (unproven — see `docs/SPEC.md` §Pricing).
- Compute: CPU FFmpeg, fixed seeds, no GPU bill, offline batch.

## Why VHS first

Demand and physics converge on VHS. Buyers name it first and specify it by artifact name — chroma bleed, tracking lines, head-switch band, timestamp, dropout.

- VHS is the hero preset, full analog stack.
- Hi8 / VHS-C is the same stack with sharper luma, unchanged chroma. Near-zero extra work.
- MiniDV / DV is a cheaper color-science upsell, not the hero.

Positioning: sell "period-accurate camcorder" as the umbrella, list VHS first, let the buyer name DV / Hi8 / Betacam.

## Easiest device

Three readings of "easiest device to make" — all answered.

- Easiest device to capture reference footage: a consumer VHS-C camcorder (e.g. JVC GR-AX series). Small, composite video out, artifacts are physical and directly observable. Full-size VHS camcorders are bulkier for the same signal.
- Easiest format to reproduce in post: VHS. Its artifacts are fixed and spatially structured — 629 kHz chroma ceiling, ~240 TVL luma ceiling, head-switch band at a known frame position. Those are deterministic parameters. Hi8/VHS-C reuse the stack; MiniDV is easiest of all (color science only) but reads as clean digital.
- Easiest device to render the service: any CPU Mac, x86 or Apple Silicon. No GPU needed. Fixed FFmpeg filters and a fixed `noise` seed give byte-identical output. A GPU shader appears only as an optional real-time preview in the later app shell.

Reference images of the hardware are in `references/assets/`, with attribution in `references/README.md`.

## Recording limits

Physical tape limits first — these are the constraints the emulation respects.

| Limit | NTSC | PAL |
|---|---|---|
| Tape speed (SP) | 3.335 cm/s | 2.339 cm/s |
| Max consumer cassette | T-240 ≈ 4 h SP | E-300 ≈ 5 h SP |
| Common cassette | T-120: 120 min SP / 240 LP / 360 EP | E-180: 180 min SP |
| Head drum | 1798.2 RPM (1 rotation/frame) | 1500 RPM |
| Luma ceiling | ~240 TVL | ~240 TVL |
| Lines | 480i (525/59.94) | 576i (625/50) |
| Speed tradeoff | LP/EP cut horizontal resolution (~250 → ~230 → fewer lines) | same effect |

Service limits: 30-second spots only; 4:3 framing; source supplied by client; one preset per spot; CPU render, offline batch. Full facts and sources in `docs/research.md`.

## How we differentiate

- Deterministic repeatability: real tape artifacts are stochastic magnetic events and cannot repeat. A fixed stack with seed 123457 reproduces the same spot every time.
- No generational loss: each analog copy adds noise and truncates high frequencies. We render from source once.
- Consistency across a campaign: identical treatment on every spot, by design.
- Speed: random frame access on CPU instead of tape shuttling.
- Artifacts placed by physics, not sprinkled globally: head-switch band in the bottom 5–8 lines, dropouts as sparse horizontal streaks with previous-line compensation, chroma bleed at high-contrast edges only, bloom at highlights only, hiss weighted to shadows. Global noise is the generic filter look we avoid.
- No red halation: that is a film-emulsion effect with no CCD equivalent. We use source-colored lens bloom.

## Docs

| File | Role |
|---|---|
| `README.md` | What this is |
| `DOCS.md` | Developer's board — Active + Tasks ledger |
| `JOURNAL.md` | Why — decision record, append-only |
| `AGENTS.md` | Project rules (deltas over global mandate) |
| `LEARNING.md` | Learning log, append-only |
| `CONSTRAINTS.md` | Quality bar |
| `docs/SPEC.md` | Specification (proposed) |
| `docs/research.md` | Demand + physics research, source of truth |
| `references/README.md` | Reference images and attribution |

## The gate

One 30-second before/after proof clip: same raw source, VHS preset, visible difference. After that, the work moves to selling the service, not refining the model. Expo comes later — the service sells a file, not a screen.
