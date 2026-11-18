# Period-camera finishing — research

2026-11-18

Status: R&D complete. Pick: VHS first. Price remains unproven.

Sources are labelled `[F]` (full page text retrieved) and `[S]` (search-indexed snippet only; direct fetch blocked).

## The question

A service that takes raw brand footage and returns a 30-second spot with period-accurate camcorder emulation — grain, chroma bleed, scanlines, timestamp, tape damage — priced $200–$500 per spot. CPU-only, deterministic, no GPU bill.

Three things to decide:

1. What problem are we actually solving.
2. Which medium to emulate first, chosen from physics and demand.
3. Whether to study the craft before building, and how much.

## What we are solving

The job is **authenticity, not decoration**. Buyers describe artifacts by name — tracking lines, tape wobble, chroma bleed, timestamp, dropout — not by mood.

- Wired: "This isn't a filter... The idea is, this thing is a simulator." `[F]` https://www.wired.com/2015/08/vhs-camcorder/
- Product Hunt, Flipcorder maker: "I really wanted a way to capture those moments and keep authentic video alive - I feel we have lost so much chasing perfection for social media, that the messiness of a camcorder is appealing and comforting." `[F]` https://www.producthunt.com/products/flipcorder
- r/videography: "I feel like putting an old camcorder on a gimbal would remove part of the look that makes it feel of the era." `[S]` https://www.reddit.com/r/videography/comments/ra2njz/anyone_else_use_a_vintage_dad_cam_as_part_of/
- ACR journal: "Past-centric ads use familiar cultural cues—such as classic jingles, pixelated graphics, VHS aesthetics, or retro logos—to trigger emotional recall..." `[F]` https://acr-journal.com/article/digital-nostalgia-marketing-how-past-centric-ads-affect-gen-z-consumption-1527/

The professional pain is **time cost**, measured in dollars by the people doing it:

- Creative Cow, Joseph W. Bourke (Owner/Creative Director, Bourke Media): "A black bar and the Offset filter will give you some of the tape tracking errors... which would take waaay longer than spending 49 bucks for the script... especially if you're charging for this project." `[F]` https://creativecow.net/forums/thread/80s90s-vhs-look-eat-randy-example-in-after-effects/
- Filmimpact "Impact VHS Damage": "Yes, it costs. $89." and "it's very customizable" — Greg Leslie, same thread. `[F]`
- SuperVHS: "a $25 Fusion fuse with a heavy, glitchy tape look." `[F]` https://xere.my/comparisons/supervhs-alternative/

## Which medium is named first

**VHS is the default named format.** MiniDV, DV, Hi8 and Betacam are real but secondary period markers.

- Creative Cow: "For ages now I've been attempting to create a convincing, damaged VHS tape look." `[F]` https://creativecow.net/forums/thread/80s90s-vhs-look-eat-randy-example-in-after-effects/
- r/camcorders: "(VHS, VHS-C, Video8, Hi8). VHS/8mm are ancient. capture old 8mm tapes." `[S]` https://www.reddit.com/r/camcorders/comments/1mz70ne/not_sure_why_theres_so_much_hate_lately_on_vhs_or/
- PremiumBeat: "Need that DV look for your '90s-era project?" `[F]` https://www.premiumbeat.com/blog/create-dv-camcorder-look-after-effects/
- r/cinematography: "Looking for advice on what VHS or Mini DV camera to buy for client work." `[S]` https://www.reddit.com/r/cinematography/comments/1eshkfb/looking_for_advice_on_what_vhs_or_mini_dv_camera/
- Olivia Rodrigo "Drop Dead": "shot with BetaCam, S-VHS, and MiniDV cameras at the Palace of Versailles." `[S]` https://www.reddit.com/r/popculturechat/
- r/Filmmakers: "if I am going for the 90s camcorder look I should decrease resolution to < 720p." `[S]` https://www.reddit.com/r/Filmmakers/comments/6sv3ty/what_resolution_are_old_90s_camcorders/

Positioning consequence: sell "period-accurate camcorder" as the umbrella, list **VHS first**, let the buyer name DV / Hi8 / Betacam.

## The specifying vocabulary is artifact-based

