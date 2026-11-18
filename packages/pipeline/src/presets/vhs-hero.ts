import type { Preset } from '../build-command.ts';

/**
 * VHS Hero — the one preset in the smallest prototype.
 *
 * Physics source: docs/handbook.txt §7.2 (layer-to-filter table).
 * Every filter below is CPU-only and pinned to seed 123457 where it has a seed.
 * Bloom is deferred: it needs a split/blend branch, not a linear chain.
 * OSD is deferred: the golden-master source carries its native camcorder stamp.
 */
export const vhsHero: Preset = {
  id: 'vhs-hero',
  label: 'VHS Hero',
  seed: 123457,
  output: { width: 640, height: 480, fps: 25, pixFmt: 'yuv420p' },
  layers: [
    {
      name: 'optics',
      cause: 'wavelength-dependent refraction in the lens; corner falloff',
      filters: [
        'rgbashift=rh=2:bh=-2',
        'vignette=a=PI/5',
      ],
    },
    {
      name: 'sensor',
      cause: 'DSNU/PRNU and temporal readout noise; charge overflow at white',
      filters: [
        "noise=alls=2:allf=t+u:all_seed=123457",
        "lutyuv=y='clip(val*1.05,16,235)'",
      ],
    },
    {
      name: 'encoding',
      cause: 'limited luma bandwidth and 629 kHz colour-under separation',
      filters: [
        'scale=320:240:flags=bilinear',
        'scale=640:480:flags=bilinear',
        'chromashift=cbh=3:crh=-3',
        'gblur=sigma=2:steps=1:planes=6',
      ],
    },
    {
      name: 'raster',
      cause: 'field-based 625/50 raster',
      filters: [
        'interlace=scan=tff:lowpass=complex',
      ],
    },
    {
      name: 'tape',
      cause: 'two-head handover at the bottom of the frame; oxide hiss',
      filters: [
        "geq=lum='if(gte(Y,H-7),clip(p(X,Y)+random(1)*100-50,0,255),p(X,Y))':cb='p(X,Y)':cr='p(X,Y)'",
        'noise=alls=8:allf=t+u:all_seed=123457',
      ],
    },
    {
      name: 'osd',
      cause: 'camera character generator — native stamp present in source',
      filters: [],
    },
  ],
};
