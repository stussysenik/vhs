# docs/prototype.md — pipeline shape and smallest prototype

Status: 2026-11-18. Direction only, no code yet. Source for physics is `docs/handbook.txt`; source for metrics is `docs/benchmarks.md`.

## 1. What to call this

- The build: a **deterministic video finishing pipeline**.
- The sell: a **finishing service** — the pipeline plus a human eye, sold per spot.
- The company: a **processing / finishing studio**, not an app company.
- "Pipeline" is the load-bearing word: ordered stages, each with one physical cause, each independently testable and replaceable.

A pipeline is not a filter stack. A filter stack applies effects; a pipeline models stages of a real system — lens, sensor, encoder, raster, tape, character generator — in the order they happen.

## 2. The technical spine — keep the details in one home

| File | Role |
|---|---|
| `docs/handbook.txt` | Physics and why. Source of truth for causes. |
| `recipes/vhs-hero.txt` | The frozen filtergraph, one command. To be created. |
| `docs/benchmarks.md` | How we measure. |
| `references/footage/`, `references/frames/` | Golden-master input and real-tape comparison frames. |
| `JOURNAL.md` | Why each decision changed. |

One fact, one home. Do not copy physics into the recipe or metrics into the handbook. Reference instead.

## 3. Benchmark structure — five axes

1. **Determinism** — binary. A rerun with the same seed must be byte-identical.
2. **Placement fidelity** — artifacts land where physics puts them. Compare against the real 1993 frames in `references/frames/`, not against adjectives.
3. **Perceptual authenticity** — a human gate. No full-reference metric can prove "this looks like real tape" without clean ground truth.
4. **Performance** — seconds per 30-second spot on CPU, on the target machine.
5. **Cross-machine reproducibility** — same FFmpeg version, same seed, same bytes.

A **golden master** anchors this: one frozen input slice and one frozen canonical output. Every change is measured against it.

## 4. Smallest prototype

Goal: answer "does the look pass the eye" in minutes.

- **Input:** a 2–3 second slice of the 1993 Panasonic NV-S6 reference clip already in `references/footage/`.
- **Preset:** one. VHS hero, six layers in handbook order — optics → sensor → encoding → raster → tape → OSD.
- **Implementation:** one shell script, one FFmpeg command, seed `123457`, no GPU, pinned FFmpeg version.
- **Output:** one processed slice and one before/after still from the same frame.
- **Checks:** byte-identical rerun; single-layer A/B against the reference frame; owner eye.
- **Time box:** one session.

Not in the smallest prototype: 30 seconds, multiple presets, upload, preview, URL, app, marketplace, pricing.

## 5. Why this shape

- It tests the riskiest assumption first — the look — before anything is wrapped around it.
- The six layers are already specified in `docs/handbook.txt` §7. This is assembly, not invention.
- The fixed seed makes a failed take one changed number, not a rewrite.
- It fails cheap: if the still looks like a $6 filter, we stop before building anything else.

## 6. What comes after

1. Still passes → 30-second proof clip, the owner visual gate.
2. Clip passes → manual service, ten paid jobs set the price.
3. → self-serve web URL (upload → preset → preview → download).
4. → native app only if repeat buyers ask for it.

Fork: build the 2–3 second before/after still first.
