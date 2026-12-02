# Filming an app's real UI in Remotion

Read this when the piece should show a React app's interface as it really is, or when its
picture is stored output of the subject's own engine. Both are Remotion routes: the step changes
below and § Render serve both; § Set up the film project, § Drive the UI and § Frame purity are
the real-UI route's. The workflow in `SKILL.md` changes in these places and holds as written
everywhere else:

- Step 2: the motion rules hold with the film's own helpers in place of the canvas engine's
  (`k.env` is an envelope on the score's beats; `SEAMS` are hand-overs the composition draws).
- Step 3 is this file, through § Camera.
- Step 4: a proof segment is `remotion render` with `--frames=<a>-<b>` on the film's own
  timeline. A scene author owns one scene file of the composition and checks its stills with
  `remotion still` (§ Render). A music author writes a script that synthesizes the score to a
  WAV from the same event list, then measures that WAV's peak and per-bar RMS as step 4 says.
- Step 5's draft is the wrapper script at half scale (§ Render).
- Step 6 runs `node <skill-root>/assets/judder.mjs draft.mp4 --bpm <tempo>`; its fixes use the
  film's own means (`--blur` is the canvas engine's flag, not Remotion's), and live playback
  is Remotion Studio.
- Step 7 renders through the wrapper script, then makes the share copy as written.

## Choose the engine

| | Canvas engine (`assets/`) | Remotion with stored data | Remotion with the real React UI |
|---|---|---|---|
| What is in the picture | everything drawn for the piece | the subject's own engine output, saved once | the app's own components, CSS and fonts |
| Same frame every render | when every scene is a pure function of `t` | when the composition is a pure function of the frame and the stored data | only after § Frame purity |
| Camera targets | computed | computed | measured from the DOM |
| Fits | stings, logo marks, abstract ideas, a look made for the piece | a simulation, a dataset, a generative system | a product with a React UI |

Never redraw an app's UI as a lookalike on canvas: film the real one, or show no UI. For an
interface not built in React the route is untried: say so and pick with the user. Remotion's
licence is its own, not an open-source one: read its terms before using it for an employer or a
client.

With stored data, export from the subject's own code once (its real simulation, at a recorded
source revision), store the result with its parameters and hashes, and let the composition
interpolate and light it.

## Set up the film project

- A separate project in scratch space, never inside the app's repository. Snapshot the app's
  source at a pinned commit into `vendor/` (`git archive`), leaving its checkout untouched, and
  record the pin so a rebuild films the same app.
- TypeScript with the app's own strictness flags, and the app's font packages at the same
  versions. Static files the app requests by absolute URL (images, wallpapers) go where the
  bundle serves them from its root.
- Close the bundler gap: Remotion bundles with webpack. For a Vite app, a `DefinePlugin` covers
  `import.meta.env.*` and Vite globals, and `?raw` imports become `asset/source`.
- Import stylesheets in the order the app's entry file does; a different cascade is a different
  look.
- When an app instance sits in a box smaller than the frame (several desktops, a window on a
  set), rewrite `vw`, `vh`, `dvh` and `vmax` in the app's CSS to a per-box custom property with a
  webpack pre-loader. css-loader requests `@import`ed sheets past pre-loaders, so the loader
  inlines relative `@import`s itself; check that the app's CSS in the bundle has no viewport unit
  left. Give the box `contain: layout paint` (it becomes the containing block for what the app
  fixes) and `overflow: clip`.

Done when a still of a test composition shows the app's screen as the app draws it, checked
against a screenshot of the running app.

## Drive the UI

Render the app's components with the props its own top level gives them. Script the timeline as
a pure function from the frame to the app's state, and turn that state into props with the
app's own view functions (selectors, view models) wherever they exist. Hand-written fixtures are
the fallback: both state bugs the field trial's review found (a group named after the
conversation, guests showing the host's call time) came from fixtures written by hand. Where
fixtures stay, a reader checks each against the app's view code before the scenes fan out.

Handlers are no-ops; nothing in a film presses anything. A live stream (camera, shared screen)
has no source: paint a still or rendered picture onto a canvas laid over the empty `<video>`
after layout, at the element's true on-screen pixel ratio so it stays sharp under zoom.

## Frame purity

The trial needed each of these; a held-back timer and a late image decode were each caught
making a rendered frame differ from a still of the same frame.

