# SPEC.md — /vhs finishing service

Status: **proposed**. Owner review is the fork. Do not advance to implementation until the proof-clip gate is agreed.

## Context

A service that takes raw brand footage and returns a 30-second period-accurate VHS/camcorder spot. The job is authenticity, not decoration — buyers specify artifacts by name (chroma bleed, tracking lines, head-switch band, timestamp, dropout). CPU-only, deterministic, no GPU bill. Full research: `docs/research.md`.

```mermaid
flowchart LR
    A[Raw footage] --> B[VHS preset recipe]
    B --> C[CPU FFmpeg filtergraph]
    C --> D[30s spot file]
    E[Reference images + physics] --> B
    F[Fixed seed 123457] --> C
    D --> G{Owner visual gate}
    G -->|pass| H[Sell the service]
    G -->|fail| B
    H --> I[Later: Expo upload → preset → preview → download]
```

## Goals

1. One 30-second, era-accurate VHS spot from client-supplied raw footage.
2. Deterministic and repeatable across a campaign.
3. CPU-only offline batch, no GPU cost.
4. A clear before/after proof clip before any app code.

## Non-goals

- Real-time phone capture.
- Exact CRT emulation in v1 (optional layer only).
- MiniDV as the hero preset.
- An Expo app before service proof.

## Requirements

### Functional

- FR1: Accept raw footage; output a 30-second spot.
- FR2: VHS preset with the full layer stack — optics, sensor, encoding, raster, tape, OSD, automatic systems.
- FR3: Fixed `noise` seed and fixed parameters; byte-identical output.
- FR4: Hi8/VHS-C variant — sharper luma, unchanged chroma; reuse of same stack.
- FR5: MiniDV/DV cheaper color-science preset — upsell only.
- FR6: Timestamp with a period camcorder font, bottom-left.
- FR7: Respect physical recording limits from `README.md` §Recording limits.

### Quality

- QR1: Artifacts placed by physical cause and frame position, not global noise.
- QR2: Head-switch band in bottom 5–8 lines; dropouts as sparse horizontal streaks with previous-line compensation; chroma bleed at high-contrast edges; bloom at highlights only.
- QR3: No red halation — source-coloured lens bloom only.
- QR4: Tape first; CRT separate optional layer triggered by "tape, or the TV it was watched on?"
- QR5: CPU FFmpeg filters only in the final render; no Vulkan/GPU filters.

## Layer ledger

| Layer | Physical constraint | Placement | CPU filter |
|---|---|---|---|
| Optics | Scatter in glass; wavelength refraction | Highlights; lens edges | `gblur` + `blend=screen`; `rgbashift`; `vignette` |
| Sensor | CCD overflow, fixed-pattern noise, AGC | Bright sources; shadows; fixed offsets | `geq` smear; `noise` seed; `lutyuv` knee |
| Encoding | 629 kHz colour-under, 1H comb | High-contrast edges; frame chroma | `chromashift`; `gblur=planes=1:2`; `scale` |
| Raster | Field-based 480i capture | Motion boundaries | `interlace`; `tinterlace`; `separatefields`/`weave` |
| Tape | Head handover −5–8 lines; oxide loss | Bottom 5–8 lines; sparse streaks | `drawbox`/`geq`; `geq` dropout; `noise` hiss |
| OSD | Camera character generator | Bottom-left | `drawtext`, camcorder font |
| Automatic systems | AE hunt, AWB drift, AF pump | Across shots | Per-shot parameter variation |

## Pricing

No public evidence prices a dedicated $200–$500 finishing pass. Two unresolved paths:

1. Interview five agency owners / owner-creatives to name the line item and number.
2. Price at $300 for a 30s spot; first ten jobs set the real number.

The WTP argument is time displacement against a production budget: $200–$500 sits below a $10K production and above a $25–$89 plugin by roughly 3–20x. A tool price and a delivered-spot price are not substitutes.

## Acceptance criteria

- AC1: `ffmpeg` renders a 30-second spot, CPU-only, documented command, verified exit 0.
- AC2: Two identical runs produce identical checksums.
- AC3: Before/after proof clip exists; owner has reviewed the real surface.
- AC4: Every layer in the recipe maps to a row in the layer ledger.
- AC5: Easiest-device answer, reference images, recording limits, and differentiation all present in `README.md`.

## Open questions

- Source footage: client-supplied or public-domain fallback for the proof clip?
- Price path: five interviews or $300 launch?
- Git remote for push?