- Creative Cow: "The little line of static and displaced footage down the bottom. The general quality and colour burning. At 0:41 where the tape appears to slow down. and more specifically, the crazy fuzziness up the top afterwards." `[F]`
- Wired: "wiggling tracking lines, usually across a third or so of the screen... particular color gamut, maybe some ghosting... ultra-familiar timestamp in the bottom left corner." `[F]`
- E240 App Store: "tracking noise, colour bleed, tape wobble, a timestamp in the corner, and audio that sounds like it came off a cassette." `[F]` https://apps.apple.com/do/app/vhs-cam-e240/id1538403735?l=en-GB&platform=vision
- effect.app: "tracking errors, color bleeding, tape dropout, wobble, grain, and chromatic artifacts that define the authentic VHS aesthetic." `[F]` https://effect.app/effects/vhs
- VHS Pro docs: "Chroma bleed, ringing, tape noise, tracking noise and the torn lines at the bottom of the frame." `[F]` https://pixelsorter.studio/support/docs/vhspro

Two distinctions that matter for a deterministic pass:

- **Tape vs display** — Modulate: "VHS artifacts come from the tape and player, CRT artifacts (scanlines, phosphor glow, curvature) come from the display it was watched on." `[F]` https://modulate.to/effects/vhs/
- **Real vs procedural** — xere.my: "read as a real cassette rather than a glitch pass: accurate color bleeding, tracking errors, and VCR overlays instead of procedural noise." `[F]`

**Timestamp is a recurring named requirement.**

- Wired: "Worth designed an entirely new character set for the timestamp, which is an amalgam of every camcorder font he could find... it's a huge part of the videos everyone remembers." `[F]`
- E240: "Timestamp with the real date and time, in the proper camcorder font." `[F]`

## Tools, complaints, and the opening

Consumer apps prove mass demand and the authenticity gap:

- VHS Camcorder / Rarevision, Wired — launched at "$3.99", hit "No. 2 paid app" "second only to Minecraft" 10 days after launch. `[F]`
- Dazz Cam, App Store — 4.8/5, 118K ratings; "Fertilizer Body", 2020-01-21: "it looks too clean, not just the images themselves, but the timestamp is by no means authentic-looking." `[F]` https://apps.apple.com/us/app/dazz-cam-vintage-camera/id1422471180?see-all=reviews
- Daze Cam, App Store — 4.7/5, 12K ratings; "Fanta🙈🌹", 2022-08-21: "the quality seems more fake in a sense when it didn't look like I was taking a real film picture." `[F]` https://apps.apple.com/us/app/1464359734?l=zh-Hant-TW&see-all=reviews&platform=iphone
- Daze Cam — "Bren5283", 2025-02-01: "now Daze Cam feels like just another generic photo app... another paid subscription service that blends into an already oversaturated market." `[F]`
- E240 — "Not a filter slapped on top of a clean video. The real thing: tracking noise, colour bleed, tape wobble..." and "Seven cassettes... Two of them run on a real NTSC signal simulation." `[F]`

**Unmet pro need: batch / offline processing.**

- Daze Cam — "suburbanbeat", 2023-10-11: "it would be super helpful to have more bulk processing options... A desktop app for Mac or a Photoshop plugin would be amazing." `[F]`
- Daze Cam — "Soccersoccersoccersoccee", 2025-03-16: "now it lags even if using the filter while capturing is disabled." `[F]`
- Wired: "it runs at like 2 frames per second... next to impossible to do this kind of real-time conversion and rendering on a phone... The entire rendering is done on the GPU." `[F]`

Real-time phone rendering was the old constraint. An offline CPU pass removes it.

## Will buyers pay $200–500 per 30s spot

No direct public evidence prices this exact service. State that plainly.

Budget context exists:

- Tools: $49 script, $89 Filmimpact, $25 SuperVHS, E240 at "$4.99"/"$14.99"/"$29.99". `[F]` (all above)
- Agencies: Purple Spider — "Video production starts at $10,000"; "Creative direction starts at $2,000"; "Focused sets from $1,500"; "Product Drop From $3,250". `[F]` https://purplespideragency.com/
- Purple Spider already sells the aesthetic: "Full-day event coverage: VHS + digital capture, VIP portrait sessions, and media oversight from setup to wrap." `[F]`