1. **Clock.** Replace `Date.now()` and the no-argument `new Date()` with film time. Hold the
   app's timeouts and intervals (accept them, never run them; the trial held those between
   1 ms and 30 s), so each frame shows the state the app mounts in: an idle timer otherwise
   fires in slow frames and not in fast ones.
2. **State.** Remount the app per frame (`key={frame}`), so nothing carries between frames.
3. **Motion.** Turn the app's own transitions and animations off in a film stylesheet, hide
   carets and disable pointer events; all motion comes from the film.
4. **Layout.** An app that lays out from a measurement (`ResizeObserver`) settles a render
   late: hold each frame a few animation frames with `delayRender`/`continueRender`, reset the
   scroll of every box above the film, then paint and release.
5. **Resources.** Decode, then paint, then release: a painter waits for its image to decode,
   and the frame is released only after the paint. Releasing before the decode gave a black
   tile in the trial.

Done when a range rendered as an image sequence in parallel matches fresh single stills of the
same frames (`magick compare -metric RMSE`). In the trial the largest channel difference was
2/255, raster noise; a whole element differing is a leak.

## Camera

- One 2D transform on the world, without `will-change`, so Chromium rasterizes the DOM at its
  final scale every frame and text stays crisp under zoom (checked at 1.2× to 3.1× in the
  trial).
- Measure targets from the DOM in a measuring composition (`getBoundingClientRect`, read back
  through the renderer's `onBrowserLog`), and record them; never guess a box.
- Layers that follow the world on screen (connecting lines, labels on an element) project
  through the same camera function.
- The trial's viewer marked flickering edges around a box on a macro shot, and elements moving
  a few pixels each frame on a slow drift. The cause is unmeasured; the likeliest is that
  re-rasterizing at a new fractional scale every frame moves text and thin borders between
  pixel rows. Look at consecutive frames of every slow move at full
  resolution before delivery, and measure a fix (rendering at twice the size and scaling down,
  or snapping scale and position) before relying on it.

## Render

- Bundle once: `remotion bundle src/index.ts --out-dir out/bundle`, then copy the app's static
  files that it requests from the site root into `out/bundle/` after each bundle; a
  bundle folder per parallel stage keeps them apart. Then
  `remotion still out/bundle <composition> out/stills/<n>.png --frame=<n>` for a still, and
  `remotion render out/bundle <composition> out/video.mp4` with `--frames=<a>-<b>` for a range
  and `--scale=0.5` for a half-size draft.
- One wrapper script, `render.sh <out.mp4> [render flags]`, bundles, renders to a temporary
  video and muxes: the score is synthesized beforehand to a WAV at −14 LUFS, and ffmpeg copies
  the video stream and adds the audio, trimmed to the rendered `--frames` range.
- The trial rendered on the CPU through Chromium's software GL
  (`Config.setChromiumOpenGlRenderer('swangle')`), JPEG frames at quality 95, with up to four app
  instances mounted, on a desktop busy with other work. Full HD: two 400-frame segments took
  426 s and 467 s at concurrency 4, about 1.1 s per frame; 8 tabs were no faster on a 60-frame
  segment. The whole 1600-frame film at `--scale=0.5`: 801 s and 684 s in two runs at
  concurrency 3. A full-HD film of that length comes to about 30 min by the segment rate, not
  measured whole. No comparable times exist for the canvas engine or the stored-data route.
  Draft at half scale; render full resolution once the user approves the draft.

## The field trial, and where it fell short

The worked trial is a 26.7 s, 60 fps film of a peer-to-peer chat and calling app: four desktops
running the real app, a message sent between two of them, a group call building on one, a push
into the call's window at the peak and an end card. No UI element was redrawn. The draft was
judged a fair internal demo that needs more work to serve as a promo: treat it as the proof of
the route, not the bar. Where it fell short:

- shimmer on slow moves (§ Camera), the first thing its viewer marked;
- its flattest four seconds barely move: in that full-desktop framing a slow push past about
  1.2× cropped text at the frame's edge, so the shot only drifts. Compose such shots around a
  window sized for the move;
- state bugs from hand-written fixtures (§ Drive the UI);
- reviewed only at half resolution, and its shared screen was one still image.

Most of its time went to making the app show the right state, not to Remotion itself.
