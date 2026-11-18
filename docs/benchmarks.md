# docs/benchmarks.md — quality metrics, determinism, and the limits of measurement

Status: derived from primary sources, checked 2026-11-18. This records what established metrics measure and where they stop. Physics facts are not repeated here; read `docs/research.md` for those.

## Context

The offer is a 30-second era-accurate VHS spot from client footage, finished by a deterministic CPU FFmpeg recipe with a fixed `noise` seed (`all_seed=123457`). Two different questions get conflated when people ask for "benchmarks":

1. **Did the pipeline reproduce itself?** This is answerable exactly, with a hash.
2. **Does the output read as real 1993 tape?** There is no clean ground truth to compare against, so no full-reference metric answers it.

The table below separates the two. The protocol in §4 is built around that split.

```mermaid
flowchart LR
    A[Same source + recipe + seed] --> B[Two renders]
    B --> C[Hash equality: byte-identical]
    C -->|pass| D[Determinism proven]
    B --> E[Full-reference metrics vs clean source]
    E --> F[Pixel/structural drift only]
    G[Human panel vs real tape captures] --> H[Authenticity judgment]
    F -.cannot substitute.-> H
    D -.says nothing about.-> H
```

## 1. Primary-source metric table

| Metric | What it measures | Primary source | Can / can't tell us for VHS |
|---|---|---|---|
| **PSNR** | Mean squared pixel error between two signals, in dB | FFmpeg `psnr` filter, [ffmpeg-all.html §39.206](https://ffmpeg.org/ffmpeg-all.html) | **Can:** catch an unintended pixel change between two runs of our own recipe, frame by frame via `stats_file`. **Can't:** rate "tape-ness." Comparing clean source to our output gives a low number by design — every artifact is intentional error. A change that lowers PSNR can look *more* authentic. |
| **SSIM / MS-SSIM** | Structural similarity (luminance, contrast, structure); MS-SSIM repeats it across scales to handle viewing resolution changes | Wang, Simoncelli & Bovik, Asilomar 2003 ([full text PDF](https://www.cns.nyu.edu/pub/eero/wang03b.pdf), [IEEE record](https://ieeexplore.ieee.org/abstract/document/1292216)); FFmpeg `ssim` filter ([§39.247](https://ffmpeg.org/ffmpeg-all.html)) | **Can:** detect structural drift across takes of the same recipe, more perceptually aligned than PSNR. **Can't:** judge era fidelity. It assumes the reference is the better image; for us the reference is the *wrong* image (too clean). Note FFmpeg's `ssim` is single-scale; MS-SSIM ships in Netflix's `vmaf` tool, not in that filter. |
| **VMAF** | Full-reference perceptual score, 0–100. Fuses detail-loss (ADM2), information-fidelity (VIF) and motion features with an SVM trained on human opinion scores; ≈6 points ≈ 1 JND | [Netflix/vmaf README](https://github.com/Netflix/vmaf) · [models doc / NEG mode](https://github.com/Netflix/vmaf/blob/master/resource/doc/models_v0.md) · [score interpretation, USC slide](https://mcl.usc.edu/wp-content/uploads/2018/10/2018-10-25-Netflix-Worked-with-Professor-Kuo-on-Video-Quality-Metric-VMAF.pdf) · [Wikipedia summary](https://en.wikipedia.org/wiki/Video_Multimethod_Assessment_Fusion) | **Can:** track human-correlated drift due to *compression and rescaling* against a chosen reference. **Can't:** score authenticity. It is trained to reward looking like the reference; our product *is* the departure from the reference, so VMAF penalises the artifact stack as damage. Scores are source-relative — "say nothing about the quality of the source." Independent results are mixed: one paper found it did not beat SSIM/MS-SSIM on a video dataset (Wikipedia, same link). |
| **LPIPS-style perceptual distance** | Distance between deep VGG features; validated against human 2AFC similarity judgments, outperforms PSNR/SSIM on that dataset | Zhang et al., CVPR 2018, [arXiv:1801.03924](https://arxiv.org/abs/1801.03924), [code](https://github.com/richzhang/PerceptualSimilarity) | **Can:** rank perceptual closeness to a reference better than shallow metrics. **Can't:** tell whether the closeness is period-correct. Requires PyTorch models, is not in FFmpeg, and was trained on natural-image similarity, not on "does this belong in 1993." |
| **Temporal stability / flicker** | Frame-to-frame coherence: motion or optical-flow consistency, temporal motion smoothness, STRRED, VQM's temporal features. ITU-T P.910 defines SI/TI as *content* covariates, not quality scores | Wang, [Temporal Motion Smoothness, ICIP 2018](https://eceweb.uwaterloo.ca/~z70wang/publications/icip18.pdf) · [VQM, NTIA/IEEE](https://its.ntia.gov/publications/download/ieee04.pdf) · [temporal-aware VQA review, Appl. Sci. 2026](https://www.multimedia.edu.pl/publications/Temporally-Aware-Objective-Quality-Matric-for-Immersive-Video.pdf) · [ITU-T P.910 §5.3.2](https://www.itu.int/rec/T-REC-P.910/en) | **Can:** catch flicker that frame-averaged metrics hide — e.g. a noise seed drifting per frame, or dropouts strobing. Directly relevant: our artifacts must be placed at a *fixed frame position*. **Can't:** say whether the temporal texture is accurate to the era. No turnkey FFmpeg filter; would be custom analysis. |
| **Subjective MOS / DMOS** | Human opinion scores under controlled viewing conditions. ACR, DCR, CCR methods and screening are defined by the ITU | [ITU-T P.910](https://www.itu.int/rec/T-REC-P.910/en) (subjective methods for multimedia; current edition 07/26) · [ITU-R BT.500-15](https://www.itu.int/rec/R-REC-BT.500/en) (television image assessment, 05/2023) | **Can:** this is the only legitimate ground truth for "reads as real tape." It is the standard every objective metric above is trained to predict. **Can't:** be faked by a number. Needs subjects, a controlled display, and real reference material. The owner visual gate in `CONSTRAINTS.md` is a one-person, informal version of this — do not dress it up as a metric. |
| **Artifact-structural checks** | Direct measurement of the physical anchors: head-switch band in the bottom 5–8 lines, chroma bandwidth, luma ceiling, dropout density, timestamp position | Anchors in `docs/research.md` (SMPTE 32M, JVC VTG82063) | **Can:** verify the recipe put each artifact where physics puts it — the closest thing we have to a VHS-specific measurement. **Can't:** prove the whole frame reads as tape; correct parts can still sum to a costume. |
| **"VHS authenticity" score** | — | No established metric found (see §5) | **Can't:** be cited, because none exists in the searched primary literature. Report this as absent, not as a gap in our tooling. |

## 2. What the tools actually expose here

Terminal-verified on this machine, 2026-11-18:

```bash
/opt/homebrew/bin/ffmpeg -version
# ffmpeg version 8.0.1, built --enable-gpl --enable-version3
# NO --enable-libvmaf
```

- `psnr` and `ssim` filters: **present**.
- `libvmaf` filter: **absent** from this Homebrew build; FFmpeg exposes it only when compiled with `--enable-libvmaf` ([FFmpeg docs §39.149](https://ffmpeg.org/ffmpeg-all.html), [Netflix FFmpeg guide](https://github.com/Netflix/vmaf/blob/master/resource/doc/ffmpeg.md)).
- `framemd5`, `framehash`, `streamhash` muxers: **present** (verified via `ffmpeg -muxers`).

CPU and licensing reality: VMAF is a C library and runs on CPU — no GPU dependency. Its license changed from Apache 2.0 to **BSD-2-Clause-Patent** in 2020, a permissive license with an express patent grant and stated GPL compatibility ([LICENSE](https://github.com/Netflix/vmaf/blob/master/LICENSE), [README](https://github.com/Netflix/vmaf)). So there is no licensing obstacle to using it; the only reason it is missing here is that this particular Homebrew build did not compile it in. Adding it is a one-time local setup, not a recurring cost. It stays optional: for this project PSNR/SSIM from the existing binary already cover the useful full-reference checks.

## 3. Deterministic pipeline testing

Four distinct checks, in increasing cost. Only the first is a binary truth.

**Golden master / reference frames.** Render a fixed public-domain or synthetic source clip once with the locked recipe; keep the output and its per-frame hashes under `references/`. Any later change to the filtergraph is compared against that master, not against an eye. This is reference-frame testing in the literal sense: the reference is our own prior output.

**Seed and parameter verification.** The determinism claim in `CONSTRAINTS.md` is "same source + same recipe + same seed = byte-identical output." Verify the seed is actually fixed in the command line (the `noise` filter's `all_seed=123457`), and that no filter introduces time-varying or unseeded state. A green hash is the proof; a code review of the command line is not.

**Byte-identical output check.** Per-stream and per-frame hashes, from the FFmpeg muxers present in §2:

```bash
# per-stream SHA-256 of decoded frames; timestamps ignored
ffmpeg -i spot_a.mov -f streamhash -hash SHA256 -
ffmpeg -i spot_b.mov -f streamhash -hash SHA256 -

# per-frame hashes, to localise which frame diverged
ffmpeg -i spot_a.mov -f framemd5 -
```

`streamhash` defaults to SHA-256 and is intended for equality checks without a full binary compare ([ffmpeg-all.html §21.76](https://ffmpeg.org/ffmpeg-all.html)). Use `sha256sum` on the final files as a second, container-level check. Byte-identical output settles reproducibility; it says nothing about quality.

**Perceptual diff thresholds.** Where a hash is too strict — a container or encoder change that should not alter visible frames — use `psnr`/`ssim` with `stats_file` to get per-frame numbers, and set a threshold against the golden master. Treat the threshold as a regression tripwire, not as an authenticity score. VMAF can be added later with the same `stats`-style logging if a libvmaf build is available, with the caveat in §1.

## 4. Recommended minimal benchmark protocol

Ordered cheapest first, matching the repo's verification rule.

1. **Render gate (every change).** Two renders of the same locked source, same command. `streamhash` SHA-256 must match, and `sha256sum` of the two output files must match. Any mismatch is a determinism failure and stops the line.
2. **Golden-master regression (every filtergraph change).** Compare the new render to the stored master with `ssim` and `psnr` via `stats_file`. Investigate any per-frame outlier; a head-switch band or dropout landing on the wrong frame will show up here before anyone watches it. Set the initial threshold from the first accepted take, not from a guessed number.
3. **Artifact-placement check (once per preset).** Confirm the anchors from `docs/research.md` directly in the rendered frames: switch band at the bottom 5–8 lines, chroma bleed at high-contrast edges, bloom at highlights only, no red halation. This is the only VHS-specific measurement in the protocol, and it is structural, not perceptual.
4. **Human authenticity gate (owner-owned, never self-graded).** The 30-second before/after proof clip on the real surface, judged against real tape captures and production tools per `CONSTRAINTS.md`. If a buyer panel is ever assembled for a period-accuracy claim, run it under P.910/BT.500 conditions — that is the only way to attach a number to "reads as 1993 tape" honestly.
5. **Optional later.** LPIPS or a temporal-stability analysis only if a specific failure appears (e.g. perceived flicker that per-frame metrics miss). Neither is in the current toolchain; adding them is a real cost, not a free extra.

Keep the numbers in the repo journal with the take that produced them. A threshold without its provenance is a vibe wearing a number.

## 5. Has anyone measured "VHS-look authenticity"?

Honest answer: **no established metric was found.** Searches of primary sources surfaced adjacent work, none of which scores authenticity:

- **TAPE — reference-based restoration of digitised analog videotapes** (WACV 2024, [repo and dataset](https://github.com/miccunifi/tape)) synthesises degradation with After Effects — tape mistracking, VHS edge waving, chroma loss along scanlines, tape noise, undersaturation — and restores it. It exists precisely because real-world videos have no ground truth. It measures restoration quality against a synthetic clean original, not authenticity against real tape.
- **Steiner & Hooland, "Identifying VHS Recording Artifacts in the Age of Online Video Platforms"** ([record](https://www.researchgate.net/publication/244476880_Identifying_VHS_recording_artifacts_in_the_age_of_online_video_platforms)) is a position paper cataloguing grain, ghosting and sync faults. No score, no validation.
- The objective-metric canon (VMAF, SSIM, LPIPS, VQM, temporal VQA) targets compression, rescaling, interpolation and transmission artifacts. None is trained on "period-correct analog emulation."

This is a genuine absence in the literature, not a hole in our tooling. Claiming otherwise would be inventing a standard. The defensible position is the one already in `docs/business.md`: sell specificity in artifact nouns, and let the owner's eye be the gate.

## 6. What the numbers cannot prove

- **No full-reference metric can judge "does this look like real 1993 tape," because there is no clean ground truth.** The source is modern footage; the target is a cultural and physical memory. VMAF, PSNR, SSIM and LPIPS all answer "how close is this to that reference?" When the reference is wrong, a better score means a worse product.
- **Determinism is not fidelity.** A byte-identical render can be byte-identically wrong. The hash proves the pipeline repeats; it does not prove the look is right.
- **A passing regression threshold is not an authenticity claim.** It only says this take resembles the last accepted take. If the accepted take was wrong, the threshold preserves the error across a whole campaign — which is exactly why the first gate is the owner's eye.
- **Single-frame and frame-averaged metrics miss temporal faults.** Flicker, judder and misplaced per-frame artifacts can pass a per-frame PSNR average ([temporal VQA review, Appl. Sci. 2026](https://www.multimedia.edu.pl/publications/Temporally-Aware-Objective-Quality-Matric-for-Immersive-Video.pdf)). Our artifacts are frame-positioned, so this matters here.
- **VMAF is not a verdict on style.** It is trained on opinion scores for compression and rescaling at a fixed viewing condition; it does not know what a head-switch band is, and adding one is, to it, damage ([Netflix models doc](https://github.com/Netflix/vmaf/blob/master/resource/doc/models_v0.md)).
- **A panel is not the same as a market.** Even a properly run P.910 test would tell us the clip reads as period tape, not that buyers will pay $300 for it. That question stays where `docs/business.md` left it.

## 7. Confidence ledger

**Known and checkable:** local FFmpeg 8.0.1 exposes `psnr`, `ssim` and the hash muxers but not `libvmaf`; VMAF is CPU-only and BSD+Patent licensed; P.910 and BT.500 are the canonical subjective methods; no VHS-authenticity metric surfaced in the searched primary literature.

**Unproven:** whether any of these numbers correlate with the owner's acceptance of the proof clip. No clip exists yet. Per `docs/research.md`, study stops at placing the layers; the gate is the eye, not a score.

Sources are linked inline. Re-check version-specific claims (FFmpeg build flags, P.910 edition) before relying on them in a buyer-facing document.
