# JOURNAL.md — decision record

Append-only. A changed mind is a new entry marking the old one superseded. Full context lives here, not in code comments.

## 2026-11-18 — project home and repo initialized

Set the project home at `~/Desktop/vhs`. The owner rejected the earlier path and name ambiguity; `/vhs` is the label and `~/Desktop/vhs` is the location. Picked `main` as the default branch. Identity from global git config: mx.zou / itsmxzou@gmail.com. No remote yet.

## 2026-11-18 — VHS chosen first

Demand and physics converge. VHS is the default named format in threads, tutorials and app reviews, and buyers specify it by artifact name. Its artifacts are fixed and spatially structured — 629 kHz colour-under chroma, ~240 TVL luma ceiling, head-switch band at a known frame position — which are deterministic parameters. MiniDV's ECC removes tape artifacts, so its look reduces to color science and hard to sell as a distinct era. Rejected path: leading with MiniDV.

## 2026-11-18 — CPU render, no GPU shader

Every layer has a CPU FFmpeg filter. Fixed parameters and a fixed `noise` seed give byte-identical output. The only GPU-relevant filter, `chromaber_vulkan`, is Vulkan-only and replaceable by `rgbashift`/`chromashift`. GPU shaders reappear only as an optional real-time preview in the later app shell — never a fidelity requirement. Rejected path: Metal shader as the renderer.

## 2026-11-18 — tape first, CRT optional

The remembered "VHS look" is mostly the display — scanlines, phosphor glow, curvature, overscan. The deliverable is a spot shown on modern screens, so emulate tape first. CRT is a separate optional layer. One question for the buyer: "tape, or the TV it was watched on?" Source: Modulate.

## 2026-11-18 — lens bloom, not red halation

Halation is a film-emulsion effect (red-biased reflection off the base-air interface). A CCD camcorder has no film base. The period-accurate optics artifact is source-coloured lens bloom via `gblur` + `blend=screen`. Rejected path: adding red halation, which imports an artifact that was not there.

## 2026-11-18 — service, not app, for now

The deliverable is a file. Expo comes after the service proof — upload → preset → preview → download. Current gate is one 30-second before/after clip. Rejected path: scaffolding the app before the proof.

## 2026-11-18 — price unproven

No public evidence prices a dedicated $200–$500 finishing pass. Two paths recorded: five owner-creative interviews, or $300 launch letting the first ten jobs set the number. Not resolved.

## 2026-11-18 — reference images stored

Four Wikimedia Commons images downloaded into `references/assets/` with attribution in `references/README.md`: VHS cassette, VHS recorder/camera/cassette, JVC HR-3300U, VHS diagram. Owner instruction: always include reference images and the easiest device.

## 2026-11-18 — engineering handbook written

`docs/handbook.txt`: 756 lines, 12 sections, 34 distinct sources (19 primary, 15 secondary), inline citations and a classified source register at §11. Role split: research.md stays the single source of truth for demand and pricing; the handbook expands physics only. Rejected path: a shorter summary sheet with unsourced numbers. Two figures stay flagged `[UNVERIFIED]` — the IT-CCD `-94 dB` smear number and two 404'd standards URLs — rather than being smoothed over.

## 2026-11-18 — real reference footage sourced

Three Wikimedia Commons clips: 1993 Panasonic NV-S6 tape footage (strongest period reference), 1994 Fisher-Price PXL-2000 clippets, and a public-domain VCR mechanism clip. Four frames extracted into `references/footage/frames/`. Study finding: the 1993 clip's artifacts are structured — date stamp, chroma bleed in foliage, washed highlights — not global grain. That confirms the layer model against real tape. Rejected path: buying stock footage made to look old.

## 2026-11-18 — landscape and business plan recorded

`docs/business.md`. Cheap apps own $6–$50; plugins $25–$89; agencies start at $10k; no public evidence for a dedicated $200–$500 per-spot pass — that is the gap. Analog demand is measured (YPulse: ~2/3 of 13–39 use analog tech; Fortune: $5B opportunity; Tradera: VHS player sales +47%). AI is a tailwind, not a threat: as flawless generation commoditizes, measured imperfection gains scarcity. Recommendation on price stays $300 launch, letting ten paid jobs set the number; not yet owner-approved.

## 2026-11-18 — edge/alpha claim and Black Friday plan

`docs/business.md` §4 and §5. The bet: long reproducibility, physical artifact placement, the client's own footage and AI fatigue; short the global overlay. The moat is the byte-identical rerun guarantee plus campaign-run lock-in, not the texture — the look is copyable in a weekend, the guarantee is not. Chose this because three of four legs are structural, which is what makes it defensible. Rejected path: competing on the look alone.

Procurement: buy one reference VHS-C camcorder, one VCR and one 8TB SSD (~$1,110–$1,290), all dated deals. Rejected blank tape in bulk (inventory for a physical-product business, plus NOS degradation and storage risk), GPU, and a render farm (no throughput constraint at zero customers). Compute watch price is the $649 M4 Mac mini; $0 now. This is a service buying capacity and credibility, not stock.

## 2026-11-18 — distribution, communication, confidence

