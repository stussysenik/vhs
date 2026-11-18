import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { buildCommand, vhsHero } from '../packages/pipeline/src/index.ts';

const FFMPEG = '/opt/homebrew/bin/ffmpeg';

const [, , input, startArg, durationArg, output] = process.argv;
if (!input || !output) {
  console.error('usage: node proof/render.ts <input> <start> <duration> <output>');
  process.exit(2);
}

const start = Number(startArg ?? 10);
const duration = Number(durationArg ?? 2.5);
if (!Number.isFinite(start) || !Number.isFinite(duration)) {
  console.error('start and duration must be numbers');
  process.exit(2);
}

const built = buildCommand(vhsHero, { input, output, start, duration });

const result = spawnSync(FFMPEG, built.args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}
if (result.status !== 0) {
  console.error(result.stderr.trim());
  process.exit(result.status ?? 1);
}

const bytes = readFileSync(output);
const sha256 = createHash('sha256').update(bytes).digest('hex');
writeFileSync(`${output}.sha256`, `${sha256}  ${output}\n`);

console.log(`fingerprint ${built.fingerprint}`);
console.log(`sha256     ${sha256}`);
console.log(`bytes      ${bytes.length}`);
console.log(`filtergraph ${built.filtergraph}`);
