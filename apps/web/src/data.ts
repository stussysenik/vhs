// One home for the numbers shown on the site. Values come from the real
// pipeline and the real proof render, not from the retired mock.

export const recipe = {
  seed: 123457,
  fingerprint: 'f8ae745c87f85a10ff82a8be6784c9ae4e5a2e1aa26146fef7356e0f286979ad',
  outputSha256: 'c5584ec6e1e1594717d1db09fdc595ab7edd8c7fadd8faeeabc1c44ad4ab5820',
  bytes: 1256160,
  ffmpeg: '8.0.1',
  filtergraph:
    "rgbashift=rh=2:bh=-2,vignette=a=PI/5,noise=alls=2:allf=t+u:all_seed=123457,lutyuv=y='clip(val*1.05,16,235)',scale=320:240:flags=bilinear,scale=640:480:flags=bilinear,chromashift=cbh=3:crh=-3,gblur=sigma=2:steps=1:planes=6,interlace=scan=tff:lowpass=complex,geq=lum='if(gte(Y,H-7),clip(p(X,Y)+random(1)*100-50,0,255),p(X,Y))':cb='p(X,Y)':cr='p(X,Y)',noise=alls=8:allf=t+u:all_seed=123457",
} as const;

export interface Stage {
  readonly name: string;
  readonly cause: string;
  readonly filters: string;
}

export const stages: readonly Stage[] = [
  {
    name: 'Optics',
    cause: 'Refraction in glass and corner falloff.',
    filters: 'rgbashift · vignette',
  },
  {
    name: 'Sensor',
    cause: 'Readout noise and charge overflow at white.',
    filters: 'noise · lutyuv',
  },
  {
    name: 'Encoding',
    cause: 'Limited luma bandwidth and colour-under separation.',
    filters: 'scale · chromashift · gblur',
  },
  {
    name: 'Raster',
    cause: 'Field-based 625/50 raster.',
    filters: 'interlace=tff',
  },
  {
    name: 'Tape',
    cause: 'Head handover at the frame bottom and oxide hiss.',
    filters: 'geq · noise',
  },
  {
    name: 'OSD',
    cause: 'Camera character generator, native in the source.',
    filters: 'source stamp',
  },
];

export interface Gate {
  readonly id: string;
  readonly label: string;
  readonly state: 'pass' | 'pending' | 'locked';
}

export const gates: readonly Gate[] = [
  { id: 'G0', label: 'Golden-master hash — two runs byte-identical', state: 'pass' },
  { id: 'G1', label: 'Owner eye on the before/after still', state: 'pending' },
  { id: 'G2', label: 'Owner eye on the 30-second spot', state: 'pending' },
  { id: 'G3', label: 'Public URL, first jobs on the free surface', state: 'locked' },
  { id: 'G4', label: 'Container after hash parity and paid demand', state: 'locked' },
];

export const chapters = [
  { id: 'hero', label: 'Overview' },
  { id: 'one-click', label: 'One click' },
  { id: 'foundation', label: 'Foundation' },
  { id: 'idea', label: 'Idea' },
  { id: 'ownership', label: 'Ownership' },
  { id: 'console', label: 'Console' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'proof', label: 'Proof' },
  { id: 'system', label: 'System' },
  { id: 'plan', label: 'Plan' },
] as const;
