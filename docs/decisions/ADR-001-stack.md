# ADR-001 — hosted stack, monorepo, and why Expo is not in v1

Status: decided 2026-11-18; hosting, database and frontend superseded by ADR-002 (free-first design). Folder structure, pure-pipeline rule and design tokens still stand. Physics and benchmark facts stay in their owning files.

## What we are building

A hosted finishing service. A web page takes a client's raw video, a worker renders a deterministic VHS recipe into a 30-second file, and the client downloads it. The website sells it; the app is the upload/preview/download flow inside the same web property. The pipeline is the recipe and the worker that runs it.

Three parts, one repo:

| Part | What it is | Where it runs |
|---|---|---|
| Website | Marketing + before/after proof | Vercel, static |
| App | Upload → preset → preview → download | Vercel, Next.js routes |
| Pipeline | Frozen FFmpeg recipe + worker | Container off Vercel |

## Decision 1 — Vercel hosts the web, not the render

Vercel Functions cannot render this. Hobby functions cap at 10s, Pro at 60s (300s with Fluid), and the request body limit is 4.5MB. A 30-second SD render through six filter stages exceeds both the time and the payload limit, and the filesystem is ephemeral.

So Vercel serves pages and tiny API routes that create a job and hand out signed upload/download URLs. The video itself lives in object storage and is rendered by a worker container.

- Web: Next.js App Router, TypeScript strict, Tailwind CSS v4.
- Storage: Cloudflare R2 — S3-compatible, no egress fee, which matters when clients download video.
- State: one Postgres table (`jobs`) on Neon. No queue service at this volume; the worker polls `queued` rows and claims them atomically.
- Worker: a small container on Fly.io or Railway with FFmpeg pinned to 8.0.1.

## Decision 2 — Expo is not the v1 shell

Expo native is not the best way today. The acquisition channel is a URL: it pastes into a bio, an email, a caption. An app store adds find-install-update friction before the buyer sees a frame, and a second frontend to maintain.

Expo becomes right when repeat buyers ask for camera-roll upload, push notification or offline preview. Then add `apps/mobile` as a thin client calling the same API. Keeping all contracts in `packages/shared` is what makes that a small later step rather than a rewrite.

This is a door left open, not a thing built now.

## Decision 3 — design system, essentials only

- Tailwind CSS v4 with CSS-first `@theme` tokens in `apps/web/src/tokens.css`.
- Monochrome surface; one accent colour for state only. The period lives in the output file, not in old-looking chrome.
- Spacing scale 4px. Rows 24px. Gutters 8px. Hairlines 1px. Radius 4px. Chrome type 12px, with 11/14 for dense and lead text.
- System font stack plus monospace for technical labels. No downloaded fonts.
- Five primitives only: Button, Field, Row, Badge, CompareFrame. No component library — shadcn/Radix adds files we do not need yet.
- Extract tokens to `packages/ui` only if a second frontend actually appears. Until then one home.

## Decision 4 — folder structure

```
vhs/
  apps/
    web/          Next.js — website + app flow, deployed to Vercel
    worker/       FFmpeg job runner, deployed as a container
  packages/
    pipeline/     deterministic recipe: builds the ffmpeg command, testable, no I/O
    shared/       types, preset definitions, API contract — framework agnostic
  docs/           handbook, research, business, prototype, benchmarks, decisions
  recipes/        frozen vhs-hero.txt — the canonical recipe artifact
  references/     images and real tape footage
```

Rules:

- `packages/pipeline` has no network or filesystem I/O. It turns a preset plus a seed into a command. The worker owns I/O. This is what makes the recipe testable and portable.
- No business logic in `apps/web`. It renders and posts intents.
- No code in `docs/`. The docs describe the code; the journal describes why.

## Risk to verify before scaling

Byte-identical output across machines needs the *same FFmpeg build*, not just the same version string — configure flags and linked libraries change filter output. Run the golden-master hash on both the local Mac and the worker container before any client job. If they differ, pin the build in the Dockerfile and re-verify. See `docs/benchmarks.md`.