Who buys: agencies and owner-creatives billing client projects, not consumers.

The WTP argument is time displacement against a production budget: $200–500 sits below a $10K production and above a $25–$89 plugin by roughly 3–20x. A tool price and a delivered-spot price are not substitutes; no source conflates them.

## Where the conversations happen

Highest evidence yield: Creative Cow, App Store reviews, Product Hunt maker text, Wired, tutorial sites (PremiumBeat), plugin comparison sites (xere.my).

Named in brief but low or never captured: DVXuser.

Reddit yielded search snippets only — direct fetch, `.json`, `old.reddit.com` and `r.jina.ai` were all blocked. Product Hunt reviews were 403; only maker text was retrieved. Rarevision App Store reviews returned 429.

## Confidence and limits

- Strong: format demand, specifying vocabulary, tool landscape, named complaints, job-to-be-done.
- Moderate: agencies selling VHS capture as part of packages — one clear example (Purple Spider) plus nostalgia-marketing copy.
- Weak / absent: a direct quote pricing a dedicated finishing pass at $200–500 per 30s.
- Every Reddit claim is a search snippet, not a verified thread body.

## Physics: the signal chain

Composite analog tape and digital tape are different physical objects, which is why one emulates well and the other barely reads as a "look."

| Dimension | VHS / VHS-C (composite analog) | Hi8 / 8mm (composite analog) | MiniDV / DV (component digital) |
|---|---|---|---|
| Recording domain | FM luma + downconverted color-under chroma on magnetic tape | Same architecture, higher FM carrier | 8-bit component DCT intraframe, 25 Mb/s, ECC |
| Luma FM carrier / bandwidth | 3.4–4.4 MHz NTSC, 3.8–4.8 MHz PAL → ~240 TVL | 5.7–7.7 MHz (~2.0 MHz BW) vs Video8 4.2–5.4 MHz → ~400 TVL | 13.5 MHz sampling, ~500 lines, ~54 dB SNR |
| Chroma handling | 3.58 MHz subcarrier downconverted to 629.371 kHz (40× line rate) → low chroma resolution, comb separation needed | Chroma bandwidth essentially unchanged from VHS (luma improved, chroma not) | 4:1:1 NTSC / 4:2:0 PAL, digital chroma, no color-under |
| Head / track | 2-head helical scan, ±6° azimuth, handover each field → switch band | Same 2-head handover | ECC hides errors; no visible switch band |
| Transfer to edit | Composite analog, each generation adds loss | Composite/S-video analog | IEEE-1394 FireWire bit-for-bit, no generation loss |

