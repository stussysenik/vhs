# ADR-002 — free-first system design

Status: decided 2026-11-18. Supersedes ADR-001 on hosting, database and frontend only. ADR-001's folder structure, pure-pipeline rule and design tokens stand. No account was created and no credential was written by this decision.

## Context

Hard owner constraint: spend nothing until a customer pays. The previous decision (Next.js on Vercel, Neon Postgres, Fly/Railway worker) assumed a paid path. It does not fit. The new design keeps one vendor for everything that can be free, keeps the render on the machine we already own, and stops there.

```mermaid
flowchart TD
    A[Client raw footage] --> B[Static site on Cloudflare Pages]
    B --> C[Worker API: create job]
    C --> D[(D1: job ledger)]
    C --> E[(R2: source file)]
    D --> F[Local CLI on Mac: render]
    E --> F
    F -->|pure recipe| G[packages/pipeline]
    F --> H[FFmpeg 8.0.1, seed 123457]
    H --> I[(R2: finished spot)]
    F --> D
    I --> J[Download link]
```

## Decision 1 — one vendor for the free surface

| Service | Free allowance | Our use |
|---|---|---|
| Pages | 500 builds/mo, 20k files, 25 MiB per asset | Site HTML/CSS/JS. Video never goes through Pages. |
| Workers | 100k requests/day, 10 ms CPU per call | Tiny API: create job, read job, signed URLs. |
| D1 | 5M rows read/day, 100k rows written/day, 5 GB, 10 databases | One `jobs` table. |
| R2 | 10 GB-month, 1M Class A / 10M Class B ops per month, egress free | Source and output files. |
| Cloudflare Containers | **none** — requires Workers Paid, $5/mo minimum | Not used. |

Numbers checked 2026-11-18 at `developers.cloudflare.com/{pages/platform/limits,workers/platform/pricing,d1/platform/pricing,r2/pricing,containers/platform/pricing}`.

R2's free egress is the reason video goes there. Pages would reject a 25 MiB+ asset; R2 serves the same file for $0.

## Decision 2 — the render stays local until it pays for itself

`apps/worker` is a CLI on this Mac for now: claim a queued row, pull the source from R2, call `packages/pipeline`, render, hash, upload, mark done. No container, no credit, no idle server.

Move it to a container only when a paying customer needs throughput the Mac cannot give. Then the golden-master hash must match the Mac's build before any client job. A container that renders one byte differently breaks the reproducibility guarantee — that is the whole product.

## Decision 3 — Drizzle over D1, with a local file first

Drizzle is a typed query builder, not a hosted service. The same schema runs in three places:

- `drizzle-orm/better-sqlite3` → local `storage/jobs.db` today, zero accounts.
- `drizzle-orm/d1` → Cloudflare D1 at first customer.
- `drizzle-kit` with the `d1-http` driver → migrations from the CLI.

Source: Drizzle's official D1 and SQLite guides, checked via Context7. Switching drivers is a config change, not a rewrite — the schema and `packages/shared` types stay.

**Turso is not chosen.** Its free tier is larger on paper (5 GB, 500M reads/mo, 10M writes/mo), but Turso announced it was joining Supabase on 2026-10-02. A vendor mid-transition is the wrong dependency for a project this early. Revisit if D1 limits ever bite; Drizzle keeps that door open.

**Neon / Postgres is not chosen.** No relational feature here needs it. One ledger table does not justify a second vendor.

## Decision 4 — frontend drops Next.js

Next.js on Cloudflare needs an adapter build; plain static files do not. The site is HTML + CSS + a small client script, built with no framework. The API is a single Worker. Five primitives and the token values stay from ADR-001; the tokens become plain CSS custom properties with no Tailwind build step.

This is subtraction: fewer dependencies, one deploy target, one thing to break.

## Decision 5 — the job contract

One resource, one status union, one error shape. Defined in `packages/shared` before any implementation.

```
POST /api/jobs        → 202 { job }          # creates or returns an existing job
GET  /api/jobs/:id    → 200 { job }
GET  /api/jobs        → 200 { data, pagination }  # page, pageSize, totalItems
```

- Status: `queued | rendering | done | failed`. No extra states.
- Errors: `{ error: { code, message, details? } }` everywhere; no mixed shapes.
- Idempotency: client sends `Idempotency-Key` once and reuses it. Unique column claims it in one insert. Same key + same payload returns the existing job; same key + different payload returns 422. Client polls the returned id.
- Validation at the HTTP boundary only. Internal functions trust `packages/shared` types.
- Fields are additive and optional. No breaking edits to an existing field.

The client script is untrusted input; validate preset, key and file metadata before writing anything.

## What this costs

$0 today. $0 at the first customer if volume stays inside the table above. A 30-second spot is well under 10 GB-month unless we keep every output forever, so delete old artifacts — deletes are free on R2.

## Gates before spending

1. Smallest prototype still passes owner review — unchanged from `docs/prototype.md`.
2. Local and worker FFmpeg builds produce the same golden-master hash.
3. A paying customer asks for throughput the Mac cannot deliver.

Only then consider Workers Paid ($5/mo) for Cloudflare Containers.
