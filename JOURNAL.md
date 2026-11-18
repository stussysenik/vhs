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
