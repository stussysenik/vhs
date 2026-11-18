import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCommand, type Preset, type BuildOptions } from './build-command.ts';

// Fixture is written by hand so the test specifies behaviour, not implementation.
const preset: Preset = {
  id: 'vhs-hero',
  label: 'VHS Hero',
  seed: 123457,
  output: { width: 640, height: 480, fps: 25, pixFmt: 'yuv420p' },
  layers: [
    { name: 'optics', cause: 'scatter in glass', filters: ['gblur=sigma=6:steps=2'] },
    { name: 'sensor', cause: 'DSNU/PRNU + temporal noise', filters: ['noise=alls=2:allf=t:all_seed=123457'] },
    { name: 'encoding', cause: '629 kHz colour-under', filters: ['chromashift=cbh=3:crh=-3'] },
    { name: 'raster', cause: 'field-based raster', filters: ['interlace=scan=tff:lowpass=complex'] },
    { name: 'tape', cause: 'head-switch band + hiss', filters: ['noise=alls=8:allf=t+u:all_seed=123457'] },
    { name: 'osd', cause: 'camera character generator', filters: [] },
  ],
};

const options: BuildOptions = {
  input: '/in/clip.ogv',
  output: '/out/clip.mp4',
  start: 10,
  duration: 2.5,
  overlay: '/assets/osd.png',
};

test('buildCommand keeps layers in handbook order', () => {
  const { filtergraph } = buildCommand(preset, options);
  const tokens = ['gblur', 'noise', 'chromashift', 'interlace', 'noise', 'overlay'];
  let cursor = 0;
  for (const token of tokens) {
    const found = filtergraph.indexOf(token, cursor);
    assert.ok(found >= cursor, `expected ${token} after cursor ${cursor}`);
    cursor = found + token.length;
  }
});

test('buildCommand pins the noise seed to 123457', () => {
  const { filtergraph } = buildCommand(preset, options);
  assert.match(filtergraph, /all_seed=123457/);
});

test('buildCommand uses no GPU or Vulkan-only filters', () => {
  const { filtergraph } = buildCommand(preset, options);
  assert.doesNotMatch(filtergraph, /vulkan/i);
});

test('buildCommand sets bitexact flags and single-thread encoding', () => {
  const { args } = buildCommand(preset, options);
  assert.deepEqual(args.slice(0, 6), [
    '-hide_banner', '-loglevel', 'error', '-fflags', '+bitexact', '-threads',
  ]);
  assert.ok(args.includes('+bitexact'));
  assert.ok(args.includes('1'));
});

test('buildCommand injects the OSD overlay as the sixth stage', () => {
  const { args, filtergraph } = buildCommand(preset, options);
  assert.equal(args.filter((a) => a === '-i').length, 2);
  assert.match(filtergraph, /\[vbase\]\[1:v\]overlay=.*\[vout\]$/);
  assert.ok(args.includes('[vout]'));
});

test('buildCommand is pure: identical inputs give identical output and fingerprint', () => {
  const a = buildCommand(preset, options);
  const b = buildCommand(preset, options);
  assert.deepEqual(a, b);
  assert.equal(a.fingerprint, b.fingerprint);
  assert.match(a.fingerprint, /^[0-9a-f]{64}$/);
});

test('buildCommand fingerprint identifies the transform, not the I/O paths', () => {
  const a = buildCommand(preset, options);
  const b = buildCommand(preset, { ...options, input: '/other/in.ogv', output: '/other/out.mp4' });
  assert.equal(a.fingerprint, b.fingerprint);
  assert.equal(a.filtergraph, b.filtergraph);
});

test('buildCommand reflects start and duration in args', () => {
  const { args } = buildCommand(preset, options);
  assert.equal(args[args.indexOf('-ss') + 1], '10');
  assert.equal(args[args.indexOf('-t') + 1], '2.5');
});

test('buildCommand omits the OSD overlay when no asset is given', () => {
  const { overlay: _omitted, ...withoutOverlay } = options;
  const { args, filtergraph } = buildCommand(preset, withoutOverlay);
  assert.equal(args.filter((a) => a === '-i').length, 1);
  assert.doesNotMatch(filtergraph, /overlay/);
  assert.match(filtergraph, /\[0:v\].*\[vout\]$/);
});
