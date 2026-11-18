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

---

## 4. Edge / alpha — what we are actually betting on

Framed as a position, because "alpha" is the return that comes from a structural advantage, not from the market going up.

**The bet, one line:** Long reproducible period specificity on the client's own footage, sold as a campaign-scale finishing pass, bought at the moment AI makes flawless output free.

### 4.1 The position, unpacked

- **Long determinism as a guarantee.** Fixed seed, byte-identical reruns. No AI tool and no $6 app can honestly promise that a rerun matches. AI is probabilistic by construction.
- **Long artifacts placed by physics.** Cause → location → frame. A head-switch band sits a known number of lines before vertical sync; chroma bleed lives in high-frequency colour. The buyer argues in nouns, not adjectives.
- **Long the client's real footage as input.** We finish the brand's actual product shots. AI cannot substitute a generated scene for footage that only the client owns.
- **Long AI fatigue.** As flawless generation floods the market, measured period imperfection becomes the scarce good. We sell the scarce good.
- **Short the generic global-overlay filter.** That is the $6 app and the AI fake-glitch preset — off-the-shelf, commoditizing, our price anchor in the buyer's imagination only.

### 4.2 Why this is defensible

Three of the four long legs are structural, not aesthetic. A competitor can copy the *look* in a weekend. They cannot copy the rerun guarantee, the per-cause placement model, or the "your footage" input without rebuilding the same system.

**The moat is narrow — state it honestly.** The texture is copyable. The moat is the guarantee plus workflow lock-in across a campaign run: approve the look once, reproduce it across fifty coherent spots. Determinism is the close, not the pitch.

### 4.3 The one-pager

**Problem statement.** Buyers want period specificity, not damage; the cheap apps deliver a global overlay and the agencies cost $10k. Nobody sells a deterministic, per-spot finishing pass in between.

**Recommended direction.** Ship one VHS hero preset as a service. Lead with a before/after clip. Launch at $300 and let the first ten jobs set the number. Sell runs of spots, not single files.

**Key assumptions to validate.**

- Buyers pay for the guarantee, not just the clip. The wedding-photographer quote proves *specificity*, not determinism. Unproven.
- The proof clip passes the owner's eye. Unproven — no clip exists yet.
- The campaign-run motion is real: one buyer wants many coherent spots. Unproven.
- $200–$500 clears for a finishing pass. Unproven.

The cheapest kill-test is the same as the existing price path: build the clip, pitch it with the rerun guarantee, let the first ten buyers set the number. Ten paid jobs validate the alpha faster than five interviews about it.

**MVP scope.** One VHS preset, 30 seconds, 4:3, fixed seed, before/after proof clip, owner visual gate. No app code.

**Not doing.** MiniDV as lead. CRT as default. Blank-tape inventory. GPU in final render. A render farm. Multiple presets at launch.

**Open questions.** Does determinism sell or is it invisible to the buyer? Does the campaign-run motion exist as a real buying pattern? Price the owner review gate in, or automate it?

---

## 5. Black Friday 2026 — what to buy

Dated 2026-11-18. Black Friday is Nov 27, Cyber Monday Nov 30, Amazon's sale Nov 19–30, eBay's BF hub is live.

**Framing first.** This is a service, not a physical-products business. "Bulk" here means buy the few capital items once at a discount, plus a small set of reference hardware to ground the recipe. It does not mean consumable inventory.

### 5.1 Buy now

| Item | Dated price | Why |
|---|---|---|
| VHS-C reference camcorder | $67.99 (JVC GR-A1U); $79.99 S-VHS-C bundle; $110–150 Sony Digital8 | Ground the look; study date stamp, colour, smear. Also the "easiest device" answer. One unit. |
| Reference VCR | $40–$140 | Capture and head-switch-band study. One unit. |
| 8TB external SSD | $1,000 SanDisk Desk Drive (was $1,600, B&H); Extreme portable 8TB ~$1,349 | Footage and renders accumulate. Verify exact model, seller, warranty, interface. |
| Compute | Watch: M4 Mac mini 16/256 at $649 (Best Buy, $150 off) | Buy only if renders become a measured bottleneck. Current Mac likely covers a proof-stage service. $0 now. |

Cart now: roughly **$1,110–$1,290** — camcorder, VCR, one 8TB drive. Compute stays at $0 until throughput is a real constraint.

### 5.2 Do not buy

- **Blank tape in bulk** (MOQ 1000 at $0.89–$1.99/unit). That is inventory for a physical-product business. Capital tie-up, finite NOS, degradation, climate-controlled storage — and the output is a digital file. Reject.
- **GPU, render farm, extra Mac Studios.** Zero customers means no throughput constraint. Premature.
- **App licences or plugin subscriptions.** We own the recipe.

### 5.3 Timing note

Some deals are already live (the $649 Mac mini since Nov 4). Buy when the exact configuration hits your price; do not wait for the day. On used and NOS gear, seller rating and condition matter more than the headline price, and stock is often single-unit.
