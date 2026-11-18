# apps/web — website + app flow

Next.js App Router, TypeScript strict, Tailwind CSS v4. Deployed to Vercel.

Two surfaces in one app:

- `/` — the website. Offer, before/after proof, price, contact.
- `/app` — the flow. Upload → preset → preview → download.

Rules:

- No video rendering here. Vercel cannot run FFmpeg for this workload.
- API routes only create jobs in Postgres and hand out signed R2 URLs.
- Tokens live in `src/tokens.css`. Five primitives only. See `docs/decisions/ADR-001-stack.md`.
