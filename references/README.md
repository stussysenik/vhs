# references/ — visual references

Reference images for the VHS-era hardware and signal. Stored locally in `assets/` so the look can be judged against real objects, not recall. Always include these and the easiest-device answer in deliverable summaries.

## Assets

| File | Subject | Source |
|---|---|---|
| `assets/vhs-cassette.jpg` | VHS cassette, top flat | Wikimedia Commons — [VHS-Video-Tape-Top-Flat](https://commons.wikimedia.org/wiki/File:VHS-Video-Tape-Top-Flat_(cropped).jpg) |
| `assets/vhs-recorder-camera-cassette.jpg` | VHS recorder, camera, cassette | Wikimedia Commons — [VHS recorder, camera and cassette](https://commons.wikimedia.org/wiki/File:VHS_recorder,_camera_and_cassette_b.jpg) |
| `assets/jvc-hr-3300u.jpg` | JVC HR-3300U, first VCR | Wikimedia Commons — [JVC-HR-3300U](https://commons.wikimedia.org/wiki/File:JVC-HR-3300U.jpg) |
| `assets/vhs-diagram.png` | VHS tape path diagram | Wikimedia Commons — [VHS diagram](https://commons.wikimedia.org/wiki/File:VHS_diagram.svg) |

Images are thumbnails fetched from Wikimedia Commons. Attribution: respective Commons contributors, reused under their Commons licences. See each source page for the exact licence and author.

## Footage

Real footage, not stock footage sold as reference. Stored in `footage/` so the look can be judged against actual tape artifacts. Verified with `ffprobe` on 2026-11-18.

| File | Capture device | Raster | Length | Source / licence |
|---|---|---|---|---|
| `footage/1993-lombard-street-panasonic-nv-s6.ogv` | Panasonic NV-S6, digitized via DVD recorder | 640×480, 25 fps | 83.96 s | R-E-AL, Wikimedia Commons — CC BY-SA |
| `footage/1994-pxl2000-clippets.ogv` | Fisher-Price PXL-2000 | 320×180, 30000/1001 fps | 32.04 s | Rickjpelleg, Wikimedia Commons — CC BY-SA |
| `footage/vcr-in-action.ogv` | VCR tape transport mechanism | 640×480 | 34.33 s | Priwo, Wikimedia Commons — public domain |

Strongest period reference: the 1993 Lombard Street clip. It reads as real tape because the artifacts are structured, not global:

- Date stamp in the bottom corner, format `13 18 / 15 6 1993` — time and date, period font.
- Chroma bleed concentrated in foliage and high-contrast edges. Luma stays comparatively sharp.
- Washed highlights and a green/magenta cast in midtones.
- Soft luma with no uniform film grain — this is video noise, not emulsion.

The PXL-2000 clip is the cheap end of the same era: lower raster, harsher chroma, no date stamp. Useful for the Hi8/VHS-C variant, not the hero preset.

`frames/` holds four stills extracted for study: `1993-lombard-f20.png`, `1993-lombard-f55.png`, `1994-pxl2000-f08.png`, `vcr-mechanism-f10.png`. Use these when judging a single frame; use the clips when judging motion artifacts (tracking drift, gate weave, head-switch band).

Attribution: respective Wikimedia Commons authors, reused under the licence named above. See each source page for the exact licence version and author.

## Easiest device

- Easiest device to capture reference footage: consumer VHS-C camcorder (e.g. JVC GR-AX series). Composite out, physical artifacts, small form factor. Full-size VHS camcorders are bulkier for the same signal.
- Easiest format to reproduce in post: VHS. Fixed, spatially structured artifacts map directly to deterministic parameters. Hi8/VHS-C reuses the stack; MiniDV is easiest of all but reads as clean digital.
- Easiest device to render: any CPU Mac. No GPU required.

## Recording limits

| Limit | NTSC | PAL |
|---|---|---|
| Tape speed (SP) | 3.335 cm/s | 2.339 cm/s |
| Max consumer cassette | T-240 ≈ 4 h SP | E-300 ≈ 5 h SP |
| Common cassette | T-120: 120/240/360 min SP/LP/EP | E-180: 180 min SP |
| Head drum | 1798.2 RPM | 1500 RPM |
| Luma ceiling | ~240 TVL | ~240 TVL |
| Lines | 480i | 576i |

Full facts and sources in `../docs/research.md`.
