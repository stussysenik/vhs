# docs/business.md — stack, business plan, current landscape

Status: derived from `docs/research.md` and dated source searches on 2026-11-18. This is a picture of the world as it stands, not a proposal. Physics facts are not repeated here; read `docs/research.md` for those.

## Context

The offer is a 30-second era-accurate VHS/camcorder spot from client-supplied raw footage, finished on CPU with a deterministic FFmpeg recipe. The question this document answers: what is the market this drops into, what does the stack actually look like, and how does a service sell at $200–$500 when consumer apps cost $6.

```mermaid
flowchart LR
    A[Client raw footage] --> B[CPU FFmpeg recipe]
    B --> C[30s tape-accurate spot]
    C --> D[Owner visual gate]
    D -->|pass| E[Service offer]
    E --> F[Expo shell: upload, preset, preview, download]
    G[Cheap consumer apps] -.occupy.-> H[$6 to $50 tier]
    I[Agencies] -.occupy.-> J[$10k+ tier]
    H -.gap.-> E
    J -.gap.-> E
```

## 1. Current landscape

### 1.1 The demand is measured, not vibes

- Fortune (2026-07-14): 35% of the 42 million active film camera users worldwide were 18–30 in 2025. Online searches for analog photography rose 41% the year before. Vinyl crossed $1 billion in US sales in 2025. Fortune calls the broader analog movement "at least a $5 billion opportunity."
- YPulse survey of ~1,500 people aged 13–39 in the US and Canada (reported 2026-09-30): as many as two-thirds use at least one form of analog tech — old digicams, instant film, film cameras, vinyl, flip phones. Driver named: digital burnout.
- Tradera, via SVT (2026-03-17): VHS film sales up 33% year over year; VHS player sales up 47%. DVD up 20%, Blu-ray up 27%.
- Best Buy Canada / Angus Reid (2026-11-12): 40% of Canadians likely to buy a holiday gift out of nostalgia — 53% of Millennials, 49% of Gen Z. 37% cancelled at least one streaming service in the past six months.
- Cognitive Market Research (2026-09-11): global film camera market $439.5M in 2025, projected $635.6M by 2033, 4.7% CAGR. Modest in dollars; the direction after two decades of decline is the signal.
- Screen-free retro camcorders crossed over: Camp Snap, built for summer camps, saw adults become nearly half the audience, doubled sales in a year, and landed in celebrities' hands (NPR, 2026-07-18). Canon told NPR PowerShot sales jumped nearly sevenfold from 2022 to 2025.

Read: the buyer exists, is young or Millennial, arrives through a rejection of frictionless digital, and already pays for physical media and retro hardware. The appetite for the *look* is the same appetite by another route.

### 1.2 The cheap end is crowded and complaints persist

| Product | Price | Rating signal |
|---|---|---|
| Rarevision VHS | $5.99 one-time | 4.7/5, 6.7K App Store ratings; 4.8/5, 12.1K Google Play reviews; 100K+ downloads |
| Dazz Cam | Free + IAP | 4.8/5, 118K ratings; #31 Photo & Video |
| E240 VHS | Free/Pro $14.99; $4.99 weekly/monthly; $29.99 lifetime/yearly | 4.6/5, 755 ratings |

Consumer apps win on price and volume. The recurring complaint in app reviews and in the AI-vintage guides is coherence: a single noise overlay reads as a filter because real analog footage is a *system* of interacting layers. That complaint is the opening.

### 1.3 The expensive end is a different business

- After-effects and plugin presets sell for $25–$89. They sell a tool the buyer must operate.
- Agencies and production houses quote delivered spots from $10,000. They sell labor plus taste, with a slow procurement cycle.
- Purple Spider and similar shops sell VHS capture as an add-on inside a larger analog package, not as a standalone deliverable.

Nobody in the searched set sells a dedicated, deterministic, per-spot finishing pass at $200–$500. That is the gap: above the $6 app, below the $10k agency, with a file as the output rather than a tool or a retainer.

### 1.4 AI moved the trend in our favor

- Futures (2026-11-18): as 8K generative output becomes commonplace, young creators deliberately layer fake noise, dust and 1990s VHS degradation back onto it. The article names the "backlash against artificial everything" from Lux Research's 2026 consumer trends report and WGSN's "Quietude" macro movement. Its named risk: if every brand overuses AI fake glitch, those flaws become the same off-the-shelf commodity flawless graphics already are.
- Every AI-vintage workflow guide found (Domer, PicassoIA, Hailuo, ReelMind, SoPrompts) reaches the same conclusion from a different direction: believable analog needs color science, texture, motion *and* light interacting as a system — "vintage effects are not decoration"; "VHS is not one effect"; "real analog footage is a system, not a single overlay."
- That is the product thesis, confirmed by the competition's own documentation. AI generates a plausible approximation from a prompt. This service applies the measured physics to the client's real footage, with a fixed recipe and a fixed seed. Real footage in, real artifact logic out — not a generated scene wearing a costume.
- The differentiator is therefore not "we have a filter." It is determinism plus physical placement plus source footage. AI tools cannot honestly claim either of the first two; agencies cannot claim the first at this price.

