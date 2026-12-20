#!/usr/bin/env node
/**
 * Headless .drawio -> PNG renderer for visual verification.
 *
 * Renders one or more pages of a .drawio file to high-res PNGs using
 * Playwright Chromium + the official diagrams.net viewer
 * (viewer.diagrams.net/js/viewer-static.min.js) — same rendering engine as
 * app.diagrams.net, so sketch=1 and label placement are faithful.
 *
 * Accepts both mxfile documents (multi-page) and a raw single-page
 * mxGraphModel (wrapped into one page automatically).
 *
 * Usage:
 *   node render-drawio.mjs <file.drawio> [--out <dir>] [--pages <substr,substr,...>]
 *                          [--scale <n>] [--bg white|transparent] [--timeout <ms>]
 *
 *   --pages   comma-separated substrings matched against page names
 *             (e.g. "flow,landscape"). Default: all pages.
 *   --out     output directory (default: ./render next to the input file)
 *   --scale   device pixel ratio, i.e. resolution multiplier (default 2.5)
 *   --bg      "white" (inspection — edges/labels clearly visible) or
 *             "transparent" (deliverable exports). Default: white.
 *
 * Prerequisites: Node + Playwright (or playwright-core) with Chromium, and
 * network access to viewer.diagrams.net (one JS file; cached by Chromium).
 * Offline fallback: draw.io Desktop CLI
 *   drawio -x -f png -t -s 2.5 --page-index <N> -o out.png file.drawio
 */
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, mkdirSync, realpathSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { homedir } from 'node:os';
import { parseXml } from './validate-drawio.mjs';

const require = createRequire(import.meta.url);

// Some agent sandboxes (e.g. Cursor's shell wrapper) inject PLAYWRIGHT_BROWSERS_PATH
// pointing at an empty per-session cache. If the override holds no Chromium but the
// default cache does, ignore the override instead of failing the launch.
{
  const override = process.env.PLAYWRIGHT_BROWSERS_PATH;
  if (override && override !== '0') {
    const home = homedir();
    const dflt = process.platform === 'win32'
      ? join(process.env.LOCALAPPDATA ?? join(home, 'AppData', 'Local'), 'ms-playwright')
      : process.platform === 'darwin'
        ? join(home, 'Library', 'Caches', 'ms-playwright')
        : join(home, '.cache', 'ms-playwright');
    const hasChromium = (dir) => {
      try { return readdirSync(dir).some(n => n.startsWith('chromium')); } catch { return false; }
    };
    if (!hasChromium(override) && hasChromium(dflt)) delete process.env.PLAYWRIGHT_BROWSERS_PATH;
  }
}

// Packages installed in one global install folder, for pnpm v11+'s layout
// (`<root>/<install-id>/node_modules/<pkg>`, each a link into the store).
function installedPackages(root) {
  const pkgs = [];
  const list = (dir) => { try { return readdirSync(dir).sort(); } catch { return []; } };
  for (const install of list(root)) {
    const nm = join(root, install, 'node_modules');
    for (const name of list(nm)) {
      if (name.startsWith('.')) continue;
      if (name.startsWith('@')) for (const sub of list(join(nm, name))) pkgs.push(join(nm, name, sub));
      else pkgs.push(join(nm, name));
    }
  }
  return pkgs;
}

