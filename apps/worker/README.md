# apps/worker — render CLI

A CLI on the Mac today, not a hosted container. Cloudflare Containers has no free tier.

Loop:

1. Claim one `queued` row from the job ledger (local SQLite now, D1 later).
2. Download the source from R2.
3. Call `packages/pipeline` to build the command.
4. Render with FFmpeg 8.0.1, hash the output, upload to R2.
5. Set the job to `done` or `failed`.

Rules:

- All video I/O lives here. `packages/pipeline` is pure.
- Fixed seed 123457. CPU only. No GPU.
- Move to a container only after a paying customer needs more throughput than this Mac.
- Before any client job, the container build must match the Mac's golden-master hash byte for byte.
