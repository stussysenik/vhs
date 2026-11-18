# apps/worker — render worker

Container running FFmpeg 8.0.1. Deployed to Fly.io or Railway, never Vercel.

Loop:

1. Claim one `queued` row from Postgres atomically.
2. Download source from R2.
3. Call `packages/pipeline` to build the command.
4. Render to a local file, hash it, write output to R2.
5. Set the job to `done` or `failed`.

Rules:

- All video I/O lives here. `packages/pipeline` is pure.
- Pin the FFmpeg build in the Dockerfile, not just the version string.
- Run the golden-master hash against the local Mac before any client job.
- No GPU. Fixed seed. Deterministic output only.
