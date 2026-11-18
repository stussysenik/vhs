# packages/shared — contracts

Framework-agnostic TypeScript. No React, no Next, no Expo import.

Holds:

- Job status union: `queued | rendering | done | failed`
- Preset definitions and their parameter shapes
- API request/response types between `apps/web` and `apps/worker`

Kept free of framework code so a later Expo client can be a thin shell over the same contract. See `docs/decisions/ADR-001-stack.md`.
