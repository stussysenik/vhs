import { createHash } from 'node:crypto';

export type LayerName = 'optics' | 'sensor' | 'encoding' | 'raster' | 'tape' | 'osd';

export interface Layer {
  name: LayerName;
  cause: string;
  filters: readonly string[];
}

export interface Preset {
  id: string;
  label: string;
  seed: number;
  output: { width: number; height: number; fps: number; pixFmt: string };
  layers: readonly Layer[];
}

export interface BuildOptions {
  input: string;
  output: string;
  start: number;
  duration: number;
  overlay?: string;
}

export interface BuiltCommand {
  args: string[];
  filtergraph: string;
  fingerprint: string;
}

const OSD_INSET = 'overlay=x=W-w-12:y=12';

/**
 * Preset + seed -> one ffmpeg invocation. No filesystem, no clock, no network.
 * Layer order comes from the preset and is never reordered here.
 */
export function buildCommand(preset: Preset, options: BuildOptions): BuiltCommand {
  const filters: string[] = [];

  for (const layer of preset.layers) {
    if (layer.name === 'osd') {
      if (options.overlay) {
        // OSD is the last stage: the baked timestamp asset rides in as input 1.
        filters.push(`__OSD__`);
      }
      continue;
    }
    filters.push(...layer.filters);
  }

  const chain = filters.filter((f) => f !== '__OSD__').join(',');
  const hasOverlay = filters.includes('__OSD__');

  const filtergraph = hasOverlay
    ? `[0:v]${chain}[vbase];[vbase][1:v]${OSD_INSET}[vout]`
    : `[0:v]${chain}[vout]`;

  const args = [
    '-hide_banner', '-loglevel', 'error',
    '-fflags', '+bitexact', '-threads', '1',
    '-ss', String(options.start), '-i', options.input,
  ];
  if (hasOverlay) args.push('-i', options.overlay!);
  args.push(
    '-t', String(options.duration),
    '-filter_complex', filtergraph,
    '-map', '[vout]',
    '-an',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
    '-pix_fmt', preset.output.pixFmt, '-r', String(preset.output.fps),
    '-fps_mode', 'cfr',
    '-flags', '+bitexact', '-map_metadata', '-1',
    '-metadata', 'creation_time=0',
    '-y', options.output,
  );

  // Identity of the transform only: seed, filtergraph and time window.
  // I/O paths are excluded so the same recipe has one stable fingerprint.
  const fingerprint = createHash('sha256')
    .update(
      [
        preset.seed,
        filtergraph,
        options.start,
        options.duration,
      ].join('\u0000'),
    )
    .digest('hex');

  return { args, filtergraph, fingerprint };
}
