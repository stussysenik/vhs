# LEARNING.md — learning log

Append-only. One dated line per learning. A changed mind is a new line marking the old one superseded. Knowledge, not decisions (those go in `JOURNAL.md`) and not agent corrections.

2026-11-18 — VHS artifacts are fixed and spatially structured, which makes them deterministic parameters; MiniDV's ECC removes tape artifacts, so its look reduces to color science.
2026-11-18 — Real tape cannot repeat an artifact — dropouts and noise are stochastic magnetic events; determinism is a genuine product advantage, not a shortcut.
2026-11-18 — The remembered "VHS look" is mostly CRT display artifacts (scanlines, phosphor glow, curvature), not tape artifacts; emulate tape first.
2026-11-18 — Halation is a film-emulsion effect with no CCD equivalent; the period-accurate optics artifact is source-coloured lens bloom.
2026-11-18 — Global noise is the generic filter look; real artifacts are signal-dependent and spatially structured, so each layer must be placed where physics puts it.
2026-11-18 — No public evidence prices a dedicated $200–$500 per-30s finishing pass; tool prices and delivered-spot prices are not substitutes.
2026-11-18 — VHS splits luminance (FM, 3.4 MHz sync tip) from chrominance (629.371 kHz colour-under); the two take different physical paths and must be filtered in separate layers.
2026-11-18 — Head-switch noise is deterministic: it lands ~5–8 lines before vertical sync, so a fixed seeded band is more accurate than random noise.
2026-11-18 — FFmpeg `noise` defaults to `all_seed=123457`; pinning that seed across jobs and machines makes output byte-identical — determinism is one number.
2026-11-18 — Generational loss is cumulative: repeated light seeded passes model dubbing consistency better than one heavy filter.
2026-11-18 — AI vintage guides independently conclude that believable analog needs interacting layers, not a single overlay — the competition's own documentation confirms the product thesis.
2026-11-18 — The strongest willing-to-pay signal is a wedding photographer's note: couples pay extra for camcorder footage because "they want something to feel real," not because they want grain.
2026-11-18 — Analog demand is measured, not anecdotal: ~2/3 of 13–39 use analog tech (YPulse), VHS player sales +47% on Tradera, Fortune calls it a $5B opportunity.

2026-11-18 — Determinism's commercial value is workflow lock-in across a campaign run, not the single rerun: a competitor can copy the look but not the byte-identical guarantee.

2026-11-18 — A finishing service buys capacity and credibility, not inventory; bulk blank tape is a physical-product cost and the output here is a digital file.

2026-11-18 — On used and NOS gear, seller rating and condition beat the headline price, and stock is often single-unit.

2026-11-18 — An app store is an acquisition problem; a URL is not — for a file-in/file-out service, web distributes further than native.

2026-11-18 — A deterministic loop makes "many takes" cheap: each rerun is comparable, so iteration is the workflow rather than a failure.

2026-11-18 — A capable DIY artist is the substitute, not the competitor; the sale happens when their time costs more than the price.

2026-11-18 — A pipeline models ordered physical stages; a filter stack only applies effects — the word decides what can be tested independently.

2026-11-18 — Perceptual authenticity needs a human gate: no full-reference metric proves "looks like real tape" without clean ground truth.

2026-11-18 — Vercel functions cap at 10s (Hobby) / 60s (Pro, 300s Fluid) with a 4.5MB request body and ephemeral filesystem, so a 30-second FFmpeg render belongs in a worker container off Vercel.

2026-11-18 — R2 has no egress fee, which matters when the deliverable itself is a video file clients download.

2026-11-18 — A pure recipe package with no I/O is what makes an FFmpeg command testable and portable; the worker owns all video I/O.

2026-11-18 — Byte-identical output across machines needs the same FFmpeg build, not just the same version string — configure flags and linked libraries change filter output.

2026-11-18 — Cloudflare's free surface covers static Pages, a small Worker API, D1 and R2, but Containers requires Workers Paid at $5/mo — so FFmpeg rendering stays local until a customer pays.

2026-11-18 — R2 charges no egress fee while Pages caps a single asset at 25 MiB, which is the concrete reason video files live in object storage and never in the site build.

2026-11-18 — Drizzle is a typed query builder, not a host: the same schema runs on local `better-sqlite3`, Cloudflare D1 and Turso by swapping the driver.

2026-11-18 — Turso was acquired by Supabase on 2026-10-02; a larger free tier does not offset a vendor mid-transition for an early project.