Sources: [SMPTE 32M-2004](https://decode-orc.github.io/analogue-video-specifications/vhs/SMPTE-32M-2004/markdown/) · [JVC VTG82063 §1](https://decode-orc.github.io/analogue-video-specifications/vhs/JVC-Video-Technical-Guide-VTG82063/section-1/) · [JVC §3](https://decode-orc.github.io/analogue-video-specifications/vhs/JVC-Video-Technical-Guide-VTG82063/section-3/) · [IEC 60774-1](https://standards.iteh.ai/catalog/standards/sist/9f821765-e235-49e4-bf65-8081ea9c0605/sist-en-60774-1-1999) · [Wikipedia VHS](https://en.wikipedia.org/wiki/VHS) · [Wikipedia Hi8](https://en.wikipedia.org/wiki/Hi8) · [Videomaker Hi8 CCD-TR700](https://www.videomaker.com/article/c5/291-handycam-top-model-hi8-ccd-tr700/) · [MediaCollege DV](https://www.mediacollege.com/video/format/dv/) · [Wikipedia DV](https://en.wikipedia.org/wiki/DV_(video_format)) · [adamwilt DV-tech](https://adamwilt.com/DV-tech.html) · [LoC fdd000183](https://www.loc.gov/preservation/digital/formats/fdd/fdd000183.shtml) · [LoC fdd000352 / Rec.601](https://www.loc.gov/preservation/digital/formats/fdd/fdd000352.shtml) · [TV Technology 4:2:2](https://www.tvtechnology.com/opinions/what-is-422) · [Videomaker camcorder formats](https://www.videomaker.com/article/f6/8128-a-quick-guide-to-camcorder-formats/)

## Artifact inventory, by physical cause

| Artifact | Format | Physical cause | Distinctive or cliché |
|---|---|---|---|
| Chroma bleed / horizontal color smear | VHS, Hi8 | 629 kHz color-under chroma; comb separation errors | **Distinctive** — the signature analog artifact ([JVC §3](https://decode-orc.github.io/analogue-video-specifications/vhs/JVC-Video-Technical-Guide-VTG82063/section-3/)) |
| Head-switch band, frame bottom | VHS, Hi8 | 2-head handover 5–8 lines before vertical sync | **Distinctive** — fixed frame position ([AVAA](https://www.avartifactatlas.com/artifacts/head_switching_noise.html), [Sencore TT108](https://docs.ampnuts.ru/eevblog.docs/Sencore/Sencore_Tech_Tips/TT108p%20-%20Setting%20VCR%20Head%20Switching%20With%20The%20Waveform%20Analyzer.pdf)) |
| Luma softness / ~240 TVL ceiling | VHS | FM luma bandwidth limit | **Distinctive** ([SMPTE 32M](https://decode-orc.github.io/analogue-video-specifications/vhs/SMPTE-32M-2004/markdown/)) |
| Dropout white/black streaks | VHS, Hi8, DV hidden by ECC | Oxide loss; 1H-delay dropout compensator inserts previous line | Real; **cliché** when overdone or used on DV ([JVC §1](https://decode-orc.github.io/analogue-video-specifications/vhs/JVC-Video-Technical-Guide-VTG82063/section-1/), [Goodman 1983](https://www.worldradiohistory.com/BOOKSHELF-ARH/Technology/Technology-General/Maintaining-%26-Repairing-Videocassete-Recorders-Goodman-1983.pdf)) |
| Tape hiss / low-light noise | VHS, Hi8 | Magnetic grain + CCD AGC gain | Real but **cliché** at heavy strength ([Videomaker CCD](https://www.videomaker.com/article/f6/9782-ccds-capturing-the-image/)) |
| Higher luma detail, chroma still soft | Hi8/S-VHS | Wider FM luma, unchanged chroma BW | **Distinctive** combination ([Wikipedia Hi8](https://en.wikipedia.org/wiki/Hi8)) |
| Vertical smear / blooming around bright lights | All CCD camcorders | CCD charge overflow, IT-CCD smear −94 dB | **Distinctive** to CCD era ([ITE'97](https://www.jstage.jst.go.jp/article/iteac/1997/0/1997_4/_pdf/-char/en), [EBU Tech 3281](https://tech.ebu.ch/docs/tech/tech3281.pdf)) |
| DV DCT blocking / mosquito on motion | MiniDV | 5:1 intraframe DCT at 25 Mb/s | **Distinctive** to DV, not tape ([adamwilt](https://adamwilt.com/DV-tech.html)) |
| Edge chroma fringing | MiniDV | 4:1:1 / 4:2:0 subsampling, not tape | **Distinctive** to DV ([MediaCollege](https://www.mediacollege.com/video/format/dv/)) |
| Washed-out whites, clipped highlights | All camcorders | Knee/white clip + Rec.601 limited range on full-range display | **Distinctive** color-science trait ([BBC WHP053](https://downloads.bbc.co.uk/rd/pubs/whp/whp-pdf-files/WHP053.pdf), [Sony HDC manual](https://manualsdump.com/en/manuals/sony-930model-950model-900model/210724/174)) |
| Scanlines, RGB split, tracking wobble, PLAY/timestamp OSD | Display/OSD, not tape | CRT raster, lens, camera text overlay | **Cliché** — do not pile on ([ffmpeg-filters](https://ffmpeg.org/ffmpeg-filters.html)) |

## Layer map: physical origin → CPU filter

| Layer | Physical origin | Artifacts | CPU FFmpeg filter |
|---|---|---|---|
| Optics / lens | Lens glass, coatings, aperture, mechanical falloff | Bloom (source-colored), chromatic aberration, vignette | `gblur=sigma=6:steps=2` + `blend=all_mode=screen` for bloom; `rgbashift=rh=2:bh=-2` for fringing; `vignette=a=PI/5` |
| Sensor (CCD) | Pixel photodetectors, dark current variation (DSNU/PRNU), antiblooming and knee circuits | Fixed-pattern noise, low-light AGC noise, vertical smear, highlight clipping, desaturated shadows, color matrix | `noise=alls=2:allf=t:all_seed=123457`; static FPN via `geq` with X/Y-indexed offset; `lutyuv=y='min(val*1.05\,235)'`; `eq`/`colorbalance`/`colorchannelmixer` |
| Encoding | FM color-under recording (analog) or DCT codec + subsampling (digital) | Composite Y/C bandwidth loss, chroma bleed, luma softness, DV fringing, DCT blocking | `scale` down/up for luma bandwidth; `chromashift=cbh=3:crh=-3` / `gblur=planes=1:2` for chroma bleed; `format=yuv411p` for DV |
| Raster | Field-based 480i/576i capture and CRT display scan | Interlace comb on motion, scanlines (display, not tape) | `interlace=scan=tff:lowpass=complex`; `tinterlace=mode=interleave_top`; `separatefields`/`weave` |
| Tape | 2-head helical handover, oxide loss, head azimuth | Head-switch band at frame bottom, dropout streaks with 1H compensation, jitter | `geq`/`drawbox` for switch band; `geq` dropouts; `noise=alls=8:allf=t+u` for hiss |
| OSD | Camera character generator overlaying date/time text | Date stamp, PLAY/SP indicators | `drawtext=text='%{pts}':fontsize=24:fontcolor=white:x=w-tw-20:y=h-30` |

Filter syntax and parameters: [FFmpeg filter reference](https://ffmpeg.org/ffmpeg-filters.html) (§11.183 `noise`, §11.112 `geq`, §11.283 `vignette`, §11.76 `drawtext`, §16.4 `chromaber_vulkan`).

**Physical correction:** halation is a film-emulsion effect (light reflecting off the base-air interface, red-biased). A CCD camcorder has no film base. The period-accurate optics artifact is **lens bloom**, not halation — use source-colored bloom via `gblur` + `blend=screen`. Adding red halation imports an artifact that was not there. ([camera-wiki halation](https://camera-wiki.org/wiki/Halation), [CINEON bloom vs halation](https://cineon.app/blog/bloom-is-not-halation))

**GPU versus CPU:** for the final render, no Metal/GPU shader is needed — every layer has a CPU filter, fixed parameters and a fixed `noise` seed give byte-identical output. The only GPU-relevant filter, `chromaber_vulkan`, is Vulkan-only and replaceable by `rgbashift`/`chromashift`. GPU shaders reappear only as an optional real-time preview accelerator in the app shell, never as a fidelity requirement. ([§16 Vulkan filters](https://ffmpeg.org/ffmpeg-filters.html))

**Why deterministic beats real gear:** real tape cannot repeat an artifact — dropouts and noise are stochastic magnetic events tied to tape condition and head contact. A fixed stack wins on repeatability (seed 123457), no generational loss (each analog copy adds noise and truncates high frequencies), speed (random frame access over tape shuttling), and per-spot consistency across a campaign. ([Goodman 1983](https://www.worldradiohistory.com/BOOKSHELF-ARH/Technology/Technology-General/Maintaining-%26-Repairing-Videocassete-Recorders-Goodman-1983.pdf), [Videomaker "Clean Copies"](https://www.videomaker.com/article/f6/7113-clean-copies-one-generation-to-the-next/), [Videomaker "Analog vs Digital Editing"](https://www.videomaker.com/article/c3/3250-analog-vs-digital-editing/), [Wikipedia generation loss](https://en.wikipedia.org/wiki/Generation_loss))

**Why global grain fails:** real artifacts are signal-dependent and spatially structured, not evenly sprinkled. `noise=alls=N` alone is the generic filter look. Place each layer where physics puts it — head-switch band in the bottom 5–8 lines, dropouts as sparse horizontal streaks with previous-line compensation, chroma bleed at high-contrast edges only, bloom around highlights only, hiss weighted to shadows. ([EMVA 1288 §4](https://www.emva.org/wp-content/uploads/EMVA1288-3.1a.pdf), [Stanford FPN](https://isl.stanford.edu/~abbas/ee392b/lect07.pdf), [JVC §3](https://decode-orc.github.io/analogue-video-specifications/vhs/JVC-Video-Technical-Guide-VTG82063/section-3/))

## The pick: VHS first

Demand and physics converge.

- **Demand:** VHS is the default named format in threads, tutorials, app reviews and campaign references. Buyers specify it by artifact name.
- **Physics:** VHS artifacts are fixed and spatially structured — the 629 kHz chroma ceiling, the ~240 TVL luma ceiling, the head-switch band at a known frame position. Those are deterministic parameters. MiniDV's ECC removes tape artifacts, so its "look" reduces to `format=yuv411p`, DV-like softening and an `eq`/`colorbalance`/`curves` chain — close to clean digital and hard to sell as a distinct era.

Ship order:

1. **VHS** — the hero preset, full analog stack.
2. **Hi8 / VHS-C** — variant of the same stack: sharper luma, unchanged chroma. Near-zero extra work.
3. **MiniDV / DV** — a cheaper color-science preset, useful as an upsell but not the hero.

Positioning: sell "period-accurate camcorder" as the umbrella, list VHS first, let the buyer name DV / Hi8 / Betacam.

## Are we studying?

Yes, but narrowly. Study the physics only to place each layer correctly, then stop. The research above is the study.

The trap is letting study become the deliverable. The gate is one 30-second proof clip: same raw source, VHS preset, before/after. After that the work moves to selling the service, not refining the model.

## Next decision

Price is the one unproven claim. Two paths:

1. Interview five agency owners / owner-creatives to name the line item and the number.
2. Price at $300 for a 30s spot and let the first ten jobs set the real number.

---

# System design: `/vhs`

Name: `/vhs`. It is the offer's label now and, later, the Expo Router route (`app/vhs.tsx`). The slash keeps it a command, not a brand story.

## Format: what VHS physically is

VHS is not "low resolution with grain." It is a composite analog system with a specific spectrum:

- Luma is FM-modulated at 3.4–4.4 MHz (NTSC) → ~240 TVL ceiling.
- Chroma is downconverted to 629.371 kHz (40× line rate) and multiplexed *below* luma → ~0.5 MHz bandwidth, roughly one fifth of luma resolution. This is why colour bleeds horizontally.
- Playback separates Y/C with a 1H-delay comb filter. Imperfect separation produces cross-colour (dot crawl) and cross-luma (rainbow on fine detail). This is the signature, not noise.
- Two heads alternate on a helical scan at ±6° azimuth. Handover occurs 5–8 lines before vertical sync → head-switch band fixed at the frame bottom.
- Oxide loss produces a dropout. A 1H-delay compensator inserts the previous line, so a dropout is a horizontal streak that repeats the line above.
- Timebase error produces line-rate horizontal wobble. The TBC corrects most of it; residual jitter remains.
- Each analog generation adds noise, truncates bandwidth and shifts chroma phase → progressive desaturation and a brown/green cast.

Constraint that follows: every artifact has a **position and a cause**. Nothing is global.

Sources: [SMPTE 32M-2004](https://decode-orc.github.io/analogue-video-specifications/vhs/SMPTE-32M-2004/markdown/) · [JVC VTG82063 §1](https://decode-orc.github.io/analogue-video-specifications/vhs/JVC-Video-Technical-Guide-VTG82063/section-1/) · [JVC §3](https://decode-orc.github.io/analogue-video-specifications/vhs/JVC-Video-Technical-Guide-VTG82063/section-3/) · [Goodman 1983](https://www.worldradiohistory.com/BOOKSHELF-ARH/Technology/Technology-General/Maintaining-%26-Repairing-Videocassete-Recorders-Goodman-1983.pdf)

## Optics: what the camera contributed

A 1997 consumer camcorder was a small CCD (1/3" or 1/4"), a plastic zoom, and three automatic systems:

- Auto exposure with a knee and white clip → hard highlight rolloff, washed whites.
- Auto white balance → green/cyan cast, drift between shots.
- Auto focus → hunt and pump on movement.
- CCD smear → vertical streak from bright lights (charge overflow), distinct from lens bloom.
- Lens bloom → source-coloured scatter in glass, not red film halation.
- Chromatic aberration at lens edges, vignette wide open, softness at maximum zoom.

The automatic systems matter more than the glass. A modern camera makes correct decisions; a 1997 camera made plausible ones. Emulating the **decision errors** — AE hunting, AWB drift, AF pumping — reads as more period than any texture.

Sources: [ITE'97](https://www.jstage.jst.go.jp/article/iteac/1997/0/1997_4/_pdf/-char/en) · [EBU Tech 3281](https://tech.ebu.ch/docs/tech/tech3281.pdf) · [CINEON bloom vs halation](https://cineon.app/blog/bloom-is-not-halation) · [BBC WHP053](https://downloads.bbc.co.uk/rd/pubs/whp/whp-pdf-files/WHP053.pdf)

## Tape versus display

The remembered "VHS look" is mostly the **display**: scanlines, phosphor glow, curvature, overscan, RGB mask. Those are CRT artifacts, not tape artifacts.

- The deliverable is a spot shown on modern screens → emulate tape first.
- CRT is a separate optional layer for clients who want the memory rather than the mechanism.
- One question for the buyer, with two clear answers: "tape, or the TV it was watched on?"

Source: [Modulate](https://modulate.to/effects/vhs/) — "VHS artifacts come from the tape and player, CRT artifacts (scanlines, phosphor glow, curvature) come from the display it was watched on."

## Layer ledger

| Layer | Physical constraint | Placement | CPU filter |
|---|---|---|---|
| Optics | Scatter in glass; wavelength-dependent refraction | Highlights only; lens edges | `gblur` + `blend=screen`; `rgbashift`; `vignette` |
| Sensor | CCD charge overflow, fixed-pattern noise, AGC | Bright sources; shadows; fixed pixel offsets | `geq` smear; `noise` seed; `lutyuv` knee |
| Encoding | 629 kHz colour-under, 1H comb separation | High-contrast edges; whole-frame chroma bandwidth | `chromashift`; `gblur=planes=1:2`; `scale` down/up |
| Raster | Field-based 480i capture | Motion boundaries | `interlace`; `tinterlace`; `separatefields`/`weave` |
| Tape | Head handover at −5–8 lines; oxide loss; TBC residual | Bottom 5–8 lines; sparse horizontal streaks | `drawbox`/`geq`; `geq` dropout; `noise` hiss |
| OSD | Camera character generator | Bottom-left corner | `drawtext` with a camcorder font |
| Automatic systems | AE hunt, AWB drift, AF pump | Across shots, not frames | Per-shot parameter variation in the recipe |

## Art, aesthetics, cultural value

- VHS artifacts are **indexical**: they are evidence of a physical process, so they operate as a truth claim — "this really happened." A filter simulates the proof; viewers feel the difference. That is the Dazz Cam complaint in one sentence.
- The look carries **earned trust**, not decoration. Analog imperfection reads as unoptimised and human; nostalgia marketing borrows that credibility for a brand.
- The failure mode is costume: polish everywhere else plus VHS on top reads as irony. The aesthetic has to serve the content, or it advertises the treatment instead of the product.
- Period accuracy has a cultural cost. The look carries class and era assumptions — suburban home video, 4:3 family archive, low status. Some brands want that; others want only the texture. Ask which.
- The tool should feel like a tape deck, not a toy: honest states, labelled controls, density, neutral voice, colour marking state only.

## Expo decision

Later. `/vhs` as a route expects `app/vhs.tsx` in Expo Router. When the shell exists: upload → preset → preview → download. CPU FFmpeg renders the final spot; a GPU shader is only for real-time scrubbing. Scaffold with `npx --yes @expo/agent-cli@latest new <directory>`. Nothing to build now — the service sells a file, not a screen.
