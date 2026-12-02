// Preloaded into judder.mjs by test-judder.mjs: stands in for ffprobe and ffmpeg.
// ffprobe answers as ffprobe 9 does for a stream with side data (a browser-captured clip
// carries an ICC profile): csv gets an empty trailing field, JSON a side_data_list.
// ffmpeg writes a YAVG log of 120 frames at 0.5 with one spike of 20 at index 30.
const { writeFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { syncBuiltinESMExports } = require('node:module');
const cp = require('node:child_process');

cp.execFileSync = (command, args, options = {}) => {
  if (command === 'ffprobe') {
    const json = args[args.indexOf('-of') + 1] === 'json';
    return Buffer.from(json
      ? JSON.stringify({ programs: [], stream_groups: [], streams: [{ r_frame_rate: '60/1', avg_frame_rate: '60/1', side_data_list: [{}] }] })
      : '60/1,\n');
  }
  if (command === 'ffmpeg') {
    const graph = args[args.indexOf('-vf') + 1];
    const log = resolve(options.cwd ?? '.', /file=(.+)$/.exec(graph)[1]);
    const lines = Array.from({ length: 120 }, (_, i) => `frame:${i + 1}\nlavfi.signalstats.YAVG=${i === 30 ? 20 : 0.5}\n`);
    writeFileSync(log, lines.join(''));
    return Buffer.alloc(0);
  }
  throw new Error(`judder stub: unexpected command ${command}`);
};
syncBuiltinESMExports();
