# Filming an app's real UI in Remotion

Read this when the piece should show a React app's interface as it really is, or when its
picture is stored data from the subject's own engine. It replaces step 3 of `SKILL.md` and the
render commands in steps 4 and 7; the other steps hold as written, with the film's own
equivalent wherever they name a canvas helper or flag (`k.env`, `SEAMS`, `--blur`, live
playback in `index.html`, which is Remotion Studio here). `judder.mjs` reads any mp4.

## Choose the engine

| | Canvas engine (`assets/`) | Remotion with stored data | Remotion with the real React UI |
|---|---|---|---|
| What is in the picture | everything drawn for the piece | the subject's own engine output, saved once | the app's own components, CSS and fonts |
| Same frame every render | from the start | from the start: the data is stored | only after the work under § Frame purity |
| Camera targets | computed | computed | measured from the DOM |
| Fits | stings, logo marks, abstract ideas, a look made for the piece | a simulation, a dataset, a generative system | a product with a React UI |

Never redraw an app's UI as a lookalike on canvas: film the real one, or show no UI. For an
interface not built in React the route is untried: say so and pick with the user. Remotion is
source-available; check its licence terms before using it for an employer or a client.

With stored data, export from the subject's own code once (its real simulation, at a recorded
source revision), store the result with its parameters and hashes, and let the composition
interpolate and light it. The rest of this file is the real-UI route.

## Set up the film project

- A separate project in scratch space, never inside the app's repository. Snapshot the app's
  source at a pinned commit into `vendor/` (`git archive`), leaving its checkout untouched, and
  record the pin so a rebuild films the same app.
- TypeScript with the app's own strictness flags, and the app's font packages at the same
  versions.
- Close the bundler gap: Remotion bundles with webpack. For a Vite app, a `DefinePlugin` covers
  `import.meta.env.*` and Vite globals, and `?raw` imports become `asset/source`.
- Import stylesheets in the order the app's entry file does; a different cascade is a different
  look.
- When an app instance sits in a box smaller than the frame (several desktops, a window on a
  set), rewrite `vw`, `vh`, `dvh` and `vmax` in the app's CSS to a per-box custom property with a
  webpack pre-loader. css-loader requests `@import`ed sheets past pre-loaders, so the loader
  inlines relative `@import`s itself; check the bundle has no viewport unit left. Give the box
  `contain: layout paint` (it becomes the containing block for what the app fixes) and
  `overflow: clip`.

Done when a still of a test composition shows the app's screen as the app draws it, checked
against a screenshot of the running app.

## Drive the UI

Render the app's components with the props its own top level gives them. Script the timeline as
a pure function from the frame to the app's state, and turn that state into props with the
app's own view functions (selectors, view models) wherever they exist. Hand-written fixtures are
the fallback: in the field trial below, every state bug (a group named after the conversation,
guests showing the host's call time) came from fixtures written by hand. Where fixtures stay,
a reader checks each against the app's view code before the scenes fan out.

Handlers are no-ops; nothing in a film presses anything. A live stream (camera, shared screen)
has no source: paint a still or rendered picture onto a canvas laid over the empty `<video>`
after layout, at the element's true on-screen pixel ratio so it stays sharp under zoom, and hold
the frame until that picture is decoded.

## Frame purity

Each of these made two renders of the same frame differ in the trial:

1. **Clock.** Replace `Date.now()` and the no-argument `new Date()` with film time. Hold every
   timeout and interval (accept it, never run it), so each frame shows the state the app mounts
   in; an idle timer otherwise fires in slow frames and not in fast ones.
2. **State.** Remount the app per frame (`key={frame}`), so nothing carries between frames.
3. **Motion.** Turn the app's own transitions and animations off in a film stylesheet, hide
   carets and disable pointer events; all motion comes from the film.
4. **Layout.** An app that lays out from a measurement (`ResizeObserver`) settles a render
   late: hold each frame a few animation frames with `delayRender`/`continueRender`, reset the
   scroll of every box above the film, then paint and release.
5. **Resources.** A frame waits for every image and font it draws.

Done when a range rendered as an image sequence in parallel matches fresh single stills of the
same frames (`magick compare -metric RMSE`): a channel difference of a couple of 255ths is raster
noise; a whole element differing is a leak.

## Camera

- One 2D transform on the world, without `will-change`, so Chromium rasterizes the DOM at its
  final scale every frame and text stays crisp at any zoom.
- Measure targets from the DOM in a measuring composition (`getBoundingClientRect`, read back
  through the renderer's `onBrowserLog`), and record them; never guess a box.
- Screen-space layers (copy, connecting lines) project through the same camera function.
- Slow moves shimmer: re-rasterizing at a new fractional scale each frame makes text and 1 px
  borders hop between pixel rows. The trial's draft showed it on a slow macro and on a near-still
  hold; the cause and the fix are not yet measured. Look at consecutive frames of every slow move
  and hold at full resolution before delivery, and hold a shot still rather than drift it below
  about a pixel per frame until a fix is measured.

## Render

- CPU only: Chromium's software GL (`Config.setChromiumOpenGlRenderer('swangle')`), JPEG frames
  at quality 95.
- Measured in the trial (up to four app instances mounted, a desktop busy with other work):
  about 1.1 s per 1920×1080 frame at concurrency 4, CPU-bound (8 was no faster), and about 0.5 s
  at `--scale=0.5`. A 27 s film at 60 fps took 13 min at half scale; full HD comes to about
  30 min by the same rate.
  Draft at half scale; render full resolution once the user approves the draft.
- One wrapper script bundles, renders and muxes: synthesize the score to a WAV at −14 LUFS
  beforehand, then copy the video stream and add the audio with ffmpeg, trimming the score to a
  rendered `--frames` range. A bundle directory per parallel stage keeps them apart.

## The field trial, and where it fell short

The worked trial is a 26.7 s, 60 fps film of a peer-to-peer chat and calling app: four desktops
running the real app, a message sent between two of them, a group call building on one, a push
into the call's window at the peak and an end card. No UI element was redrawn. The draft was
judged a fair internal demo that needs more work to serve as a promo: treat it as the proof of the route, not the
bar. Where it fell short:

- shimmer on slow moves and holds (§ Camera), the first thing its viewer marked;
- its flattest four seconds hold a whole desktop still, because any slow push crops text at the
  frame's edge: compose those shots around a window sized for the move, not a full desktop;
- state bugs from hand-written fixtures (§ Drive the UI);
- reviewed only at half resolution, and its shared screen was one still image.

Most of the trial's time went to frame purity and state truth, not to Remotion itself.
