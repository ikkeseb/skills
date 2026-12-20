import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const engine = readFileSync(new URL('../assets/engine.js', import.meta.url), 'utf8');

function preview(search = '') {
  const events = {}, dataset = {};
  const ctx = {
    save() {}, restore() {}, setTransform() {}, translate() {}, fillRect() {}, putImageData() {},
    createImageData: () => ({ data: [] }),
    createPattern(tile) { assert.ok(tile instanceof Canvas, 'missing grain tile'); },
  };
  class Canvas { getContext() { return ctx; } }
  const window = {
    REEL_CONFIG: {
      BPM: 120, BARS: 2, SCORE: [], LOOK: { vignette: 0 },
      SCENES: [{ id: 'intro', from: 0, bars: 1 }, { id: 'end', from: 1, bars: 1 }],
    },
    addEventListener(name, fn) { events[name] = fn; },
  };
  runInNewContext(engine, {
    window, URLSearchParams, performance, location: { search },
    document: { body: { dataset }, getElementById: () => null },
    OffscreenCanvas: Canvas, AudioContext: class { currentTime = 0; },
    requestAnimationFrame(fn) { events.frame = fn; },
  });
  const reel = window.REEL;
  reel.scene('intro', () => {});
  return { reel, events, dataset, boot: () => reel.boot(new Canvas()) };
}

test('click schedules another frame during the audio lead-in', async () => {
  const { reel, events, boot } = preview();
  reel.scene('end', () => {});
  await boot();
  events.click();
  assert.equal(typeof events.frame, 'function');
});

test('a misregistered later scene blocks readiness even at frame zero', async () => {
  const { reel, dataset, boot } = preview('?t=0');
  reel.scene('end-alt', () => {});
  await assert.rejects(boot(), /scene.*end/);
  assert.equal(dataset.ready, undefined);
});