function loadPlaywright() {
  const names = ['playwright', 'playwright-core'];
  const attempts = names.map(n => () => require(n));
  const roots = {};
  for (const pm of ['pnpm', 'npm']) {
    try {
      roots[pm] = execSync(`${pm} root -g`, { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch { /* package manager not available */ }
  }
  // Flat global node_modules (npm, pnpm <= v10), Playwright direct or nested in @playwright/cli.
  for (const root of Object.values(roots).filter(Boolean)) {
    for (const p of [...names, ...names.map(n => `@playwright/cli/node_modules/${n}`)]) {
      attempts.push(() => require(join(root, p)));
    }
  }
  // pnpm v11+, last so it never shadows the layouts above: resolve from each installed
  // package's real (store) path, which finds Playwright both as its own install and as a
  // dependency of @playwright/cli. Full playwright first, across every package.
  if (roots.pnpm) {
    const pkgs = installedPackages(roots.pnpm);
    for (const n of names) {
      for (const pkg of pkgs) {
        attempts.push(() => createRequire(join(realpathSync(pkg), 'package.json'))(n));
      }
    }
  }
  for (const attempt of attempts) {
    try { return attempt(); } catch { /* try next */ }
  }
  console.error('ERROR: playwright not found. Install with: pnpm add -g playwright && pnpm exec playwright install chromium');
  process.exit(2);
}

// ---- args -------------------------------------------------------------------
const argv = process.argv.slice(2);
if (!argv.length || argv[0].startsWith('--')) {
  console.error('usage: node render-drawio.mjs <file.drawio> [--out dir] [--pages a,b] [--scale 2.5] [--bg white|transparent]');
  process.exit(1);
}
const file = resolve(argv[0]);
const opt = (name, dflt) => {
  const i = argv.indexOf('--' + name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : dflt;
};
const outDir = resolve(opt('out', join(dirname(file), 'render')));
const pageFilter = opt('pages', '').split(',').map(s => s.trim()).filter(Boolean);
const scale = parseFloat(opt('scale', '2.5'));
const timeout = parseInt(opt('timeout', '30000'), 10);
const bg = opt('bg', 'white') === 'transparent' ? 'transparent' : 'white';

// ---- read pages -------------------------------------------------------------
let xml = readFileSync(file, 'utf-8');
if (/<diagram[^>]*>[A-Za-z0-9+/=\s]{40,}<\/diagram>/.test(xml)) {
  console.error('ERROR: file uses compressed page content. Re-save uncompressed ' +
    '(File > Properties > Compressed off) or export via draw.io Desktop.');
  process.exit(1);
}
let root;
try {
  // Ignore non-element content for indexing only. Send the original to the viewer.
  root = parseXml(xml.replace(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>/g, ''));
} catch (error) {
  console.error('ERROR: ' + error.message);
  process.exit(1);
}
// Viewer indices count every diagram, including pages without a name.
let pageNames;
if (root.name === 'mxGraphModel') {
  const model = xml.replace(/^\s*<\?xml\s[\s\S]*?\?>/, '');
  xml = `<mxfile><diagram name="Page-1">${model}</diagram></mxfile>`;
  pageNames = ['Page-1'];
} else if (root.name === 'mxfile') {
  pageNames = root.children.filter(child => child.name === 'diagram')
    .map((page, index) => page.attrs.name || `Page-${index + 1}`);
}
if (!pageNames?.length) {
  console.error('ERROR: no <diagram> pages or <mxGraphModel> found in ' + file);
  process.exit(1);
}
// Allocate against every page before filtering so partial exports keep their names.
// Reserve original stems first: a generated suffix must not steal another page's name.
const safe = (s) => s.replace(/[^A-Za-z0-9._-]+/g, '_');
const stems = pageNames.map(safe);
const reserved = new Set(stems.map(s => s.toLowerCase()));
const used = new Set();
const pages = pageNames.map((name, idx) => {
  const stem = stems[idx];
  let outputStem = stem;
  let suffix = 2;
  while (used.has(outputStem.toLowerCase())) {
    do {
      outputStem = `${stem}-${suffix++}`;
    } while (reserved.has(outputStem.toLowerCase()));
  }
  used.add(outputStem.toLowerCase());
  return { name, idx, filename: outputStem + '.png' };
});
const wanted = pages
  .filter(p => !pageFilter.length || pageFilter.some(f => p.name.includes(f)));
if (!wanted.length) {
  console.error(`ERROR: no pages match [${pageFilter}]. Pages: ${pageNames.join(' | ')}`);
  process.exit(1);
}

// ---- render -----------------------------------------------------------------
const { chromium } = loadPlaywright();

const htmlFor = (pageIdx) => {
  const cfg = JSON.stringify({
    xml, page: pageIdx, resize: true, nav: false,
  }).replace(/&/g, '&amp;').replace(/'/g, '&#39;');
  return `<!doctype html><html><head><meta charset="utf-8">
<style>html,body{margin:0;padding:0;background:${bg};}</style></head>
<body><div class="mxgraph" data-mxgraph='${cfg}'></div>
<!-- Official diagrams.net viewer — the only external request this script
     makes; gated by SKILL.md's per-artifact consent rule. -->
<script src="https://viewer.diagrams.net/js/viewer-static.min.js"></script>
</body></html>`;
};

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({
    viewport: { width: 2600, height: 1600 },
    deviceScaleFactor: scale,
  });
  for (const p of wanted) {
    const page = await ctx.newPage();
    page.on('pageerror', e => console.error(`[pageerror ${p.name}]`, String(e).slice(0, 300)));
    page.on('requestfailed', r => console.error(`[requestfailed] ${r.url().slice(0, 120)} ${r.failure()?.errorText ?? ''}`));
    await page.setContent(htmlFor(p.idx), { waitUntil: 'networkidle', timeout });
    await page.waitForSelector('.mxgraph svg', { state: 'attached', timeout });
    await page.waitForTimeout(600); // let sketch strokes/fonts settle
    const out = join(outDir, p.filename);
    await page.locator('.mxgraph svg').first().screenshot({
      path: out, omitBackground: bg === 'transparent', timeout,
    });
    console.log(`rendered page ${p.idx} "${p.name}" -> ${out}`);
    await page.close();
  }
} finally {
  await browser.close();
}