### 1.5 The sharpest willing-to-pay signal

NPR (2026-07-18) quotes a wedding photographer: couples pay extra for ceremonies filmed on an old camcorder. "They want it to feel like it's a home video. I don't think they want something that's grainy. I think they want something to feel real."

That sentence separates the product from every $6 app. The buyer does not want damage. They want *specificity* — the period cue without the cartoon. Grain everywhere is the failure mode; a head-switch band at the bottom edge and chroma bleed in foliage are the product.

## 2. Stack

### 2.1 Render path — CPU, deterministic, no GPU

Verified toolchain: `/opt/homebrew/bin/ffmpeg`, version 8.0.1.

| Layer in `docs/research.md` | CPU mechanism | Physical anchor |
|---|---|---|
| Optics | `gblur` + `blend=screen` | Source-coloured lens bloom; no red halation (film-only) |
| Sensor | `noise` with fixed seed; `eq` | Luminance noise, washed highlights |
| Encoding | `rgbashift` / `chromashift`; `colorchannelmixer` | Chroma bleed from 629.371 kHz colour-under; ~240 TVL luma ceiling |
| Raster | `interlace`, `tinterlace`, `geq` | 480i/576i, head-switch band at a known frame position |
| Tape | `noise` localized by band; dropouts as horizontal streaks | Dropouts are magnetic events, placed by physics, not global snow |
| OSD | `drawtext` | Date stamp, period font, corner position |
| Auto systems | scripted parameter curves | AE hunt, AWB drift, AF pump — camera behavior, not damage |

Rules carried from `CONSTRAINTS.md` and `AGENTS.md`: one artifact, one physical cause, one frame position; fixed parameters and a fixed `noise` seed for byte-identical output; `chromaber_vulkan` is Vulkan-only and excluded — CPU `rgbashift`/`chromashift` replace it. The GPU appears only as an optional real-time preview inside the later app shell, never in the final render.

### 2.2 Delivery shell — later

Expo, after the proof passes owner review. Flow: upload → preset → preview → download. Scaffold with `npx --yes @expo/agent-cli@latest new <directory>`. The app wraps the file service; it does not define it. Gate stays: no app code before the 30-second before/after clip passes.

### 2.3 Why this stack

A fixed command line is a recipe, not a product mystery. It runs on any CPU Mac with no GPU bill, reproduces byte-for-byte, and each parameter maps to a named physical cause — which makes the look arguable with a buyer in nouns ("head-switch band," "date stamp") instead of adjectives ("more vintage").

## 3. Business plan

### 3.1 Offer

One preset per spot, 30 seconds, 4:3. Input: raw footage. Output: a finished file. Buyer question before any CRT work: "tape, or the TV it was watched on?" VHS hero preset first; Hi8/VHS-C second; MiniDV/DV third and never the lead.

### 3.2 Price — still open

Two paths recorded in `JOURNAL.md`, neither resolved: five owner-creative interviews, or launch at $300 and let the first ten jobs set the number. No public evidence prices a dedicated $200–$500 finishing pass; tool prices and delivered-spot prices are not substitutes. Recommendation stays with the launch-at-$300 path, because ten paid jobs set the number faster than five conversations about it.

### 3.3 Unit economics shape

- Cost per spot: CPU time on owned hardware. No GPU, no per-render cloud bill, no licence fee for the recipe. Marginal cost is storage and the owner's review time.
- Price floor is set by the $6 app only in the buyer's imagination, not in cost. The priced thing is judgment and deterministic specificity, not compute.
- ACV is per-spot, but the high-value motion is a run of spots — a brand's campaign, a label's catalog, a wedding videographer's season. That is where a slower sales cycle pays back: one relationship, many 30-second deliveries.

### 3.4 Sales motion

High ACV, slow cycle, few buyers. Sell to people who already pay for analog specificity: wedding and event videographers, music labels and managers, brand creative leads, agencies buying a finishing pass under a larger production. Lead with the before/after clip, not a feature list. The clip is the entire pitch — it settles the "is it real or is it a filter" question in ten seconds.

### 3.5 Differentiation, stated in one breath

Real footage in. Measured physics placed by cause, not a global overlay. Fixed seed, byte-identical reruns. Artifacts named in the buyer's language. Priced between a $6 app and a $10k agency, with the app's instant turnaround and the agency's specificity.

### 3.6 Risks

- **Commoditization of the look.** If AI fake-glitch becomes the off-the-shelf default (Futures' named risk), "VHS look" alone stops differentiating. Mitigation is the source footage and the determinism claim, not the texture.
- **Price anchor.** Cheap apps train buyers to expect $6. Mitigation: never sell the filter; sell the finished spot and the rerun guarantee.
- **Owner review bottleneck.** Every spot needs a visual pass. That is a human gate; price it in rather than automate it away.
- **No proof yet.** Until the 30-second clip exists and passes owner review, all of the above is hypothesis. That is the next gate.

Sources are linked inline in `docs/research.md` for physics and in this document for landscape. Landscape citations are dated; re-check before using a number in a buyer-facing document.
