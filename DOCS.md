# DOCS.md — developer's board

## Active

Mutable. Rewritten in place. Source of truth: `JOURNAL.md`.

- Phase: R&D complete; physics handbook, landscape and business plan written; spec proposed.
- Pick: VHS first. Hi8/VHS-C second. MiniDV/DV third.
- Open decision: price — five owner-creative interviews OR launch at $300 and let the first ten jobs set the number. Recommendation: $300 launch.
- Reference footage secured: 2 real tape clips + 1 VCR mechanism clip, 4 study frames. Client source still not supplied; public-domain fallback available.
- Blocker: no git remote; push/verify waits on owner.
- Next gate: one 30-second before/after proof clip. No app code before it passes.
- Landscape verdict: cheap apps own $6–$50; agencies start at $10k; the $200–$500 deterministic finishing pass is the gap. AI fatigue is a tailwind.
- Edge/alpha recorded in `docs/business.md` §4: long reproducibility, physical placement, client footage, AI fatigue; short the global overlay. Moat is the guarantee + campaign lock-in, not the texture.
- Black Friday plan in `docs/business.md` §5: buy reference camcorder + VCR + one 8TB SSD (~$1,110–$1,290). Do not buy blank tape, GPU, or a render farm. Compute watch price: M4 Mac mini $649.
- Distribution: self-serve web URL before native app — `docs/business.md` §6. App store is acquisition, URL is not. Expo shell stays, container changes.
- Design communication in `docs/business.md` §7; slogan candidate "Your footage, finished in 1993." untested.
- Confidence ledger in `docs/business.md` §8: physics/toolchain/demand known; price, buyer payoff, look and run-motion are bets. Many takes expected.
- Pipeline framing and smallest prototype in `docs/prototype.md`: deterministic finishing pipeline, one VHS preset, one 2–3s reference slice, one command, one still.
- Benchmarks from primary sources in `docs/benchmarks.md`: determinism provable by hash; no metric proves authenticity; owner eye stays the gate.
- Free-first system design in `docs/decisions/ADR-002-free-system-design.md`: Cloudflare Pages + one Worker API + D1 + R2, render local until paying, Drizzle over SQLite. Supersedes ADR-001's hosting, database and frontend.
- Expo: not in v1. Web before native; `apps/mobile` can join later over `packages/shared`. See ADR-001.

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
- [x] Commit the initialized repo — `2d6046d chore(repo): initialize vhs project`.
- [ ] Resolve price path (interviews vs $300 launch).
- [ ] Source footage or public-domain fallback for proof clip.
- [ ] Build VHS CPU filtergraph (fixed seed, deterministic).
- [ ] Produce one 30-second before/after proof clip.
- [ ] Owner review of proof clip — the visual gate.
- [ ] Add git remote and push; verify with `git ls-remote origin refs/heads/main`.
- [ ] After proof: scaffold Expo shell, upload → preset → preview → download.

### 2026-11-18 — handbook and landscape

- [x] Write `docs/handbook.txt` — 756-line engineering handbook, 34 sourced references.
- [x] Source real reference footage: 1993 Panasonic NV-S6, 1994 PXL-2000, VCR mechanism.
- [x] Extract 4 study frames and document visual findings in `references/README.md`.
- [x] Research current landscape: apps, hardware, plugins, agencies, analog market, AI dynamic.
- [x] Write `docs/business.md` — stack, business plan, current landscape.
- [ ] Re-check the `[UNVERIFIED]` IT-CCD `-94 dB` figure at `docs/handbook.txt:301` before using it as a product claim.
- [ ] Re-check BT.601-5 / EBU Tech 3213-E primary URLs (404; Wikipedia used as secondary).

### 2026-11-18 — edge and black friday

- [x] Synthesize the edge/alpha bet — written to `docs/business.md` §4.
- [x] Write dated Black Friday procurement plan — `docs/business.md` §5.
- [ ] Validate the alpha with the first ten paid jobs (doubles as the price test).

### 2026-11-18 — productize and distribution

- [x] Write distribution ladder, design communication and confidence ledger — `docs/business.md` §6–§9.
- [ ] Slogan copy — test "Your footage, finished in 1993." against the first ten buyers.

### 2026-11-18 — benchmark and prototype shape

- [x] Define pipeline terminology, technical spine and five benchmark axes — `docs/prototype.md`.
- [x] Define smallest prototype: 2–3s VHS-C reference slice, one command, one before/after still.
- [x] Research benchmark metrics from primary sources — `docs/benchmarks.md`.
- [ ] Build the smallest prototype still.

### 2026-11-18 — hosted stack and skeleton

- [x] Decide stack and folder structure — `docs/decisions/ADR-001-stack.md`.
- [x] Create monorepo skeleton: apps/web, apps/worker, packages/pipeline, packages/shared, tokens.css.
- [ ] Verify golden-master hash matches between local Mac and worker container before any client job.
- [ ] Install Node/npm on PATH and scaffold Next.js app code when the still passes.

### 2026-11-18 — free-first system design

- [x] Write ADR-002 free-first design — `docs/decisions/ADR-002-free-system-design.md`.
- [x] Verify free-tier facts from primary Cloudflare docs and Drizzle D1 guides.
- [x] Rewrite app READMEs for static site + Worker and local render CLI; add plain CSS tokens.
- [x] Supersede ADR-001 hosting, database and frontend; folder rules, pure-pipeline rule and tokens stand.
- Supersedes the "scaffold Next.js app code" tick above: Next.js dropped in ADR-002. Static site + one Worker, no app code before the proof clip gate.

## Review

Close in the same ledger. Add a review section when the proof clip lands.