`docs/business.md` §6–§9. Re-ordered the ladder: proof clip → manual service → self-serve web URL → optional native app. Revised earlier "Expo later" toward **web before native**: an app store is an acquisition problem, a URL is not. The four-step Expo shell is unchanged; only the container moves. This supersedes any reading of §2.2 that put native first.

Reframed the Resolve question: the power user is the substitute, not the competitor. We win when DIY costs more than the price; we do not sell to that person. Recorded a confidence ledger separating known facts from unproven bets, and stated plainly that nothing here is new technology — the bet is position and guarantee. Slogan "Your footage, finished in 1993." proposed as untested copy. Expected many takes; deterministic reruns are what make them cheap.

## 2026-11-18 — pipeline terminology and smallest prototype

`docs/prototype.md`. Named the build a deterministic video finishing pipeline, the sell a finishing service, and the company a processing studio. "Pipeline" is load-bearing: ordered physical stages, not a filter stack. Kept the details in one spine — handbook for physics, recipe for the frozen command, benchmarks for measurement, reference footage for the golden master, journal for decisions.

Defined five benchmark axes: determinism (binary), placement fidelity, perceptual authenticity (human gate), performance, cross-machine reproducibility. Chose the smallest prototype as a 2–3 second slice of the 1993 NV-S6 reference clip, one VHS preset, one FFmpeg command, seed 123457, one before/after still. Rejected starting at 30 seconds or with multiple presets: the still answers the look question in one session and fails cheap.

## 2026-11-18 — hosted stack and monorepo skeleton

`docs/decisions/ADR-001-stack.md`. Website and app flow on Vercel (Next.js App Router, TS strict, Tailwind v4); render worker in a container off Vercel (Fly.io or Railway, FFmpeg 8.0.1 pinned); R2 for video; Neon Postgres with one `jobs` table the worker polls. No queue service at this volume. Vercel cannot render: 10s/60s/300s function caps, 4.5MB request body, ephemeral filesystem.

Kept Expo out of v1 — acquisition is a URL and a store adds install friction plus a second frontend. `apps/mobile` can be added later over the framework-agnostic contracts in `packages/shared`. This supersedes any reading of the earlier "Expo shell" plan that put a native container first.

Design system is essentials only: CSS-first Tailwind v4 tokens, monochrome surface, one accent for state, 4px scale, 24px rows, 8px gutters, 1px hairlines, 4px radius, 11/12/14px chrome, system font plus monospace labels, five primitives (Button, Field, Row, Badge, CompareFrame), no component library. One home for tokens until a second frontend exists.

Four folders: `apps/web`, `apps/worker`, `packages/pipeline` (pure, no I/O), `packages/shared` (contracts). The skeleton is config, READMEs and tokens only — no app code, per the proof-clip gate. Risk recorded: byte-identical output needs the same FFmpeg *build* on Mac and worker, checked by golden-master hash before any client job.

## 2026-11-18 — free-first system design

`docs/decisions/ADR-002-free-system-design.md`. Owner constraint: spend nothing until a customer pays. This supersedes ADR-001 on hosting, database and frontend. One vendor for the free surface — Pages for the static site, one Worker for the API, D1 for the job ledger, R2 for files. The render stays a CLI on this Mac; it moves to a container only when a paying customer needs throughput the Mac cannot give.

Chose Drizzle over D1 (and `better-sqlite3` locally first) because the schema moves between drivers without a rewrite. Rejected Turso: its free tier is larger on paper, but it announced joining Supabase on 2026-10-02, and a vendor mid-transition is the wrong dependency this early. Rejected Neon/Postgres — one ledger table needs no second vendor. Rejected Next.js on Cloudflare — an adapter build for a static page with a form is complexity with no payoff.

Cloudflare Containers has no free tier: $5/mo minimum through Workers Paid. That is the first real spend gate, not a today decision. No account created, no credential written, no service installed by this decision.

## 2026-11-18 — interactive product mock

`docs/mocks/2026-11-18-vhs-product/`. Owner asked to see the full product as a website with an interactive breakdown pitched as end-to-end ownership. Prototype skill, UI branch, sub-shape B (no app code exists yet, so no host page). Three structurally different variants on one route: A The Console (dense tool, 60/30/10), B The Editorial (magazine spread), C The Machine Room (conveyor + hash ledger + request log). A PM brief overlay carries the ownership chain, scope cuts, gates, metrics, risks, spend and job contract. Switch via bottom bar, arrow keys, or `?variant=`/`?surface=`/`?step=`/`?pm=` deep links.

Built on real tokens and real reference frames; all job data, the finished still, the hash and the progress are fabricated and labelled as such (`SIMULATED OUTPUT · NOT A RENDER`, `NO FILE — MOCK`). Captured five real headless-Chrome screenshots. Screenshots exposed two genuine defects now fixed: a malformed nested ternary in the Editorial flow copy (uncaught SyntaxError blanked the page), and a missing root class that left all variant CSS unscoped. Recommendation: A with C's hash strip borrowed into the inspector. Owner pick pending; no winner promoted to `apps/web`. Throwaway branch `prototype/vhs-product`; undo = delete the folder.

