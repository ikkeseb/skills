#!/usr/bin/env node
// judder.mjs reads the frame rate and reports times: once against stubbed ffprobe and ffmpeg
// that answer as ffprobe 9 does for a clip with side data, once on a real clip where ffmpeg exists.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../assets/judder.mjs', import.meta.url));
const stub = fileURLToPath(new URL('./fixtures/judder-stubs.cjs', import.meta.url));
const workspace = mkdtempSync(join(tmpdir(), 'motion-judder-test-'));
const run = (pre, file) => spawnSync(process.execPath, [...pre, cli, file, '--bpm', '120'], {
  cwd: workspace, encoding: 'utf8', timeout: 30000, env: { ...process.env, NODE_OPTIONS: '' },
});
let failures = 0;
const check = (name, fn) => {
  try { fn(); console.log(`PASS: motion judder ${name}`); } catch (error) { failures++; console.error(`FAIL: ${name}: ${error.message}`); }
};
try {
  check('side-data', () => {
    const r = run(['--require', stub], 'clip.mp4');
    assert.equal(r.status, 0, r.stderr);
    assert.doesNotMatch(r.stdout, /NaN/);
    assert.match(r.stdout, /120 frames at 60 fps/);
    assert.match(r.stdout, /^0\.52–0\.52 s {2}1 frame\(s\) {2}peak 20\.0 {2}jump/m);
  });
  const hasFfmpeg = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status === 0
    && spawnSync('ffprobe', ['-version'], { stdio: 'ignore' }).status === 0;
  if (!hasFfmpeg) console.log('SKIP: motion judder real clips (ffmpeg or ffprobe not on PATH)');
  else check('real-clip', () => {
    const made = spawnSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc=size=160x90:rate=30:duration=1',
      '-c:v', 'mpeg4', 'real.mp4'], { cwd: workspace, encoding: 'utf8' });
    assert.equal(made.status, 0, made.stderr);
    const r = run([], 'real.mp4');
    assert.equal(r.status, 0, r.stderr);
    assert.doesNotMatch(r.stdout, /NaN/);
    assert.match(r.stdout, /real\.mp4: \d+ frames at 30 fps/);
  });
  if (hasFfmpeg) check('first-stream', () => {
    // Stream 0 cuts black to white at 0.5 s; stream 1, larger, still and marked default, is the one ffmpeg would pick.
    const made = spawnSync('ffmpeg', ['-v', 'error',
      '-f', 'lavfi', '-i', 'color=black:s=160x90:r=30:d=0.5[a];color=white:s=160x90:r=30:d=0.5[b];[a][b]concat[out0]',
      '-f', 'lavfi', '-i', 'color=gray:s=320x180:r=30:d=1',
      '-map', '0:v', '-map', '1:v', '-c:v', 'mpeg4', '-disposition:v:0', '0', '-disposition:v:1', 'default', 'two.mp4'],
      { cwd: workspace, encoding: 'utf8' });
    assert.equal(made.status, 0, made.stderr);
    const r = run([], 'two.mp4');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /^0\.5\d–0\.5\d s {2}1 frame\(s\)/m);
  });
  if (hasFfmpeg) check('one-frame', () => {
    const made = spawnSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'color=black:s=160x90:r=30',
      '-frames:v', '1', '-c:v', 'mpeg4', 'one.mp4'], { cwd: workspace, encoding: 'utf8' });
    assert.equal(made.status, 0, made.stderr);
    const r = run([], 'one.mp4');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /fewer than two frames/);
  });
} finally {
  rmSync(workspace, { recursive: true, force: true });
}
if (failures) process.exitCode = 1;
