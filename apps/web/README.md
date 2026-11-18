# apps/web — static site + API worker

Cloudflare Pages serves the site. One Cloudflare Worker handles the job API. No Next.js, no adapter, no Vercel.

Two surfaces:

- `/` — the website. Offer, before/after proof, price, contact.
- `/app` — the flow. Upload → preset → status → download.

Rules:

- Static files only in the Pages build. A single asset is capped at 25 MiB; video never goes through it.
- The Worker creates/reads job rows in D1 via Drizzle and hands out signed R2 URLs. It does not render.
- API contract lives in `packages/shared`: one status union, one error shape, idempotency key on `POST /api/jobs`.
- Tokens live in `src/tokens.css` as plain CSS custom properties. Five primitives only.
- See `docs/decisions/ADR-002-free-system-design.md`.