## 2026-11-18 — single comprehensive presentation

The owner rejected the three-variant approach as half-baked and asked for the full idea as one light-mode website: one-click magic lead, UI, technicals, product management, and a transparent account of the foundation. Rebuilt `mock.html` as one ten-chapter page — no variants, no switcher. The one-click chapter splits the moment into three lanes (user action / interface state / behind the click) and ends on the reproducibility promise. A new foundation chapter states what exists now, what does not, locked vs open decisions, why this foundation, and what would change it. Hero CTA now leads to the one click, then the foundation.

This supersedes the three-variant mock above; that variant-pitch framing is retired and no winner exists to pick. `design.md` rewritten to match. Owner asked to stop mocking and build the product, so this presentation is parked, not extended. Captured fresh screenshots from the real surface; headless DOM check shows no JS errors and all ten sections and nav links resolve. No app code written — the proof-clip gate still holds.

## 2026-11-18 — render core and deterministic proof clip

`packages/pipeline/src/build-command.ts`, `packages/pipeline/src/presets/vhs-hero.ts`, `proof/render.ts`. Built the pure core first with a failing-test-first loop: `buildCommand(preset, options)` turns a preset and a time window into one FFmpeg argument list, filtergraph and fingerprint, with no filesystem, clock or network. Nine behaviour tests pin layer order to handbook §7, seed 123457, CPU-only filters, bitexact single-thread encoding, the optional OSD overlay input, and purity.

Wrote `vhsHero` from `docs/handbook.txt` §7.2 with six physical layers: optics (lateral chromatic shift, corner falloff), sensor (temporal noise, white clip), encoding (limited luma bandwidth, 629 kHz colour-under), raster (field interlace), tape (head-switch band at the bottom edge, oxide hiss), OSD (native stamp already in the source). Deferred bloom and a generated OSD: bloom needs a split/blend branch, and this FFmpeg build has no `drawtext`.

`proof/render.ts` is a local runner, not app code. Render A and render B of the 1993 NV-S6 source at t=10s for 2.5s are byte-identical: 1,256,160 bytes, sha256 `c5584ec6e1e1594717d1db09fdc595ab7edd8c7fadd8faeeabc1c44ad4ab5820`. G0 determinism passes. The fingerprint originally hashed I/O paths and changed between identical renders; corrected to hash seed + filtergraph + time window only, with a test. Strict `tsc --noEmit` and all nine tests pass.

Visual proof prepared: `proof/before.png` (raw source frame), `proof/after.png` (same frame from the product render), `proof/compare.png` (side-by-side). Objective differences: corner falloff, softer luma, chroma fringing, sensor/tape noise, bottom head-switch band. Authenticity is the owner's gate and is not self-graded. Work stays on `prototype/vhs-product` until that gate passes; no app code written, no spend, no container.

## 2026-11-18 — real ten-chapter website

The owner told us to stop mocking and build the product, so this supersedes the parked presentation above: `apps/web` is a real Vite + strict-TypeScript static site, ten chapters (`hero`, `one-click`, `foundation`, `idea`, `ownership`, `console`, `pipeline`, `proof`, `system`, `plan`), deploy target Cloudflare Pages. The earlier "no app code before the proof gate" hold was lifted by that instruction; the proof clip still needs the owner's eye before any render is sold.

Every number on the page comes from the real pipeline and the real proof render, not the retired mock: seed `123457`, sha `c5584ec…`, fingerprint `f8ae745c…`, 1,256,160 bytes, FFmpeg `8.0.1`, the exact filtergraph. The console chapter is an interface preview with real recipe values and real gate states (G0 PASS, G1/G2 OWNER, G3/G4 LOCKED) — no simulated progress, fake jobs or fake success. The price `$300` is an unapproved recommendation, shown as such.

Two defects found by capturing the real surface, both fixed: the scroll-reveal observer hid real content when it did not fire (removed the hidden state entirely), and `scroll-behavior: smooth` left hash deep links landing blank (changed to instant). CSP was removed from `_headers` because it blocked the inline styles and CSSOM updates the comparison slider needs; the remaining headers keep nosniff, frame, referrer and permission policy.

`pnpm --filter @vhs/web build` passes: strict `tsc --noEmit` clean, 23.98 kB HTML / 15.20 kB CSS / 7.73 kB JS. Verified on the real surface with CDP: slider interaction (`clip-path: inset(0 80% 0 0)`, `left: 20%`, `aria-valuenow=20`), recipe values matching source, light and dark desktop, 390×844 mobile. Screenshots in `proof/site/`. Local visual verification is not the owner's gate — the site look and the proof clip remain owner-owned and are not self-graded.

## 2026-11-19 — sync notes to remote

The owner asked to push everything to remote. Every commit was already synced; `main` and `prototype/vhs-product` both matched `git ls-remote`, with no stashes or tags. The only unsynced items were two untracked root notes. At the owner's direction, committed `REFERENCES.md` (one reference link) and `REQUIREMENTS.md` (rough requirements notes) as-is and pushed `prototype/vhs-product`. Verified the new remote tip equals local HEAD.
