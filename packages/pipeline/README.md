# packages/pipeline — deterministic recipe

Pure TypeScript. Turns a preset plus a seed into an FFmpeg command. No filesystem, no network, no side effects.

Layer order is fixed: optics → sensor → encoding → raster → tape → OSD.

Each layer has one physical cause, one frame position, and one parameter that can be A/B tested alone. Source of truth for the causes is `docs/handbook.txt` §7.

This package is what the smallest prototype uses locally, before there is any app or worker. That is why it is separate from I/O.
