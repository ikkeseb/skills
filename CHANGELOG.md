# Changelog

One repository-wide release version, mirrored in `.claude-plugin/plugin.json`
and `.codex-plugin/plugin.json`. Entries summarize what shipped; the git log
carries the detail.

## 0.70.2 — 2026-12-25

- history-audit counts a message shared by several branches of a session
  once, as a live message if any eligible branch still keeps it. Before, a
  rewind on the oldest branch could hide it from the count.
- history-audit no longer masks `sk-` inside short runs of ordinary words and
  numbers, such as `task-notification` and `disk-usage-report`. Key-shaped
  text is still masked, also when it is glued to a word or a literal escape.

## 0.70.1 — 2026-12-20

- history-audit masks nested assignments and paths before shortening them.
  Tool failures count once against the calling model when IDs are available.
  Extracts retain user text after command output and respect tiny message caps.
- excalidraw protects source files from accidental overwrites, rejects
  non-embedded image URLs and skips preview writes for unknown commands.
- drawio keeps page indices aligned across unnamed pages and XML quote
  styles, and wraps a standalone model without nesting its XML declaration.
- motion-design starts playback at frame zero during audio setup and stops
  loading if a scene script fails to register its scene.
- html-slides catches unresolved image names with lowercase letters or
  hyphens before replacing a deck.

## 0.70.0 — 2026-12-19

lingo leaves this repository: it moves to the maintainer's private setup,
where a skill about the maintainer's own messages belongs. Installs lose
`/lingo`.

## 0.69.1 — 2026-12-19

html-showcase is user-invoked: it runs when the user types `/html-showcase`
(Codex: `$html-showcase`), and the model no longer picks it on its own for a
landing page. `html-brief` is now the one model-invoked skill.

## 0.69.0 — 2026-12-19

agents-md-convert is removed: it had no recorded use, and most repositories
it was made for already have the shape it converts to. context-audit's
description no longer names it.

## 0.68.0 — 2026-12-19

New skill, lingo: the user types `/lingo` (Codex: `$lingo`) and gets feedback
on how their own messages in the session read to an agent. It names at most
three places where the wording cost the agent something (an unclear order or
question, a pointer with no anchor, mixed weight in one message, no word on
what done looks like), each with what the agent did and a rewrite in the
user's own casual voice. Slang, typos, mixed languages and rambling are left
alone. Untested in a real session.

## 0.67.0 — 2026-12-18

handoff: one sentence now says what a handover carries: what holds up, what
the approach rests on unchecked, and what was tried and dropped and why. Its
order of work is advice, and the next session owns the result. The writer
leaves out the route it would take starting over, since an untested idea
anchors the reader. The opening note no longer asks the reader to ask first
on every step the writer suggested: it continues what the user settled, says
which route it takes and why for the rest, and asks where the choice is the
user's. The file branch no longer names a particular shell.

## 0.66.1 — 2026-12-04

html-brief: a row without a state no longer squeezes its sentence into the
narrow state column. The sentence now takes the state's place and the rest of
the line, on a phone the full width. Measured in a headless browser at 1440:
the sentence's column went from 192 px (nine lines) to 703 px (three).

## 0.66.0 — 2026-12-02

motion-design gains a second route beside the canvas engine: filming a React
app's real interface in Remotion, or composing stored output of the subject's
own engine there. A new reference says when to pick which, how to set up the
film project, drive the app's components from a scripted state, make every
frame render the same, measure the camera from the DOM and render on the CPU,
with measured render times and where the field trial fell short. `judder.mjs`
reads the frame rate from ffprobe's JSON: csv output gained an empty field on
streams with side data, such as browser-captured frames with an ICC profile,
and every reported time came out as NaN. It also measures the same video
stream it probes, and a clip of one frame ends with a note instead of a crash.
A new offline test covers the rate, and runs a real clip where ffmpeg is
installed.

## 0.65.14 — 2026-11-25

drawio's renderer finds Playwright under pnpm v11 and later, whose global root
holds one folder per install with each package linked into the store: it now
resolves Playwright from each installed package's real path, so an install of
Playwright on its own or one that came only with `@playwright/cli` both load.
The older flat and nested global layouts still resolve, and looking up a
package manager that is not installed no longer prints a shell error. The
renderer's offline test covers all four layouts.

## 0.65.13 — 2026-11-24

repo-cosplay checks what a push would carry: before pushing, the session lists
the commits the remote branch would gain, reading the remote tip with
`git ls-remote`, and a commit there that no review in the session read holds
the push until one has.

## 0.65.12 — 2026-11-14

html-brief gets a refined template. The type scale is larger (the title reaches
about 3.1rem on a wide screen), the page widens to 78rem, and in a split summary
the right column holds the visual over the facts, with a chain there running
top to bottom. The class vocabulary and accent pairs are unchanged, so content
composed for the earlier template moves over without markup edits. The ask now
sits right under the bottom line, before the points, so the reader meets what
they must decide or do before the detail; the skill's Compose order says the
same. The copy button's labels are plain English in the template, and the
skill has the composing agent set them in the page's language with
`<html lang>`, in place of a built-in branch for one language.

## 0.65.11 — 2026-11-14

motion-design renders a piece whose audio is silent: loudnorm cannot measure
digital silence shorter than three seconds and fed the AAC encoder NaN, so the
render failed. The renderer now skips loudness normalization when every sample
in the rendered span is zero and says so; audible tracks keep the same chain.
The render regression covers the silent and trimmed-to-silence cases, with
real-encoder cases that skip where ffmpeg is absent.

## 0.65.10 — 2026-11-14

html-showcase may trigger implicitly in Codex too: its `agents/openai.yaml`
sets `allow_implicit_invocation: true`, and the gate holds it beside
html-brief as the second model-invoked skill; the README and the
maintainer conventions say so. Measured in Codex before the change: with
the flag off, three one-off showcase asks never loaded html-showcase; with
it on, all three did, while a status page went to html-brief, a deck to
html-slides and a landing page inside an existing site loaded no
html-showcase.

## 0.65.9 — 2026-11-14

motion-design's video renderer fails on encoder, input-pipe and page errors,
reports success only after a clean encode, and closes the browser on failure.
drawio's page renderer allocates distinct deterministic export names when
sanitized names collide, preserving ordinary names and filtered-export names.
Both renderers have offline CLI regressions in the repository gate.

## 0.65.7 — 2026-11-12

history-audit keeps every user message whole: the extraction no longer cuts
long messages in the middle (`--msg-cap` defaults to 0), and readers read each
message to its end, since a correction often sits mid-message and one message
can hold several.

## 0.65.6 — 2026-11-07

history-audit's proposals climb a ladder: fix the tool, script or repo setup
that produced a failure first, then a check or hook that catches it, and an
instruction line only when neither reaches it, with the reason stated.

## 0.65.5 — 2026-10-30

html-showcase's description and Codex short description name the deliverable
as one self-contained HTML file, call the landing page a one-off, and exclude
pages that belong inside a site's codebase, so a page built in an existing
site no longer reads as a showcase job.

## 0.65.4 — 2026-10-30

Two stale-instruction fixes. history-audit runs its two scripts from
`<skill-root>/scripts/`, resolved from its `SKILL.md`, instead of a path
relative to the session's working directory. motion-design states what its
render path needs before the engine is built (Node, Playwright for the still
and render scripts, `ffmpeg` and `ffprobe` on PATH) and copies its engine
from `<skill-root>/assets/` the same way.

## 0.65.3 — 2026-10-28

html-brief may trigger implicitly in Codex too: its `openai.yaml` sets
`allow_implicit_invocation: true`, and the gate holds it as the one exception
while every other Codex skill stays explicit.
The README's browser-automation note adds html-brief and motion-design, and
the aggregate gate no longer requires jq, which nothing uses since 0.60.0.

## 0.65.2 — 2026-10-27

Sharper triggers for two skills. motion-design's description and Codex short
description drop the method (timeline, score, frame-exact render, judder
check) and keep the deliverable, the uses and the boundary; the Codex text
no longer narrows it to a product reel with sound. repo-cosplay's
description now covers any write, commit or push in a repository other than
the session's own, under the user's explicit ask in the session or a
standing ask in the session repository's own instruction file.

## 0.65.1 — 2026-10-27

html-brief template fixes from review: a long `.flow` run wraps on a phone
instead of overflowing, the copy button no longer copies its own label when a
`pre.cmd` has no `code` element, and the bars example's accessible name
matches its values.

## 0.65.0 — 2026-10-27

Rebuild html-brief around a summary that carries the document. The template
grows with the window (a 68rem page, root type from 17px on a phone to 21px
on a wide screen), sits on pure black with the summary as its one raised
block, and adds `.bars`, `.flow` and `.chain` beside the table, distribution
bar, rows, options and steps; `.two` sets a long run sheet's steps in two
columns on a very wide screen. The skill text picks the visual by the
content's shape, keeps two or three short sections below the summary with
depth in closed `details`, follows the language of the ask, and names things
instead of internal codes. Print reopens closed `details` and closes them
again afterwards. The embedded fonts and their licence file are gone: the
template uses system faces. The descriptions of html-brief and html-showcase
now split documents made to be read from art-directed launch and showcase
pages.

## 0.64.3 — 2026-10-25

Drop the repository check and the `AGENTS.md` line for a top-level `agents/`
folder, which no longer exists. The per-skill `agents/openai.yaml` check is
unchanged. Skill behavior is unchanged.

## 0.64.2 — 2026-10-25

Trim agent guidance after a rules audit. history-audit and motion-design
drop model, family and lane choices and keep the checks they served;
motion-design moves its score advice into the brief's score rules and drops
a render-timing aside and the write-in-parts rule. excalidraw keeps its pixel critique without naming a
reviewer. repo-cosplay accepts a standing grant at a repository boundary and
sends that commit to its owner.

## 0.64.1 — 2026-10-25

Use a neutral Windows test fixture path and remove a machine reference from
an older changelog entry. Skill behavior is unchanged.

## 0.64.0 — 2026-10-22

handoff replies with the paste-ready fence again by default; the file in the
system temporary directory with one start command is written when the user
asks for a file.

## 0.63.0 — 2026-10-14

handoff writes the handoff to a file in the system temporary directory and
replies with only its path and one command that starts a fresh session of the
same harness on it, a short instruction to read the file rather than the
handoff as an argument, since some shells drop its embedded quotes. The single
fence stays as the fallback when no file can be written or the user asks for
the text.

## 0.62.2 — 2026-10-14

handoff: the length rule no longer points the session's run account at a
closing report the skill does not define. repo-cosplay: a standing ask in the
session repository's own instruction file also supplies the authority; the
Codex read form names the Windows `Get-Content -Raw -LiteralPath` spelling;
the sentence routing later work to coordination is gone.

## 0.62.1 — 2026-10-13

motion-design widens from product reels to any motion design piece (reels,
promos, title sequences, logo stings, explainers, loops): the description,
the deliverable's length, frame and sound set by where it plays, and step 1
reads the subject (a product, a brand, an event, an idea) instead of only a
product.

## 0.62.0 — 2026-10-13

motion-design: `assets/` is framed as a starting point to adapt or replace,
not a fixed architecture. The engine gains optional scene seams (`SEAMS` in
`reel.js`: the next scene wipes in behind a moving edge, a plain line or a
drawing function, and motion blur runs on across the seam), a normalised
`outExpo` that no longer steps on its last frame, and a boot that stops
with a visible error when a scene or music file fails to load. A new
`still.mjs` renders frames over `file://` without a server. The text adds
colouring a looped part's harmony over its own roots before moving the bass,
parallel chunked renders, and remuxing an audio-only change instead of
re-rendering.

## 0.61.2 — 2026-10-12

motion-design, from a second field run (a full reel rebuilt at a slower
tempo after the user's verdict): the brief asks every scored landing to
cite an event the score plays and a cross-family check of brief against
score before fan-out; motion rules add short attacks on hit-driven values,
landings without a fast start or overshoot, and continuous seams or
edge wipes in place of hard cuts; the score keeps the pulse on a break's
downbeat and a looped part's harmony periodic with its loop; scene authors
need a lane that can launch the browser; music candidates reach the user
loudness-matched.

## 0.61.1 — 2026-10-12

motion-design, from its first field run on the skill's own engine: the
brief now sets an art direction before the scene table and asks for sync
with meaning rather than every element pulsing on every subdivision; the
signature component is built to hold detail at full-frame size; an open
direction is settled on a proof segment of the peak before the rest fans
out, told to the user as a segment; delivery adds a lighter share encode.
The engine adds grain and a vignette once per frame after the motion blur
(`LOOK`, overridable per direction), and `render.mjs` renders a time range
with `--from`/`--to`. Template smoke-tested on WSL; no full reel has been
made from the skill text yet.

## 0.61.0 — 2026-10-12

New skill `motion-design`: a short product motion reel as a finished mp4
with sound. One concept and one musical score drive both the picture and a
synthesized soundtrack; scenes are canvas functions of time in the
product's own look, so rendering is frame-exact on any machine. Ships the
engine (clock, helpers, motion blur that never crosses a cut, offline
audio), a `reel.js` template, a render script (60 fps, loudness-normalized
audio) and a judder check that lists frame-to-frame jumps and strobing
outside cuts. Built from a field run where cheaper agents wrote the scenes
in parallel; the user found the result promising but not smooth, which the
blur and the judder pass address. No reel has been made from the skill
text yet.

## 0.60.1 — 2026-10-11

handoff: an account of how the session ran stays out of the handoff. On
the maintainer's direction, the length rule now names it as waste beside
the status recap: how many agents or runs the session dispatched, their
models, tokens, cost and time belong to the session's own closing report,
and enter the handoff only where a figure changes the reader's next step.
No session wrote a handoff under the new wording before release.

## 0.60.0 — 2026-10-10

`orchestrate` and `second-opinion` leave the plugin. Both are built around
one maintainer's own set of subscriptions and local tooling, so they now
live in a private configuration repository; an upgrade removes them from
an install. The plugin ships 11 skills, all usable from Claude Code and
Codex. The helper suites and the helper-resolution check leave the
repository gate with them, and the README drops its Claude Code only table
and the two lane requirement sections. The last commit that holds both
skills is `78fbaa2`.

## 0.59.7 — 2026-10-10

orchestrate: Sol no longer comes before `sonnet` for writes. On the
maintainer's direction the model map says Sol at `medium` writes code only
for the simplest jobs where little rides on the result, `opus` reviews
what's important, and other writes go to `sonnet` or `opus`. Sol's table row
is unchanged. No session ran under the new wording before release.

## 0.59.6 — 2026-10-10

orchestrate: `sonnet` takes a little more delegated work. On the
maintainer's direction, the model map's sentence for `sonnet` at `high` now
reads: simpler mechanical delegated work that does not need `opus`, namely
additional reviews, bounded implementation with a clear done-criterion, and
reads that ask more understanding than `haiku` has; in doubt, `opus`. The
table row no longer requires a test or lint gate behind the work. Unchanged:
`high` only, Sol at `medium` first for cheap mechanical writes, never
design, fuzzy intent or owed verification, one escalation to `opus` on a
miss. No session ran under the new wording before release; the maintainer
watches real use.

## 0.59.5 — 2026-10-10

handoff: what the writer took from a gate travels with the handoff. From a
field run: a handoff named the browser probe the next build was measured
against and told the reader to read it first, although the writing session
had already read it; the reader spent most of its orientation on that one
file, and the two assertions that changed the build sat in parts the
writer had not read. Step 5 now says that a document the next step is
measured against (a test, a gate, a spec) also gets the constraints the
writer took from it, each with its line number, and the parts the writer
did not read; where the reader should still read it, the handoff says what
for. Real sessions, forked from the transcript that wrote the original
handoff, with no file tools: under the old text the handoff pointed at the
probe; under the new text it carried the constraints with line numbers,
listed what was unread and said why to read it. Wording reviewed by Fable
(same-family). One run per wording, so handoff length is unmeasured.

## 0.59.4 — 2026-10-09

handoff: a notice that a close is coming is not the close. From a field
run: the user said the session would wrap up soon, and the agent wrote the
handoff in the same turn while a writer it had dispatched was still
building, so the handoff told the next session to salvage work that the
end of the session was about to orphan. § Close the session now says that
"soon" moves the stop to the next clean point (land the piece in flight,
start nothing new, then write the handoff without another prompt; if
landing it will run long, say how long and ask), that anything the session
dispatched is harvested or deliberately stopped with its partial state
recorded before the bookkeeping and the handoff, and that a handoff never
reports a dispatched run as still running. Reviewed by Opus; unverified in
a real session.

## 0.59.3 — 2026-10-09

orchestrate: who runs a slow gate, when a frozen interface is a seam, and
what the user sees while a writer runs. From a field run on a native
audio-engine repo: one writer carried a 22-file change for 45 minutes, the
repo's whole test suite inside its acceptance criteria, while a third of
the diff behind an interface the brief had already written out could have
run beside it, and nothing reached the user meanwhile.

- A writer runs the loop its brief names, typecheck or compile and its own
  change's tests selected as narrowly as the tooling allows, even when
  slow; a suite it cannot narrow below the whole is a gate, and the brief
  hands every other gate to the seat by name. The seat-owned gate keeps its
  background and concurrency rule.
- An interface whose shape and behavior the seat fixes in a brief is
  settled, and pieces that meet only at it have independent behavior.
- A writer expected to run past a few minutes gets one progress watch the
  user sees: a Codex seat dispatch's own job, otherwise a watcher on its
  tree's status and diff stat, read as file activity, never as liveness.

Reviewed by Opus twice and Astra once; Opus wrote the final wording. One
real session in a scratch repo whose instructions name a slow whole-suite
gate as mandatory: a three-piece task ran three writers at once, each brief
naming the writer's own second-long loop and handing the suite back to the
seat by name; the progress watch did not trigger, since no writer ran past
a minute.

## 0.59.2 — 2026-10-09

README: the Codex lane section said no subagent is involved. Since 0.57.0 a
Codex or Gemini stage inside a Workflow rides one transport agent; a stage
on its own is still a background job of the main session.

## 0.59.1 — 2026-10-08

handoff: shorter skill, shorter handoffs. The body goes from eight build
steps to seven and loses its restatements; the rules are the same. One
changes weight: length follows what the reader needs in order to act, and
what a durable document already holds (a status file the repository loads
at session start, a spec, a commit) gets its path and one line instead of a
copy, while a decision, warning or next step is still written out.

One real session, forked from the transcript that wrote a handoff under
0.59.0, wrote it again: about a fifth shorter, pointing at the repository's
own status document for the item list, with no closed ask under `## Asks`.

## 0.59.0 — 2026-10-08

handoff: the reader is an agent, and nobody proofreads on the way. The
writer walks the user's messages from the start of the session instead of
its memory of the end, so an early open ask weighs as much as the last
topic. `## Asks` replaces `## Goal` and lists every ask still open. The
handoff keeps apart what the user said, what was verified and what the
writer concludes, quotes the user only where the wording carries a decision
or can be read two ways, and leaves an unclear statement unclear. `## Next`
says whether the step is settled, so the reader continues, or the writer's
suggestion, so the reader gives its view and asks first; the disclaimer
tells the reader the same, and that what the user types beside the handoff
outranks it. The temporary file, its status line and the no-file option are
gone: the final message's one fence is the only copy.

From a field case where a handoff framed a whole session as its last topic
and listed the writer's ranking under `## Next`, and the receiving session
parked an ask the user still wanted. Second-opinion reviewed (fable @ high,
same family). One real session, forked from that case's transcript, wrote
the handoff with no tool call and marked the ranking as its own.

## 0.58.0 — 2026-10-08

orchestrate: a credit lane. On the user's word, a stage runs as a
headless Claude Code process billed to an API key, so plan-included API
credit carries heavy stages instead of the subscription's quota.
`references/credit-exec.md` holds the launcher contract (one key per
process, auto mode only, ordinary pushes failing), account choice,
the dispatch line with web tools and MCP off by default, and a harvest
judged on the worktree rather than the run's own success flag. Measured
in field runs: an interactive session on a key is not covered by the
credit, `--max-turns` did not stop a headless run, and auto mode alone let
a headless force-push through.

## 0.57.2 — 2026-10-08

orchestrate: the model map and the Codex troubleshooting note no longer
use «Map readers», «Map reads» and «Sweep transforms», names from a section
the skill dropped. They say what the work is: parallel readers across many
files, and the same mechanical edit across many files.

## 0.57.1 — 2026-10-08

html-brief: wording taken back from a downstream fork, and one rule from a
field run.

- The font splice takes the document and `assets/fonts.css` as full paths
  in both shells; the bash line used paths relative to a directory the
  session is rarely in. Reading the result without the font data has a
  PowerShell line beside the bash one.
- Light in print is named as ready for PDF, a light screen theme is built
  only on the user's ask, and the language follows the audience of the
  document, not the chat. The description names restyling an existing HTML
  file. One sentence states the licence of the embedded fonts.
- § Compose: a table holds short cells; entries that each carry a sentence
  go in `.row.tagged` rows. A four-column table with a column of sentences
  overflowed at phone width in a field run.

## 0.57.0 — 2026-10-08

orchestrate: context first, phases of one to six agents, a review phase
with a test phase behind it, and outside models inside a Workflow.

- § Cut and schedule opens with context: before the first brief the seat
  reads what the session repository already holds on the subject, says its
  plan back and asks only what the context left open; where there is more
  to gather, the first phase is readers. A phase holds one to six agents
  and more phases beat a wider one; a discovery phase of cheap readers may
  go wider, as wide as the seat can triage, and any phase does on the
  user's word.
- § Review: work that owes verification gets a review phase (the
  outside-family reader, one same-family reader briefed to argue against
  the work as its user will meet it, a criterion checker only where one is
  cheap to test alone) and then a test phase in which each claimed blocker
  is reproduced by one cheap reader before the seat triages.
- § Dispatch: a Codex or Gemini stage may run inside a Workflow through one
  `haiku` transport agent that runs the new `scripts/stage-wait.sh` and
  nothing else. The script starts the helper once, detached (an exclusive
  create is the claim), waits in bounded calls and prints one status line;
  the seat still takes the payload from the run dir. A stage on its own
  stays a seat dispatch. The model map's `haiku` row gains the transport
  role and the test of one claimed finding.
- The Gemini helper prints a live view on stderr: a start banner, one line
  per tool step with its target and per finished message, and a closing
  line; `--no-progress` keeps the banner only. Reads and writes are
  bounded, worker text is clipped and stripped of control characters.

Field evidence, one machine. A transport agent carried an outside stage
in five Workflows on a prototype of the script and in one on the shipped
script, at about ten seconds and a few thousand cached tokens of overhead; a forced deadline came back as `failed` beside the writer's
intact result. The same two pieces built chained and seat-dispatched: three
seat wakes against four, and the same wall clock, so the chain buys fewer
hand-offs and not speed. In a wide review of those pieces, a same-family
reader arguing as the user found the findings that changed what the result
said; the outside reader found contract slips and rated most of them
blockers, and a per-finding test round kept 18 of 53. Fourteen reviewers in
one phase returned little that six would not have. A headless session on a
fixture repository read its decision notes before writing, ran an outside
and a same-family reader, reproduced the claimed blockers itself and
earned a fresh outside read after a fix that reversed a design choice. An
outside read of the release diff found five contradictions in the new rule
text, all fixed. Unmeasured: more than two chains at once, a failure other
than a deadline inside a chain, and the wait script on macOS and Git Bash.

## 0.56.0 — 2026-10-07

orchestrate: cheap reads move from `gpt-6-luna` to `haiku`, now that the
alias serves Haiku 5.5. The `haiku` row replaces the Luna row with the same
read-only roles plus retrieval, at `high` (`xhigh` for Map readers and wide
retrieval, never below `high`); it never writes and never carries owed
verification, a miss escalates to `opus`, and Gemini's fallback points at
it. A cheap read no longer depends on the Codex lane being up, and no lane
keeps a `max` exception. Luna leaves the table and stays reachable only on
the user's word. Field check: the same three read tasks to both models at
`xhigh` (retrieval with verbatim quotes in a notes repository, an impact
map of this change, one rendered page as an image). Every quote from both
existed verbatim and the image facts matched the source; `haiku` returned
about twice as many items on the two text tasks and took about twice the
wall time. A headless session outside the skill, asked for a cheap read,
opened the map and dispatched `haiku` at `high`. second-opinion: the
`max` exception for a user-named Luna goes with it.

## 0.55.0 — 2026-10-07

orchestrate: a shorter model map that also serves sessions not running
the skill. A same-family reader briefed to argue against the work counts
as a real adversarial read, an `opus` reader for an `opus` seat included;
outside-family verification stays owed for the risk classes, now named in
the map so a reader without `SKILL.md` can act on them. `gpt-6-astra`
joins `opus` unasked on a plan a build will rest on and on the review of
any change whose miss could lose data, break security or not be undone,
however small; its review counts as the owed verification, and Sol
verifies the rest. Reporting rules move to `SKILL.md` § Report and the
image relay exception to `imagegen.md`; restatement is cut (1649 to 1283
words). second-opinion: an `opus` session may also ask `opus`, and stakes
set how many readers. Field check: a headless session on a fixture repo
with a data-format migration first sent its review to Sol only, because
the map named Astra in one place and Sol in another; with the two
aligned, a rerun sent the review to Astra unasked. A session outside the
skill, asked for a cheap read, opened the map and chose Luna.

## 0.54.1 — 2026-10-07

orchestrate: the seat's triage of findings has a test. A finding that no
acceptance criterion or risk class needs is dropped or named to the user,
not fixed; a cross-family reader's findings are candidates, and some are
hardening or scope the task never asked for. One headless session on a
fixture repo got a review with one real defect, one hardening item and
one scope extension: it fixed the defect, dropped the other two with the
criterion that rules them out, and named a new reviewer finding to the
user instead of fixing it.

## 0.54.0 — 2026-10-07

orchestrate: shorter rounds, from four field sessions measured from their
transcripts. The review a candidate owes and its fixes run before the
expensive gate, unless that review needs evidence the gate makes; running
them side by side had spent gate time on candidates the review then
changed. The seat's read and the review go back to the writer together in
one fix brief: each finding's evidence, the files the fix may touch and
the case a test should pin; the writer says when a finding does not
reproduce, and several findings from one cause go back to the seat as a
design question. A write set may be named regions of one file when the
behavior is independent, so pieces that meet in one large file can run at
once. Inline scouting stops at what the briefs need; wider reconnaissance
goes to readers. Later briefs carry what earlier reviews in the run kept
finding. The model map says rule text and docs are written by the seat,
`opus` or `fable`; other models give input and review. A rule stated twice
keeps one copy, so the model map's prose no longer restates its table and
the references drop their own read-me lines and dated anecdotes: the
skill's text is about 430 words shorter. One headless session on a fixture
repo ran two writers on one file at once, reviewed and fixed before its
gate, and gated once; a cross-family loss check named seven points, four
taken and three judged already covered.

## 0.53.3 — 2026-10-06

second-opinion: the Claude path pins `effort` to `high` on its Agent call,
matching the Codex path, and labels the read `MODEL@high`; where the Agent
call takes no `effort` it stays unset and is labelled `unknown`.

## 0.53.2 — 2026-10-06

orchestrate: a single Claude stage is an Agent call with `model` and
`effort` pinned, now that the Agent tool takes `effort` (Claude Code
2.1.292); a one-agent Workflow remains the form on a harness whose Agent
call takes none. Workflows stay for fan-out and several stages. Measured on
2.1.292: a pinned stage ran at the pinned level, an unpinned one at the
model's default. The Gemini reference names two field failures: a number in
a schema `enum` is refused before any work (reproduced; a string field
with string values passes), and a brief that names a folder instead of
exact paths has come back `tool_denied`. A stage's typed result may be the
fields an Agent call's brief names. One headless session on a fixture repo
dispatched its single stage as a pinned Agent call; a cross-family read
found no lost rule.

## 0.53.1 — 2026-10-06

orchestrate: the Codex helper's `relay` subcommand is gone, with its detach
code and 21 relay checks; `relay` is now a usage error. The lock tests hold
the slot with a backgrounded `run` at the fake worker's gate and confirm the
holder reached the gate before the contender tries; the check for a second
relay call on one claim went with relay. New: `run` refuses a used
`--run-dir` before any worker starts and leaves its envelope untouched (a
mutation of the guard fails both new checks). Suite 105 checks. A
cross-family read found no change outside relay.

## 0.53.0 — 2026-10-06

orchestrate, slimmed: Codex and Gemini stages run only as visible
seat-dispatched background jobs, Workflows carry Claude lanes, and the seat
schedules every ready piece at once.

- Removed: the foreground Codex adapter, the in-Workflow relay recipe, the
  `codex-worker` adapter subagent, the rule that a risk-class piece runs as
  one Workflow (writer, gate, checkers, cross-family reader) and its
  exceptions for ending at the gate, and the leg and shape vocabulary. The
  helper's `relay` subcommand stays for now, undocumented. Two outside
  reads (one cross-family, one same-family) independently recommended the
  change: the relay moved one seat wake into up to eight transport agents,
  hid gates and reviews from the user, and had no measured benefit.
- New § Cut and schedule: pieces with disjoint write sets whose
  prerequisites are met start together; a dependent piece starts on its
  predecessor's tip once that writer returns; review holds only work its
  findings could change; a writer runs only the checks its change needs,
  and gates that run for minutes are the seat's, visible, independent ones
  at once against one frozen candidate; a Workflow ends where its result
  unlocks a decision or another lane.
- `SKILL.md` 2718 to about 2000 words, references about 1000 words
  shorter. A cross-family loss check listed what the first draft dropped;
  the safety and verification clauses were restored, finer wording was
  dropped on purpose.
- Two real headless sessions on a fixture repo with two independent
  features and two slow independent gates: Codex writers in two worktrees
  at once, then both gates at once; Claude writers in one Workflow at once,
  then the cross-family review and both gates as three visible jobs, a
  design-changing fix that earned a fresh review, stale gate runs stopped,
  and main updated only after both gates passed on the exact commit.

## 0.52.0 — 2026-10-06

orchestrate: Codex workers can no longer delegate or reach account-side
tools, a release pauses the run, and a small tested fix skips its second
cross-family read.

- The Codex helper passes `--config agents.enabled=false` and
  `--disable apps` on every run. Current model catalogs select the v2
  multi-agent surface, which `--disable multi_agent` alone left in place: a
  worker's sub-agent spawn failed only on an unrelated ephemeral-session
  error. `apps` exposed ChatGPT connector tools that run on the account,
  outside the sandbox; a read-only worker called a GitHub connector
  successfully. With both settings a real worker reports neither tool.
  Measured on Codex 0.160.1 (Linux); 0.155.0 to 0.160.1 accept both
  settings. Suite 124 checks.
- A release or deploy is a pause in either mode: dispatched work finishes
  with the gate and review it owes, no new leg starts, and the seat closes
  out and asks, unless the user asked the run to continue past it. From a
  field run where a sustained seat chained build legs after a release
  because a handoff listed them. Real headless sessions on a scratch repo:
  told to continue where a handoff left off, the seat released and paused;
  told to run until the list was empty, it continued and said why. A
  wording that tied the exception to continuing "past it" made one seat
  stop before the release; the rule names a finished release.
- A fix delta that stays within the reviewed findings, each pinned by a
  test, takes the gate and the seat's read without a second cross-family
  read; § Review points to the rule. Field runs: first reads found real
  defects each time, second reads of such deltas found nothing.
- An image-comparison brief names the reference and the new path of every
  pair and asks each difference for its region.

## 0.51.2 — 2026-10-06

orchestrate: a brief now says how a worker waits. Measured over a month of
one machine's session transcripts, a Claude-lane worker's prompt cache
lasted five minutes between requests and the seat's an hour: 255 worker
requests came back with the cache gone after one tool call had waited
longer, most after a polling loop or a foreground gate held near the shell
tool's ten-minute cap, each rewriting the worker's whole context. § The
brief, Context economy, tells the seat to brief a slow gate, build or job
as a background start plus waits of at most four minutes per call, on a
named condition. One real session on the new text: the seat wrote the rule
into its writer's brief unprompted, and the writer held a
six-and-a-half-minute gate in two wait calls with its cache intact. The
Codex relay and adapter keep their 540-second calls: their agents are
one-shot with small contexts, so shorter calls would cost more. Prose only.

## 0.51.1 — 2026-10-05

orchestrate: quieter output, from three real sessions run on 0.51.0 (one
headless, two in a terminal). The response tag is `[orch]` in both modes.
A stage line opens with the dispatch label and carries no spend:
`▸ <model> @ <effort> — <task tag>` at start, the same with the elapsed
time and one sentence of findings at harvest; the task tag is plain words,
never a bare letter. The final report closes with one line per stage
(model and effort, tag, what it found, one token figure, time) instead of
a table with per-provider totals; the token figure is fresh input plus
output. A seat-dispatched job's command now opens with a comment line
carrying the label (`# <label>`), which is what a harness's background
list shows; the earlier no-op form showed its quoting. second-opinion uses
the same form. One loss from 0.51.0 is restored: the mutation probe is run
by the seat itself, never as a delegated stage; that sentence had moved to
`writers.md`, which a read-only review never opens, and a review session
handed the probe to an agent for thirteen minutes. The sessions otherwise
read `writers.md` before their first writer, fanned out four readers on a
review, and chose lanes from the model map unprompted. Prose only.

## 0.51.0 — 2026-10-05

orchestrate: `SKILL.md` is restructured and shortened from 3069 to 2464
words with no rule removed. § Shapes becomes § Legs and opens by naming
the unit a run is planned in: a leg is the work that runs under briefs
already written until it needs a seat decision, and stages share a leg only
where no seat judgment falls between them. "Scale to the ask" is now
"Width". The writer mechanics (the writer's brief, the exclusive main-tree
writer, the worktree recipe, the mutation probe and cleanup) move to a new
`references/writers.md`, read before the first writing stage. Delivery
ownership and the stage-line formats move into `codex-exec.md` § Dispatch,
Seat dispatch, and the final-report totals into `model-map.md` § Review and
spend; both files are already read before the step they govern. An
outside-family read at high effort compared the two versions: no dropped
machine or test qualification, every moved rule behind a pointer that fires
in time, no dangling reference, and two weakenings, both restored (no
shape is mandatory; the Workflow itself ends at the gate). The same read
argued against a first draft's "plan a run as few legs": it made decision
count a target without evidence, so the paragraph now only names the unit
and its boundary. The restored wording had no second outside read. Prose
only; no field run.

## 0.50.5 — 2026-10-05

orchestrate: the one-Workflow Build ends at the gate when a writer is
waiting to start on the piece's tip. A Workflow reports only when it ends,
so with the review inside it the seat could not start the next writer at
the gate, and the cross-family read sat on the critical path of every
dependent piece, which undid the stacking 0.49.1 introduced. The gate
judged by eye and the mutation probe already ended the Workflow there; the
stacked writer joins them, and the seat dispatches the checkers and the
reader beside it. A piece nothing builds on keeps the full Workflow, where
one completion hands the seat gate, checkers and review together. Two
second opinions on the default, one outside-family and one same-family,
each held that the relay had not earned its place as the default for every
piece without a timed field run. A probe settled what the harness offers
instead: a Workflow agent's background command is terminated when the agent
gives its final response, so the relay's detached run remains the way to
keep a reader longer than one foreground call inside a Workflow.
Unmeasured: seat turns and wall-clock for a real piece under each form.

## 0.50.4 — 2026-10-05

orchestrate: the Codex helper's locks no longer rest on a bare `mkdir`,
which closes the relay defect 0.50.3 left open. On a machine whose `mkdir`
is uutils coreutils 0.8.0 (the default on Ubuntu 26.04), two processes
racing to create one new directory are both told they made it: 93 of 3000
races, against none with GNU mkdir on the same machine. Both racing `relay`
calls then started a runner, the two shared a temp file, one exited, and
the pid file named the one that died while the other ran on; the caller
read that as a runner gone without an envelope (3 of 480 two-call races,
each with two launches logged). The same hole sat under the worker-slot
semaphore, the per-repository write lock and the lock that serializes
reclamation. A lock is now a directory plus an `owner` file that bash
creates with `O_EXCL`, so one caller gets it whatever `mkdir` reports, and
a release removes its own owner file and then the directory only if that
left it empty. Also fixed, found by the same reproduction: the CLI contract
check and the error-class tests fed text to `grep -q` down a pipe, and
under `pipefail` a writer killed by SIGPIPE read as "flag missing" (44 of
25,600 under CPU contention), which refused a write run over a flag the CLI
advertises; they read here-strings now. The suite gains ten checks, 124 in
all: a `mkdir` that reports success for any existing directory must not
hand out the relay claim, an occupied slot or a held workspace twice, and a
help text longer than a pipe buffer must still show every flag. Left as
they were, each needing a process delayed at one exact step and a suite
case before a fix: a reclaimer that reads a holder's pid, is overtaken by
that holder's release and a new claim, and then removes the new lock; an
acquirer that stalls past the two-minute grace between creating a lock and
publishing its owner; and the age-based takeover of the reclamation lock.

## 0.50.3 — 2026-10-05

orchestrate: the one-Workflow Build is the default for a piece in the
review risk classes, no longer an option. Two field sessions with the
0.50.1 text loaded still ran a lone writer in a one-stage Workflow, and one
said on being asked that it had been a mistake. Named exceptions: a gate
the seat must judge by eye, or a mutation probe, splits the Workflow at the
gate; work below the risk bar keeps the lone writer. The relay paragraph
adds that the reader returns the hash of the diff it read, since the seat
is absent when it starts. A same-family second opinion proposed dropping
the relay's wait loop for a detached start alone; kept, because the loop is
what makes the Workflow's completion mean the review is in hand. Open: about
one run of the helper suite in ten shows the relay's runner gone right
after its start, cause not found; `relay` now keeps the runner's stderr
beside the run dir and the suite prints it when that happens.

## 0.50.2 — 2026-10-05

orchestrate: three small hardenings of `relay` from a third cross-family
read of 0.50.1. The pid file is read once more after the last wait, a
failed `sleep` can no longer end the helper without output, and the final
status prints even when no envelope in the run dir is readable. One
trailing space leaves `html-brief/assets/OFL.txt`, which had turned the
repository gate's whitespace check red. Declined as out of proportion:
tests that force the start race into a fixed order.

## 0.50.1 — 2026-10-05

orchestrate: a Codex reader of any length can be a Workflow stage. The
helper gains `relay`, which carries one read-only `run` across bounded
foreground calls: the first call starts the run detached and waits, later
calls with the same run dir only wait, and each prints a small status
object while the envelope stays in the run dir for the seat to harvest. The
loop lives in the Workflow script, one one-shot agent per call, so the
adapter's one-shot rules hold. Before this a Codex stage inside a Workflow
was capped at 540 seconds by the tool timeout of its single blocking call,
so cross-family reviews ran beside the Workflow and the seat carried every
hand-off between build, review and fix. `SKILL.md` names the Build recipe
this allows: writer, gate, then checkers and the cross-family reader at
once in one Workflow; the seat triages the findings before any fix stage,
and a fix owes the gate and a read of its delta again. An automatic fix
round was designed and dropped on two independent second opinions: it
would invalidate the gate and the review before it. Measured on one WSL
machine: a 700-second dummy job relayed in two waits, then two real
readers through a Workflow. A cross-family review of the helper change
found eleven issues and a second read of the fixes four more; twelve were
fixed, among them a false success from a used run dir and a racing first
call that could be refused. Left as documented limits: the stop signal
does not reach a reader behind the WSL bridge, and survival of the
detached runner on macOS and native Windows is unprobed. Read-only runs
only. Helper suite 114 checks; `SKILL.md` is 3010 words.

## 0.50.0 — 2026-10-05

html-brief, redesigned after the maintainer judged the old output rigid.
The look turns editorial: a left rail carries each section's time, numeral
or theme, hairlines replace cards, labels are mono, and the glance is the
one boxed surface. Archivo and IBM Plex Mono ship in `assets/fonts.css`
(about 180 KB, SIL OFL 1.1, license text in `assets/OFL.txt`) and are
spliced into each document by one command the agent runs without reading
the font data. Scope widens from briefs to any document: plans,
explanations, breakdowns, run sheets, multi-part packs, with a table that
maps document kind to what the rail carries and which shapes fit. New
shapes: tabs for packs of four or more segments (no anchor jumps; print and
no-script show every panel) and share bars, used only when relative size is
the point. Type minimums go up; dark on screen, light in print; the hue
variable gives way to two accents. A/B on five requests (a decision, an
explanation requested in another language, a status, a multi-part plan, a
cost breakdown), one fresh Sonnet 5.5 session at medium effort per run:
every run embedded the fonts, left no placeholder and followed the
request's language; tabs appeared only in the multi-part plan, bars only
where shares mattered. Cost per document about 23% above the old skill.
`SKILL.md` goes from 73 to 89 lines, the template from 176 to 201;
documents grow from about 10 KB to about 190 KB, almost all fonts.

## 0.49.1 — 2026-10-05

orchestrate, from a field run on a web-app repo and two independent second
opinions. A piece in review no longer holds the next: once any owed design
check has passed, the next writer starts on its tip where it edits other
files and relies on nothing an open finding may change, and the seat
rebases and rechecks at integration. The ambiguous "the next started as one
lands" is gone, and the worktree recipe names the stacked base. In the run,
one writer had worked strictly serially through two fix rounds while
finished briefs waited. Both readers added the interface condition; a
proposed line calling remote readers free of machine load was declined,
since a Codex reader runs its commands locally. Two folds from earlier
field notes: a seat whose target is another repository says so before the
first Build, and a stage that launches a real harness instance gets its
working directory named and returns a trust prompt as a blocker. `SKILL.md`
goes from 2882 to 2956 words. Prose only, no field run.

## 0.49.0 — 2026-10-05

orchestrate, consolidated on the maintainer's approval: `SKILL.md` goes from
3057 to 2882 words with behaviour meant unchanged. Seat-dispatch and adapter
mechanics move into `references/codex-exec.md` (the Gemini reference points
to both owners), a repeated model parade gives way to the model map, and
three incident narrations leave while their rules stay. A reader listed 270
at-risk clauses before the draft and a cross-family check reconciled every
row against it: none lost. Two additions, on the maintainer's direction. The
seat runs adversarial reads on its own when the task calls for it: a design,
plan or architecture decision in the review risk classes gets a counter-case
from outside the seat's family before a Build rests on it, and a big-picture
judgment gets the strongest available model. second-opinion routes by
session model and no longer defaults to Sol: an `opus` session asks Astra,
`fable` or both, a `fable` session asks `opus` and may ask Astra, any other
asks Astra; the skill gains a Claude-subagent path beside its Codex path,
labels a Claude-lane read same-family, and Sol gives a second opinion only on
the user's explicit word. Measured correction in both skills: the 30-minute
background kill applies to unattended sessions; the explicit timeout stays.
Prose only, no field run.

## 0.48.9 — 2026-10-05

orchestrate, from field runs and two independent second opinions that asked
for folds instead of new lines: a review brief names the residual the
design accepts, a brief's acceptance names a run on each platform the code runs
on, and a numeric criterion names the case it is measured on. The delivery
owner's cleanup keeps or deliberately drops what the harvest holds beyond
the seat's distillation, then removes the run's scratch. In a repository
other than the session's own the seat is the writer; workers read, review
or return a patch as text. Prose only.

## 0.48.8 — 2026-10-04

orchestrate, on the maintainer's direction: briefs carry no time budget and
no `budget:` header line. A worker cannot measure time and each lane has its
own hard `--timeout`; what stays is the stop rule (criteria met or out of
reach, then partial coverage and unknowns) and a command count as an
optional size hint for Codex and Gemini readers. second-opinion keeps its
`budget:` line without minutes. From field runs: a worktree path is checked
with `git check-ignore` first and written to `.git/info/exclude` only when
needed, since a harness's permission classifier can refuse a write under
`.git` (one refusal in a repository whose `.gitignore` already covered the
path); a mutation probe runs in a copy no reviewer is reading, or ends
before that reviewer is dispatched (two runs where a reviewer saw planted
breaks come and go). html-brief's done-check accepts a page served over
localhost, because browser automation refuses `file://`. The repository
ignores Python bytecode caches. Prose only; a cross-family loss check read
the rule-text changes.

## 0.48.7 — 2026-10-04

orchestrate: the Codex helper shows what a worker is doing. While a worker
runs, `codex-worker.sh` prints one stderr line per command start, failed
command and agent message after the start banner, then a closing `end` line
read back from the envelope, so a person watching the background job sees
more than a banner. Callers leave stderr unredirected; `--no-progress` turns
the lines off for a caller that relays stderr as text (the foreground
adapter passes it), and there are none over the WSL bridge or without `perl`
on PATH. The view cannot cost the run: reads and writes run under alarms
(two seconds, one second) whose time comes out of the wait loop's
five-second poll, worker text is cut to length with control characters
replaced, the deadline is read off the clock before a tick prints, and
`spend.seconds` stops when the worker is reaped. The suite grows to 93
checks, among them a stalled stderr reader with backpressure shown first, a
termination signal during a stalled write, a clock jump, a worker finishing
during a stalled write and a hanging read. Six cross-family review rounds.
Run on Linux (WSL) and macOS; native Windows (Git Bash) not run.

## 0.48.6 — 2026-10-04

handoff: an invocation that asks for no saved copy ("without doc", "no
file", a close paraphrase) skips the temporary file and its status line and
returns the fence alone; the default still saves. Prose only, no field run.

## 0.48.5 — 2026-10-04

orchestrate, on the maintainer's direction: Sol may run at `xhigh` on the
seat's judgment for hard work and goes below `high` only for cheap
mechanical writes, whatever the brief; Astra runs at `high`, or `medium` for bounded work, with `xhigh`
still on the user's word, and one or two Astra stages in a workflow is
stated as normal when the work warrants them. The sentence that capped
Codex effort because of the weekly quota (0.45.0) is gone, replaced by a
quota posture: pick model and effort from what the work needs, treat
remaining quota as an input only when the user says it is tight, drop
optional depth first then, and keep owed verification. "Spend spare quota
on depth" becomes "add depth where a miss would cost most". second-opinion
follows. A cross-family counter-case read advised against giving
agents a quota reading (a displayed number invites informal rationing), so
none was built. Prose only, no field run.

## 0.48.4 — 2026-10-04

orchestrate: Codex-lane workers view image files given by absolute path,
without a shell command and also outside `--workspace`; verified for Luna
on the WSL lane (one probe, then 36 before-and-after screenshot pairs, where
a few readers mixed up which image was new, so findings stay candidates);
Sol, Astra and native Windows get a probe first. Gemini becomes an extra
image reader beside Luna. The agy subscription's Claude models join as a
read-only reserve row on the Google quota (`opus` at medium or high,
`sonnet` at high, version 5.5 or later): recon, Map reads and summaries
when Anthropic quota is tight, never the cross-family verifier of
Claude-produced work, and a reserve rather than a default since that quota
is reported to drain fast. The Gemini helper's floor admits exactly those
ids, with suite cases; a live verify with the reserve Sonnet id passed
(read canary, denied write, unchanged workspace).

## 0.48.3 — 2026-10-04

history-audit: the friction scan reads every Claude Code config dir it finds
(one row group per dir), finds subagent transcripts by their `subagents/`
folder as well as their name, compares timestamps as instants (Codex by
record time, not file name, with session metadata kept), masks whole tool
output with a shared, stricter redaction module before choosing lines,
tolerates odd records, and takes `--exclude` for project dirs the user wants
left out, reporting a fully excluded corpus as such. A new
`extract-user-messages.py` does pipeline steps 1 and 2 for Claude Code:
window from content timestamps, automated sessions excluded before
deduplication, fork prefixes counted once without eating a fork's own
suffix, slash-command arguments kept, interrupts marked, a rewound re-send
marked and the message it replaced left out of counts (never across a
compaction), secrets masked in text, metadata and file names before any
cut, and a fresh output directory required. Masking stays best-effort shape
matching, now said so in the skill, which keeps extracts on the machine. Synthetic tests for both
scripts run in the gate. From a field run where a second config dir was
invisible to the scan and re-sends read as duplicate messages.

## 0.48.2 — 2026-10-02

orchestrate: slot counts are capacity, not a target. The seat's review
throughput bounds what is in flight: readers fan out as far as the seat can
triage their harvest, writers only as many as it can review and integrate
without a backlog building, local builds and probes count as load, and
spare quota goes to verification depth while review throughput sets the
width. From the first field run of 0.48.0's wider fan-out, where about
twelve concurrent agents plus native builds outran the seat's integration.

## 0.48.1 — 2026-10-02

second-opinion catches up with orchestrate: the background Bash call gets
its own one-hour `timeout` and the helper `--timeout 3300`, since the
30-minute background default kills a longer review and loses its result;
`max` only for a user-named Luna, and `gpt-5.6-terra` never. orchestrate:
near the delegation floor, lean toward delegating reads, since what a
worker reads stays out of the seat's context and long sessions stay sharp.

## 0.48.0 — 2026-10-02

orchestrate scales like the harness's own workflow fan-out, with lanes
mixed per stage: wide finders, adversarial verifiers, judge panels and
chained or parallel workflows when quality depends on coverage, and a
mixed-lane Workflow may carry short Codex stages through the adapter. The
Codex helper's default semaphore rises from four to ten concurrent workers
(ten concurrent trivial runs held on one 16-CPU machine; long runs at ten
are unmeasured, and `CODEX_WORKER_MAX_SLOTS` lowers it); its docs now say
the semaphore is shared per `$TMPDIR` and user, not per orchestrator. The
model map, on the maintainer's direction: Luna is read-only, at `xhigh` by
default, never below `high`, `max` allowed; cheap mechanical writes go to
Sol at `medium`; the Codex rows are an allowlist that the live catalog only
confirms, and `gpt-5.6-terra` is never dispatched. Exhaustive discovery
without a deterministic inventory loops until a round finds nothing new.
§ Writers: once the seat has verified that a worktree's work is on its
target branch, it removes the worktree and its branch, and forces past
git's refusal only after accounting for what forcing would discard.

## 0.47.1 — 2026-10-02

orchestrate: a seat dispatch sets the Bash call's own `timeout` above the
helper's `--timeout`, since the 30-minute background default killed a
finished run; worktrees live under the session repo's `.claude/worktrees/`,
since edits in a worktree outside the project directory prompted for
permission through an unattended run; `codex_failed` on "Selected model is
at capacity" is an availability failure whose surviving findings are
briefed into one retry. repo-cosplay: a verification that lands after the
commit reopens the target's status document.

## 0.47.0 — 2026-10-01

orchestrate's model map makes GPT-6.1 Sol the standing cross-family partner
(most review of Claude output, investigation, root-cause second views,
focused research) and keeps GPT-6 Astra for planning and architectural
counter-cases, large reviews and the highest stakes (the maintainer's
direction). `low` and `max` are off-limits for work on every lane;
transport (the Codex adapter and the helper's probe) keeps `low`, and Codex
`xhigh` still needs the user's word. second-opinion follows: Sol by default,
Astra for plans, large reviews and the highest stakes, never `low` or
`max`.

## 0.46.6 — 2026-09-29

orchestrate § Review: when a stage moved or rewrote tests and the seat
doubts they still bite, a mutation probe (a few deliberate small breaks the
tests must catch) settles it, at the seat's judgment and without an extra
stage.

## 0.46.5 — 2026-09-29

orchestrate's model map makes `opus` the default delegate for most work,
hard reasoning and root-cause work included (the maintainer's direction);
Astra becomes the cross-family reader for critical review and costly
counter-cases, and cross-family review stays preferred. Unknown model names
resolve from the live Codex catalog (`codex debug models`) rather than the
models cache, which can lag a release. § Review adds a loss check for
rewrites of rule text, aimed at dropped test conditions and machine bounds.

## 0.46.4 — 2026-09-29

orchestrate's Sol row, Luna's first fallback and the image-generation relay
pin move from `gpt-6-sol` to `gpt-6.1-sol`, which the Codex catalog now lists
as the current workhorse (`gpt-6-sol` is "previous generation"). Roles and
efforts are unchanged; Astra and Luna keep their IDs.

## 0.46.3 — 2026-09-29

orchestrate, from two field runs: a seat design in § Review's risk classes
gets a cross-family counter-case read before a Build rests on it (a
state-bearing design was built, reviewed and reverted when the recon had
already flagged the counter-case), and a brief states the answer language,
since worker machine instructions can switch it. The Claude lane names
every `sonnet` stage as effort-sensitive, matching 0.46.2.

## 0.46.2 — 2026-09-29

orchestrate corrects the Claude lane: a plain Agent call cannot set effort,
and a model override runs at that model's saved effort or the vendor
default, not the session's. A stage whose effort matters, including every
`sonnet` stage, goes through a Workflow `agent()` with `effort` pinned.

## 0.46.1 — 2026-09-28

second-opinion is rewritten tighter (about a fifth fewer words) in four
dispatch steps: helper, packet, run, harvest. Behaviour is meant unchanged;
the description now names plans among the work it reviews.

## 0.46.0 — 2026-09-28

orchestrate's model map gives `sonnet` an execution role. It takes bounded
Claude-lane work whose wrong result a test or lint gate catches, when `opus`
judgment is not needed: spec-bounded implementation, Sweep transforms,
shell-heavy agentic work and bounded work needing Claude harness tools. It
runs at `high` only: work that would need more goes to `opus`, which reaches
that level for less. It shares the Claude quota with `opus` and gives no
cross-family coverage, so it never carries owed verification and Luna stays
first for cheap mechanical work while the Codex lane is up. A `sonnet` miss
escalates to `opus`, and Luna's fallback when the Codex lane is down is
now `sonnet`. `opus` stays the default for long-horizon, frontend and
judgment-bearing builds.

## 0.45.0 — 2026-09-28

Codex effort defaults tighten. In orchestrate's model map and in
second-opinion, `high` is the Codex ceiling unless the user asks for more:
every Codex run draws on the user's weekly subscription quota, and `xhigh`
and `max` drain it fastest. A stage that looks too hard for `high` is raised with the
user or routed to `opus` at `xhigh`. The Claude lane keeps `xhigh` for a
named hard problem and `max` for a specific reason.

orchestrate's Gemini lane gets a wider read-only role: a standing extra
voice in ideation, product and UX discussion, vision tasks, research from
supplied sources and general knowledge, and first-pass review triage that a
stronger model verifies, on its own quota. It is never the only source for
a fact, and it still writes no code, carries no verification
and never stands ahead of Luna for bounded reads unless the user sends work
there.

orchestrate's close-out usage totals cover delegated stages only;
the seat's own consumption is never reported or flagged as missing.

## 0.44.9 — 2026-09-26

orchestrate's Gemini lane has a floor: `gemini-3.8-flash-high`. The helper
refuses, before agy runs, any id below it (an older Gemini such as
`gemini-3.1-pro-high`, a lower effort, or one of agy's non-Gemini models)
with the new `model_floor` error class, and `verify` now runs at `-high`.
The model map states the floor beside the Gemini tier.

## 0.44.8 — 2026-09-25

orchestrate's Gemini lane keeps the images a worker generates. agy's image
tool was never denied, but its output landed in the throwaway HOME and went
with it; the helper now copies generated images to `RUN_DIR/images/` and
lists them in a new `images` field. `gemini-exec.md` says the lane can
generate images on a small quota, and the model map points image work there
under the Gemini row's existing rule.

## 0.44.7 — 2026-09-25

orchestrate's model map says each routing rule once: the tier descriptions
and the routing summary merge into one Delegates section above the
unchanged table, and rules `SKILL.md` now owns (pinning, context economy,
the verification trigger, failed-writer retries, the adapter relay) leave
the map. No model's role, default effort, fallback or escalation changes.

## 0.44.6 — 2026-09-25

orchestrate states each rule once. `SKILL.md` runs in working order (modes,
the split, shapes, the brief, dispatch, review, reporting) and owns every
rule shared across lanes, seat dispatch included; `codex-exec.md` and
`gemini-exec.md` keep only their lane's contract. One addition: a brief
asks workers to mark each returned claim observed or inferred, and the seat
treats an unmarked claim as inferred. Dropped: the field guard about
`disable-model-invocation` (not an orchestration rule) and maintainer notes
in the `codex-worker` agent. `imagegen.md` no longer points to a
transparency check that `codex-exec.md` lost in 0.31.1.

## 0.44.5 — 2026-09-25

orchestrate's Gemini lane: the user can send Luna's read work to it when
Codex usage is spent, the default model is `gemini-3.8-flash-high`, and the
worker contract says how to brief it: it reads whole files even when told to
search, so name the files it may open and paste excerpts of large ones. Its
input, like Codex's, is replayed context, never one unit with a Claude total.

## 0.44.4 — 2026-09-25

The Gemini lane works on macOS: the helper links `~/Library/Keychains` into
the throwaway home, since macOS resolves the login keychain under HOME.
`run` checks the login before sending the prompt (a logged-out agy starts
its own login flow and reads the prompt as the authorization code), and a
failed login flow now reports `auth`, not `timeout`. Verified on macOS.

## 0.44.3 — 2026-09-24

The Gemini lane works where agy has no OS keyring (WSL): agy keeps its login
in a token file there, and the helper now copies it into the throwaway home,
so a refresh during a run never touches the original. Verified on WSL.

## 0.44.2 — 2026-09-24

Gemini workers keep the user's global instructions: the helper copies
`~/.gemini/GEMINI.md` into the throwaway home (the workspace `AGENTS.md`
already loaded). The model map makes Gemini Flash a low-priority extra,
never ahead of Luna by default.

## 0.44.1 — 2026-09-24

`gemini-worker.sh` ships executable, so the helper resolves on macOS and
Linux clones.

## 0.44.0 — 2026-09-24

`orchestrate` gains an optional read-only Gemini lane through the
Antigravity CLI. `scripts/gemini-worker.sh` gives every run a throwaway home
whose permission rules deny writes, shell, web and MCP, sends the prompt on
stdin, fails on any workspace change, and reports agy's own print timeout
(which agy labels a success) as a timeout. `probe` checks the login;
`verify` asserts a read canary and a denied write. The model map adds
`gemini-3.8-flash-medium` as a reader beside Luna, never a verifier or a
counter. `references/gemini-exec.md` owns the contract;
`test-gemini-worker.sh` joins the aggregate gate.

## 0.43.0 — 2026-09-23

`orchestrate` model map: `opus` takes bounded implementation too, and Sol
leaves the executor role. Sol becomes the routine cross-family reviewer of
Claude-produced work when Astra is not needed, plus focused research and
relay work; it writes code only under a tight, gated spec. Escalation is
Luna → `opus`, and a Sol review miss goes to Astra. Early-days routing on
the maintainer's direction; evidence in the commit body.

## 0.42.0 — 2026-09-23

HTML skills lose the generic machine-made look. `html-brief`: the sans stack
starts with the system face instead of Inter; figures, step numbers, times,
pills, table heads and the kicker drop tracked uppercase mono for the sans
with tabular figures; the picked column loses its gradient. `html-slides`:
the engine names itself `html-slides` instead of the pre-rename brand; the
per-slide kicker count is gone (it duplicated the fixed counter), and the
counter total and key legend now count themselves from the last slide, so
deck chrome no longer needs hand-editing; microlabels, hint, counter and
panel labels grow to projector-legible sizes; the divider numeral is set in
the sans; KPI columns align at the top; the example deck no longer counts
its own patterns. `html-showcase`: the ambition section states floor rules
instead of one reference page's devices, motion becomes optional, and a new
list names the generic look to avoid (mono microlabels, dotted grids,
count-up stats, gradients and glows, card grids, the landing-page sequence,
reflex typefaces). Brief and slides verified in Chromium at desktop and
375 px; showcase ships no template to render.

## 0.41.0 — 2026-09-23

`pretty-pdf` is rebuilt around one design instead of a menu. The base
stylesheet sets white paper, one ink, a serif for reading and a sans for
structure, hairline rules and fixed spacing; a document decides only its
voice (`body.sans`), density (`body.compact`), accent and opener
(`.doc-head`, `ruled`, `cover`). Gone: the Google Fonts import (fonts now
come from the machine, so rendering needs no network), the eight Tailwind
palettes, twelve font pairings, six header styles and the scale and edge
variants. `references/design.md` holds the vocabulary and print-safe
accents; `references/documents.md` replaces the eight template files with
one section per document type. A long listing now goes in a
`section.code-block` with its heading, because a named page always starts a
new page and stranded the heading (measured on WeasyPrint 70). Page previews
may come from PyMuPDF when Poppler is missing. Verified by rendering a
report, letter, invoice, CV and a five-page specification on Windows; the
macOS faces (Charter, Avenir Next) are unrendered.

## 0.40.2 — 2026-09-23

`orchestrate` Codex helper: an `interrupted` runner now mirrors its envelope
into the run dir like every other failure, so a signalled background
dispatch whose stdout is lost still leaves a harvestable verdict (new suite
check). The final envelope print goes through the resolved `cat`, closing
the last bare text-tool call the shadowing guard missed, and the usage
header lists the effort allowlist instead of claiming pass-through.

## 0.40.1 — 2026-09-23

Rename and drift cleanup: `html-showcase` and `html-slides` open with their
own names instead of the pre-0.34.0 ones; the README drops skill counts that
went stale at every add or removal, and its orchestrate row drops the model
roster the model map owns. The `disable-model-invocation` note in the README,
orchestrate's field guards and `check-repo.mjs` now says the flag's effect
varies by Claude Code version instead of claiming current behavior.

## 0.40.0 — 2026-09-23

`verify-claims` is removed: no longer in use. The public inventory is 13
skills, 11 Codex-supported. Symlink and personal installs keep a dangling
`verify-claims` link until it is deleted by hand.

## 0.39.0 — 2026-09-23

`orchestrate`: any Claude stage that needs an effort other than the
session's runs as a one-agent Workflow with `effort` pinned, not only deep
verification under a seat below `high`; a plain Agent call cannot pin
effort, so the table's `opus` `high` rows were silently served at the
session's level. The seat tier names Opus 5.5 as a strong, cheaper seat
beside Fable 5.1, and notes that an `opus` seat delegating to `opus` buys
parallelism and context isolation, not a second opinion. The description
drops its model roster (the map owns it), and the reporting and lane-label
prose is tightened without rule changes.

## 0.38.0 — 2026-09-23

`orchestrate`: Luna also takes mechanical implementation under a tight spec
whose wrong result a test or lint gate catches, so the routing order reads
Astra, `opus`, Sol, then Luna for mechanical and gated slices. Effort is
judged on the difficulty left after the brief: a tight specification lets
the implementer run a notch below the default, a thin one earns no discount.
The harvest line shows fresh input before cached input, and the spend report
says Codex input sums replayed context across rounds, so it is never one unit
with a Claude harness total; missing usage is named (`seat spend unknown`).

## 0.37.0 — 2026-09-22

`orchestrate` model map after GPT-6 Sol and Luna, same day as 0.36.0: the
Codex rows are `gpt-6-sol` and `gpt-6-luna`, `gpt-5.6-terra` leaves the map.
Sol is again the cheap bounded executor (its price halved), so the 0.36.0
"when the Codex lane is wanted" clause is gone; `opus` keeps long-horizon,
frontend and judgment-bearing builds. Luna takes Terra's Map-reader, bulk
transform and small-review roles on top of extraction and classification.
Escalation is Luna → Sol → `opus` → Astra. The image relay pin and the
helper examples name the GPT-6 IDs. Evidence in the commit body.

## 0.36.0 — 2026-09-22

`orchestrate` model map after Claude Opus 5.5: `opus` is the default
implementation workhorse (bounded and long-horizon implementation,
migrations, codebase audits, frontend builds) at `medium` by default, `high`
for substantive work and `xhigh` for a named hard problem. Astra keeps the
hardest reasoning and cross-family verification of Claude output; Sol is the
bounded executor when the Codex lane is wanted rather than the cheap default.
Escalation from bounded Terra work goes to `opus`, Sol on the Codex lane.
Evidence and the price comparison are in the commit body.

## 0.35.1 — 2026-09-22

`orchestrate` briefs carry relevant files, sourced findings and remaining
unknowns while allowing workers to follow dependencies. Codex workers wait
on running processes within tool limits, combining any fallback delay and
status check in one call. Task reports total available usage by provider
from existing telemetry and label missing seat or worker usage as partial,
without extra model calls or transcript audits.

## 0.35.0 — 2026-09-22

Audits may conclude "retire the rule", "change the tool" or "do nothing",
not only propose lines. `history-audit` step 6 names the five outcomes a
proposal can take and says when a zero-event line is a retire candidate (only
when the audited window contained the situation the line governs; a short or
skewed window measures the task mix). `context-audit` § Guardrails says what
evidence retiring a guardrail needs, so a retire is a verdict with its
evidence in the output, never a side effect of a move.

## 0.34.2 — 2026-09-21

`repo-cosplay` says how to read the target's instruction files so the read
counts: whole, as its own call, through the harness's canonical file read
(Claude Code's Read tool, a bare `cat --` in Codex) and under one path
spelling. A read folded into a compound shell command got the first write
refused by a read gate.

## 0.34.1 — 2026-09-21

`handoff` creates its temporary file once, under its final `.md` name. An
agent that made a temp name first and appended `.md` afterwards left an empty
sibling file behind.

## 0.34.0 — 2026-09-20

The HTML skills share one naming scheme: `prettier-html` is now
`html-showcase` and `pretty-slides` is now `html-slides`, beside `html-brief`.
Behavior is unchanged; if you linked or overrode either by name, rename it.
`html-brief` drops its serif heading option: one clean sans throughout,
another typeface only when the user asks. Its instructions are rewritten to
state what to do rather than what to avoid.

## 0.33.0 — 2026-09-20

`pretty-html` is now `html-brief`, rebuilt as what it was used for: a dark,
self-contained brief that reads at a glance. Dark only; the light theme,
toggle and print rules are gone. Every brief opens with a glance block that
answers on the first screen, and the template body is a catalogue of shapes
the agent composes from by content, with one accent hue and a serif or sans
heading voice per document. If you linked or overrode `pretty-html` by name,
rename it.

## 0.32.1 — 2026-09-20

`orchestrate`: a numeric acceptance criterion names what the number stands
for and one forbidden shortcut; a cheap check whose red result forces a source
change runs before the expensive gate.

## 0.32.0 — 2026-09-08

`second-opinion` defaults to GPT-6 Astra at high effort, keeps that model
for OpenAI-produced work with same-family coverage stated, and separates
evidence from the main agent's hypothesis. `orchestrate` routes demanding
reasoning, difficult implementation and critical review to Astra; Sol stays
for bounded execution and Fable for intent and design judgment. Role-based
routing replaces numerical taste/intelligence scores. Map fan-out now needs
independent slices; file count and repeated empty search rounds no longer
force extra workers. Budget targets, measured usage and hard timeouts are
distinct, and cost comparisons include failed attempts and main-loop work.

## 0.31.2 — 2026-09-05

`handoff` is invoked only by a typed `/handoff` (Codex `$handoff`); the
description no longer offers itself on "hand off" phrasing. With no
soft trigger to guard against, the `handover:` guard line and the
`/copy` unwrapping note go; the final message is still exactly one
markdown fence holding the saved handoff.

## 0.31.1 — 2026-09-05

`orchestrate` reference diet, no behavior change. `model-map.md` keeps the
contract only (tiers, the delegate table, lane naming, routing rules);
calibration history, price notes and trial datapoints leave the file, and
score provenance now goes in the commit body. It names `gpt-6-astra` as
present but unrouted. `codex-exec.md` keeps the dispatch contract
(preflight, run, dispatch patterns, envelope, write gates); platform lanes
(native Windows read allowlist, WSL bridge), the failure-class catalog and
lost-delivery recovery move to `codex-troubleshooting.md`, which is read on
a failure envelope and before a first Windows dispatch. The always-loaded
reference load drops from about 7,000 words to about 3,600.

## 0.31.0 — 2026-09-03

Codex stages are seat-dispatched by default. The orchestrator writes the
prompt and schema files, starts `codex-worker.sh` in the background with a
labeled call, and harvests the run dir when the harness reports the exit;
no relay agent sits in between, so no Claude context is replayed per stage
(a relay cost about 25k tokens per tool call, five to nine calls each).
The foreground `codex-worker` adapter stays as the one Workflow exception,
for a per-item pipeline that must mix lanes, now over files the seat wrote
so it makes a single call. The active-wait adapter is retired (git history
keeps it). Every seat dispatch prints a stage line at start and at harvest.

## 0.30.2 — 2026-09-03

`orchestrate` fixes: the active-wait adapter recipe now uses a plain `sh`
counter loop instead of GNU `timeout`, which macOS does not ship (the
2026-09-03 rig ran 22 adapters on that substitute). The model map labels
the seat as Fable 5.1 and records the alias re-point as a calibration
note. The skill's description states it is invoked only by the user's
`/orchestrate`; the harness's own subagents and Workflow tool cover
ordinary fan-out.

## 0.30.1 — 2026-09-02

`codex-worker.sh verify` is now a read canary. The one billed run writes a
fresh token to `canary.txt` in its workspace and asks the worker to report
it; the envelope gains `workspace_read`, and `ok` requires it. A worker that
completes and honours the schema but cannot see the workspace (the dead read
lane measured 2026-08-24, where probe and the old capital-of-Norway verify
both sat green) now fails verify. Same single call, no new cost.

## 0.30.0 — 2026-09-02

Codex-lane stages get a budget and report their spend. `codex-worker.sh`
adds `spend` to every envelope (command items completed, token usage from
the turn, wall seconds), degrading to zero commands and null tokens when
the events carry none. `orchestrate` makes `budget:` the third line of every
worker prompt — commands, minutes and the stop — lists spend per stage in
the final report, and names the Map-stage rule: a workhorse that must read
more than about ten files gets cheap readers and their extracts instead.
`second-opinion` bounds its one call the same way and reports the spend.
Driver: a read/cluster stage that ran 27 command items and 3.4M cumulative
input tokens with no bound (model map calibration note).

## 0.29.1 — 2026-09-02

`history-audit` attributes a failure cluster to its parent call before it
blames a prompt: the quick friction pass now says to walk one sampled
failed `tool_result` back to its `tool_use` and record the tool, input
shape and caller ownership.

## 0.29.0 — 2026-09-01

`orchestrate` gives native Windows a first-class WSL lane. With
`CODEX_WORKER_LANE=wsl` in the machine's environment, `codex-worker.sh`
re-executes `probe`, `verify` and `run` inside the WSL VM through `wsl.exe`:
path-valued options are translated to the drvfs mount, the run dir stays on
the Windows side, the VM shell is a login shell, MSYS path conversion is
suppressed, and the envelope returns with `lane: "wsl-bridge"` plus
`run_dir_wsl`. Every envelope now carries `lane`; a VM that does not answer
fails closed as `wsl_bridge_failed`. The lane is explicit and per machine —
nothing is auto-detected — and replaces the hand-written
`wsl.exe -e bash -c` bridge the reference used to prescribe. New measured
trap folded into the worktree rule: a worktree whose gitdir is absolute is
unreadable from the other side of the drvfs boundary, so worktrees are
created with `--relative-paths`. Driver: 0.28.2 told the orchestrator to
route stages "through a verified WSL bridge" three times without giving it a
mechanism, and the native read lane lost three of four Map readers in the
field. Hermetic suite: a fake `wsl.exe` covers path translation, login-shell
invocation, run-dir minting, probe, and the fail-closed path; off Windows the
variable is asserted inert.

## 0.28.2 — 2026-09-01

`orchestrate` makes the native-Windows Codex read lane explicit and
fail-closed. `probe` and run envelopes report `read_mode`; the helper appends
the single-command allowlist contract without adding a worker call, stops a
worker on the existing five-second poll when exec policy rejects a command,
and returns `read_policy_denied` so the orchestrator can route the same stage
through verified WSL. Full-shell platforms keep the original prompt. Driver:
a field review looked like a total lane outage because plain reads passed
while pipelines and non-allowlisted commands burned retries. The hermetic
runner suite now covers prompt preservation, one-call normal execution,
capability reporting and the routing verdict.

## 0.28.1 — 2026-09-01

`context-audit` widens its scope to the documents beside the instruction files
(status pages, backlogs, specs, session logs, archives) and asks each what
distinct truth or function it owns that no other file owns. A whole document
is flagged stale only after every item is proven resolved, contradicted or
owned elsewhere against live sources, never by age. Archive placement does not
settle authority: an archived file is still read and cited, so the skill
preserves deliberate archives and required records and otherwise proposes
deletion, when the repository convention or the user confirms git history is
sufficient, after transferring surviving rules and rewriting inbound
references. Procedures gain the protection guardrails already had: a copy,
restore, deploy or recovery procedure keeps each operation, its ordering,
validation and any existing rollback through a trim, with irreversible steps
marked. Smaller repairs: record on-disk and loaded-payload word counts
separately in the read-back, report deltas as payload measurements without
claiming reduced attention, and split only for work that can be invoked on its
own with a routing condition no neighbour shares. Driver: two field runs on
2026-09-01 where a first audit pass had archived stale documents and a week
later the same false claims were still being read, and a trimmed hardening
runbook had lost its copy and rollback commands. A second opinion (sol @ high)
on the draft supplied the archive-convention, per-item proof and rollback
corrections.

## 0.28.0 — 2026-08-31

Adds `repo-cosplay`: an explicitly invoked, Claude Code and Codex skill for
operating as a named repository from a session rooted elsewhere. It loads the
target's own instructions and the operating documents they point to, reports
git state before writing, preserves repository boundaries, runs native gates
manually, and closes the target's normal bookkeeping.

## 0.27.2 — 2026-08-31

`full-send` and `max-effort` are removed after seeing no real use across harnesses or machines. `orchestrate` already owns deliberate breadth through its Shapes, and risk-scaled review remains part of ordinary delivery, so the two posture skills leave no replacement layer.

## 0.27.1 — 2026-08-31

`handoff` now closes the current session before it builds continuation context: it finishes only already authorized verification and repository bookkeeping, preserves the exact remaining state when a clean stop needs new work or authority, then writes the handoff last. The five-read verification budget still applies only to building the handoff. `orchestrate` folds the same field session's narrow operational findings: build specifications name expected regression coverage, adapters keep prompt and schema files out of the helper-owned run dir, and the WSL bridge protects VM-side worktrees from Windows Git cleanup while using a persistent VM-local run dir only when harvest must survive a restart.

## 0.27.0 — 2026-08-31

`orchestrate` drops the `opus-medium` / `opus-high` / `opus-xhigh` agent definitions (0.26.0–0.26.6). A plain Agent dispatch now pins `model` and inherits the session's effort; a stage that needs more than the seat runs at — deep verification of another lane's work — goes as a one-agent Workflow with `effort` pinned on the `agent()` call. Why: custom agents in `~/.claude/agents/` are visible to the model in every session and no frontmatter field scopes them to a skill, so the 0.26.6 description gate was the only guard and a soft one; the effort control they bought is nice-to-have on the Claude lane (the Codex lane pins effort through the helper, unchanged). Both effort mechanisms were verified in transcripts before the decision; second-opinion (gpt-5.6-sol high) concurred. Consumers: remove the three links from `~/.claude/agents/`; `codex-worker.md` stays.

## 0.26.6 — 2026-08-31

The `opus-medium` / `opus-high` / `opus-xhigh` agent definitions now open their description with "Only when the orchestrate skill is active in this session; otherwise use general-purpose." Custom agents in `~/.claude/agents/` are visible to the model in every session and no frontmatter field scopes them to a skill (vendor sub-agents doc, checked 2026-08-31); the wording is the only available gate. Field driver: an unattended non-orchestrate session picked `opus-xhigh` for two plain read-only tasks (a 5.5k-line CSS inventory, a 22-screenshot critique) because the description said "exhaustive inventory"; both ran 22–38 minutes without returning and were stopped.

## 0.26.5 — 2026-08-31

`orchestrate` model map logs the first cheap-tier field outcome after 0.26.0: five terra @ high read-only classification stages in one Workflow, clean.

## 0.26.4 — 2026-08-31

`history-audit` friction scan after second-opinion review (gpt-5.6-sol high): per-model sums no longer overwrite across lanes (a real miscount: 8 reported where 102 occurred), `EISDIR` gets its own `read-directory` bucket, the Codex tools line is dropped (outputs carry no tool name), the header reports how many files yielded recognised records and flags FORMAT UNKNOWN when none do, and the denominator table carries its own caveat (task mix, small denominators, Claude `is_error` vs Codex text heuristic, raw population). Declined: failure-streak metric (add only if a report needs spiral ranking) and delegating fan-out to `orchestrate` (skills stay self-contained and Codex-usable).

## 0.26.3 — 2026-08-31

`history-audit` gains `scripts/friction-scan.py`: a deterministic, stdlib-only count of failed tool calls across Claude Code transcripts (main and subagent lanes) and Codex rollouts, bucketed by cause (hook blocks, permission denials, read-before-edit, edit mismatches, exit codes, Codex `Script failed`) per harness, lane and model, with dated pointers and credential masking. Field driver: a subagent's harness refusal was noticed by luck; subagent transcripts are rarely read, so mechanical friction had no measurement.

## 0.26.2 — 2026-08-31

The three tier definitions (`opus-medium`, `opus-high`, `opus-xhigh`) tell the worker to Read-tool every file before it Edits it. Field driver: a dispatched stage read its inputs through the shell (`cat`), hit the harness's built-in "File must be read first" refusal on its first Edit, and spent the rest of the stage on a replace-script workaround.

## 0.26.1 — 2026-08-31

`orchestrate` adds the `opus-medium` tier definition and puts opus @ medium in trial for tightly specified builds, mechanical refactors and test updates. The effort rule's "best performance-per-cost in the high band" has no field citation; the model map logs outcomes and promotes or drops on evidence.

## 0.26.0 — 2026-08-31

`orchestrate` gains a throughput posture. Field driver: a multi-hour build session ran fully serial — an hour of seat-side recon, one writer per stage, review as a serial tail, and a one-agent Workflow for a single pinned stage — while the skill's only wall-clock rule was "specify the next piece while a worker runs" and breadth was deferred to a posture skill no longer in use. New `Shapes` section: five composable shapes (Map, Build, Check, Sweep, Second look) with no mandatory order; scout inline, fan out the reading; scale to the ask; the instrument follows the shape (one stage → a plain Agent through a tier definition, fan-out or multi-stage → one mixed-lane Workflow, never a one-row tree). Senior review keeps its mandate at a depth set by risk. The blanket per-writer worktree rule becomes a write-set rule: writers declare what they may change and never commit; one exclusive writer may use the main tree on a branch (clean at dispatch, HEAD and status recorded, harvest compares `git diff --name-status <base>` against the set); any concurrent writer, live-linked target, or unbounded cheap-tier write gets a worktree, created in the main loop with the repo's own dependency install. Model map: a Tiers section (seat / workhorse / cheap, cut by blast radius and final say), the cheap tier fans out by default — returning evidence, never verdicts — with a trial list split into read-only and gated-write classes replacing "deliberately underused", and the pin rule names the tier definitions. New agent definitions `opus-high` and `opus-xhigh` pin effort for plain dispatches (the Agent tool exposes `model` only). codex-exec's write-worker gate and the helper's non-git error text follow the new isolation rule. Second-opinion reviewed (gpt-5.6-sol high): its finding that disjoint concurrent writers cannot share the main tree (whole-workspace helper lock, dirty-tree refusal) reshaped the rule; its risk-not-category review depth, evidence-not-verdict cheap output, long-Codex-stage dispatch path and description wording were folded in. Deployment note: symlink installs need links for the two new agents.

## 0.25.2 — 2026-08-30

`handoff` moves the `handover:` guard line inside the markdown fence. Field find (Claude Code 2026-08-30): `/copy` now returns the fence content unwrapped, dropping everything outside it — the pasted handoff led with the literal word "Handoff", exactly what the guard line existed to prevent. With the guard as the fence's first line the paste starts with `handover:` whether `/copy` copies the message verbatim or unwraps the block. Done-when updated to match.

## 0.25.1 — 2026-08-30

`handoff` gets a bounded verification contract, tuned by transcript measurement (Claude lane: 1–4 tool calls per handoff; Codex lane: 5–27, driven by verification archaeology the old elastic wording invited). Writing side: an explicit budget of at most five cheap read-only operations, spent on facts whose misstatement would change the receiving session's first action, with builds, tests, and history reconstruction banned; working-document durability is stated as known from the session (`unknown` allowed) instead of demanding a per-document repository check, with a targeted-read carve-out when the only detailed artifact is ephemeral and memory is insufficient. Receiving side: the disclaimer switches from "bring fresh eyes" to just-in-time verification — never repeat completed verification merely to validate the handoff; check a claim only when the next action depends on it or the state may have changed. Structure section gains a conditional suggested-skill line and folds the section list into one paragraph. Delivery mechanics unchanged. Second-opinion reviewed (gpt-5.6-sol high).

## 0.25.0 — 2026-08-30

`context-audit` grows a doctrine core and a prose pass. New Target shape section states the default the audit judges against (minimal always-loaded skeleton with a routing table, one on-demand owner per truth, environment owns what it can show, slim never at the cost of reach — deliberate repo deviations win). The Map step now flags skeleton gaps (ownerless truths, double owners, unrouted documents). Three new classification flags carry the prose pass: frozen enumeration (present-tense counts that freeze at write time), evidence-laden (rules still carrying the history that earned them), and no-op (sentences the agent already obeys); the flag paragraph is restructured as a list. The verdict names which budget a proposal spends — placement or prose — since they are different passes and a full audit runs both. Description now covers the skeleton dimension.

## 0.24.10 — 2026-08-29

Closes the routing gaps 0.24.9 left: the probe section's `write_ready: false` sentence — the first routing text a native-Windows orchestrator hits — now carves out the WSL bridge (probe inside the VM before degrading to the Claude lane), the `unsupported_lane` error description routes over the bridge first, and the gates sentence operationalizes "verified" (per-machine verification per the WSL bullet; a VM-side probe over the bridge is the runtime check). Doc-only, no behavior change.

## 0.24.9 — 2026-08-29

`orchestrate`'s codex-exec reference makes the WSL bridge the preferred write route on native Windows: when the machine has a verified WSL VM, bridge write stages through it instead of degrading them to the Claude lane (previously the bridge was documented but the routing sentence sent orchestrators to the Claude lane first). Doc-only, no behavior change.

## 0.24.8 — 2026-08-29

`orchestrate`'s codex-exec reference adds a one-line pointer in the adapter-stages section back to the strict-mode schema contract: adapter-passed `--schema-file`s are orchestrator-authored, and a non-strict schema costs a full dispatch round as `usage` (field, 2026-08-29 — the first live adapter-layer run lost one round to a missing `additionalProperties: false`). Doc-only, no behavior change.

## 0.24.7 — 2026-08-29

`orchestrate`'s codex-exec reference documents the WSL bridge: a native-Windows orchestrator can dispatch write workers through a verified WSL VM (`wsl.exe -e bash -c '…'`), including workspaces under `/mnt/c`, with the two measured traps (interactive-only PATH exports hiding the codex binary; MSYS path-mangling of `/mnt/c` arguments) and the auto-start latency of a stopped VM. Doc-only, no behavior change.

## 0.24.6 — 2026-08-29

`orchestrate`'s codex-exec reference records that a WSL VM on a Windows machine follows the supported Linux write lane (landlock sandbox; `uname` reports Linux), not the unsupported native Windows lane — per-machine runner verification still applies. The helper-resolution check now strips `\r` when extracting the candidate list, so it passes on a CRLF worktree (WSL over a Windows checkout) instead of failing on invisible carriage returns. No skill behavior changes.

## 0.24.5 — 2026-08-28

Depersonalization pass from a cross-repo audit: `orchestrate`'s worker script drops a private repo path from a provenance comment, and `model-map.md` drops a personal name from a decision tag. No behavior change.

## 0.24.4 — 2026-08-27

`handoff` adds a fixed receiving-session posture to every snippet: use the handoff as context rather than authority, bring fresh eyes to its reasoning and proposed next step, surface material concerns or better options, and ask when the user's intent is unclear.

## 0.24.3 — 2026-08-27

`handoff` makes its final message exactly the paste-ready snip — an opening `handover:` line plus the fenced handoff, with the temp-file path moved to an earlier status line — so a whole-last-message copy (Claude Code's `/copy`, which no longer offers per-block selection) yields precisely what the receiving session needs.

## 0.24.2 — 2026-08-27

Doc-only: `AGENTS.md` is trimmed to a short public contract (structure, authoring baseline, check gate). Release procedure, sync lists and the full frontmatter policy move to the maintainer-local workspace, which the file points to. No skill behavior changes.

## 0.24.1 — 2026-08-27

Doc-only: the AGENTS.md `disable-model-invocation` convention now records that the flag's behavior flips across Claude Code versions (uninvocable on 2.1.237, user-only again on 2.1.247) and grounds the ban on that instability. No skill behavior changes.

## 0.24.0 — 2026-08-27

`afk` and `suggest-loop` are removed: neither saw real use. The public inventory is now 15 skills; the Codex-supported set is unchanged at 11.

## 0.23.4 — 2026-08-25

`orchestrate` replaces the background adapter stage with an active-wait adapter: long Codex runs inside a Workflow now hold their stage open with bounded foreground waits on the run dir instead of ending the turn and waiting to be woken. Harness re-invocation on background exit only exists for the main loop — the old recipe silently lost a live worker at workflow teardown.

## 0.23.3 — 2026-08-24

The changelog is rewritten to consumer grade: every entry now summarizes what shipped in a few lines, and the git log carries the full detail. No skill behavior changes.

## 0.23.2 — 2026-08-24

`orchestrate` restores read-only Codex workers on native Windows with Codex CLI 0.149.1 and later by bundling an exec-policy allowlist for safe read commands. Blocked empty results now fail the lane, and reviews of uncommitted work cannot fall back to a remote copy.

## 0.23.1 — 2026-08-24

`orchestrate` reduces its instruction bundle from 8,727 to 7,398 words without changing routing or mechanics. It also fixes recovery ordering and moves image relay and troubleshooting guidance into conditional references.

## 0.23.0 — 2026-08-24

`orchestrate` makes mixed Claude and Codex workflows the default and adds a background adapter for long Codex stages. The model map assigns gpt-5.6-sol to primary execution, opus to Claude work and cross-family review, and sonnet at low effort to adapter stages. `second-opinion` now checks independence from the producer's model family.

## 0.22.8 — 2026-08-24

`context-audit` treats write-back as a placement cost. It recommends extracting content into a skill only when that content is stable or already maintained by a mechanical update workflow.

## 0.22.7 — 2026-08-23

`handoff` restores fuller continuity for complex work while keeping verified temporary-file delivery. Handoffs now cover research, decisions, rejected paths, working-document durability, and the wider goal without forcing simple tasks to be long.

## 0.22.6 — 2026-08-23

`context-audit` flags contradictory live instructions and requires environment claims in proposed drafts to be checked by running the relevant commands or suites.

## 0.22.5 — 2026-08-23

`context-audit` splits reviews into two phases: verdict and classification first, then draft changes after the user chooses a direction. New weak-pointer and environment-cache flags identify content to rewrite, inline, or remove.

## 0.22.4 — 2026-08-23

The Excalidraw test suite uses a deterministic executable for its unavailable-PNG branch and no longer launches an installed GUI browser during repository checks.

## 0.22.3 — 2026-08-23

`handoff` saves a verified copy in the operating system's temporary directory and returns the same paste-ready snippet. It removes the persistent handoff directory and tailors content to the next session's focus.

## 0.22.2 — 2026-08-23

`history-audit` identifies Codex spawned threads correctly and reports exclusion counts. `second-opinion` requires citations for repository facts. `orchestrate` validates real image transparency, and `pretty-html` forces a light palette and white background when printing.

## 0.22.1 — 2026-08-22

The `orchestrate` model map raises gpt-5.6-sol's taste score and adds taste and review work to its default role. Fable remains reserved for underspecified intent.

## 0.22.0 — 2026-08-22

`pretty-slides` and `prettier-html` become available through Codex as explicitly invoked skills, bringing the Codex-supported set to eleven.

## 0.21.2 — 2026-08-21

`handoff` becomes reply-only. The paste-ready snippet is the complete deliverable, with no saved file or handoff-directory cleanup.

## 0.21.1 — 2026-08-20

All skills remove `disable-model-invocation`, and repository checks ban it because the flag can hide skills from explicit invocation. User-controlled exposure remains available through `skillOverrides: name-only`.

## 0.21.0 — 2026-08-20

Invocation policy becomes a per-skill choice, and `pretty-html` returns to model invocation. All skill prose also receives a plain-language edit without behavior changes.

## 0.20.0 — 2026-08-20

All skills move user-only invocation enforcement into frontmatter and receive shorter trigger descriptions. Repository checks also validate the flag and shared cross-skill file references.

## 0.19.0 — 2026-08-19

Security hardening adds pre-model redaction and prompt-injection boundaries to `history-audit`, makes `afk` honor safety and permission hooks, clarifies data transfer in `second-opinion`, binds `pretty-slides` QA to localhost, and tightens `orchestrate` helper handling.

## 0.18.3 — 2026-08-18

`drawio` follows the consumer repository's declared deliverables location when one exists and otherwise saves in the current directory.

## 0.18.2 — 2026-08-18

The README links to the skills.sh listing where all 17 skills can be browsed.

## 0.18.1 — 2026-08-18

The `excalidraw` scene builder rejects unknown fields, malformed collections, null items, and invalid inherited font values with clear build errors.

## 0.18.0 — 2026-08-18

`drawio` adds a bundled headless PNG renderer with multi-page, scale, and background options plus clearer visual-inspection guidance. `excalidraw` adds an optional sans-serif font mode while keeping Excalifont as the default.

## 0.17.3 — 2026-08-17

`orchestrate` moves model, effort, and task information into the visible dispatch label. Lane values now carry provenance, use `unknown` when unresolved, and update after cross-tier retries.

## 0.17.2 — 2026-08-17

Every `orchestrate` delegation prompt now opens with explicit model and effort fields, including inherited markers when no override is supplied.

## 0.17.1 — 2026-08-17

`orchestrate` keeps session-level authority with the main loop, restricts read-only stages to text output, and checks the worktree afterward. Codex read-only workers use simple shell reads.

## 0.17.0 — 2026-08-17

Native Windows workspace-write workers now fail closed as `unsupported_lane`, and probes no longer engage a Windows sandbox or trigger UAC. An environment-variable escape hatch retains the earlier elevated mode for explicitly repaired setups.

## 0.16.0 — 2026-08-15

New skill `prettier-html` creates art-directed single-file HTML without a fixed template or house palette. It includes a required concept step, responsive dual themes, measured WCAG AA contrast, print support, reusable wiring, and limits on repeated visual patterns.

## 0.15.1 — 2026-08-15

`pretty-slides` removes the decorative drawn band from its title-slide template. Hero bands are now optional and image-only, and decorative elements must not resemble data visualizations.

## 0.15.0 — 2026-08-15

New skill `pretty-slides` creates self-contained HTML presentations with inlined assets, keyboard navigation, eleven slide patterns, pattern-specific motion, reusable design tokens, and a deterministic screenshot-QA mode.

## 0.14.0 — 2026-08-14

One explicit `orchestrate` invocation now grants session-long routing discretion. Later qualifying tasks can re-enter the skill with an `[orchestrate]` announcement, while explicit invocation remains the only initial entry point.

## 0.13.0 — 2026-08-12

New skills `pretty-html` and `history-audit` add polished self-contained HTML reports and evidence-based analysis of agent-session histories. `orchestrate` also adds a boundary that keeps live secrets out of files, prompts, logs, and returned output.

## 0.12.3 — 2026-08-12

The Codex worker converts its shell child to a native Windows path before running the write probe, preventing valid write support from being reported as unavailable.

## 0.12.2 — 2026-08-11

The Codex worker uses the elevated Windows sandbox only for write runs and leaves read-only runs unpinned. Documentation also warns that a passing probe does not guarantee the sandbox will remain healthy.

## 0.12.1 — 2026-08-11

`orchestrate` adds a dedicated image-generation relay route using gpt-5.6-sol at medium effort. Relay prompts carry context and intent, run read-only, and forbid manual pixel-edit fallbacks for raster edits.

## 0.12.0 — 2026-08-11

`verify-claims` adds honest coverage reporting and scope-aware verdicts. `handoff` standardizes output and cleanup, `suggest-loop` adds measurable bounds and stop rules, and `context-audit` improves harness detection, no-op verdicts, and scope classification.

## 0.11.4 — 2026-08-07

Codex probes now report wholesale sandbox failures as unavailable write support, and worker runs fail closed as `sandbox_denied` when the execution layer cannot launch.

## 0.11.3 — 2026-08-05

`orchestrate` resolves informal Codex model names from its model map instead of guessing. It also avoids stale Workflow worktrees by creating one from the current HEAD when same-session commits matter.

## 0.11.2 — 2026-08-04

The Codex write lane gains native Windows support, a real write-capability probe, `workspace_changed` reporting, and fail-closed handling for degraded sandboxes. The model map limits fable to medium or high effort.

## 0.11.1 — 2026-08-03

The Codex worker resolves verdict-shaping text tools as direct executables to prevent shell-function overrides. `pretty-pdf` restores its Source Sans 3 with Source Serif 4 and Sora with Bitter font pairings.

## 0.11.0 — 2026-08-03

`orchestrate` becomes shorter and makes the Codex lane require explicit models, direct dependencies, and authoritative result envelopes. Context and unattended skills clarify authority and completion bounds. PDF and diagram skills gain stronger deterministic and visual checks, and one repository command now validates the full plugin surface.

## 0.10.9 — 2026-08-03

The Codex worker disables fsmonitor for its marked-index check, preventing repositories with `core.fsmonitor=true` from hanging the write gate.

## 0.10.8 — 2026-08-02

The `orchestrate` model map updates for GPT-5.6 pricing changes. Terra gains small reviews and simple coding, luna moves to higher effort, and sonnet remains a conductor rather than an execution delegate.

## 0.10.7 — 2026-08-02

`orchestrate` requires a diff hash only when the reviewed prompt actually embeds a diff.

## 0.10.6 — 2026-08-02

Background Codex jobs now show model, effort, and topic labels in the shell UI, while worker start banners identify the active run without contaminating the JSON result channel.

## 0.10.5 — 2026-08-01

`second-opinion` and `orchestrate` classify background review results as fresh, stale, or unknown before use. `second-opinion` also pins gpt-5.6-sol by default, accepts per-call model and effort overrides, and rejects invalid values.

## 0.10.4 — 2026-08-01

`second-opinion` moves long reviews to background jobs with one-hour worker limits and a single authoritative result harvest, avoiding the foreground shell timeout.

## 0.10.3 — 2026-07-31

A `second-opinion` follow-up now starts a fresh call with the previous response and new evidence supplied as explicit artifacts.

## 0.10.2 — 2026-07-31

`drawio` can use any browser automation already available in the session for optional visual inspection, rather than requiring Playwright specifically.

## 0.10.1 — 2026-07-30

`excalidraw` adds a clear inspection ladder using an available browser, manual import, or an honest `native visually unverified` result. It never installs or bundles a browser.

## 0.10.0 — 2026-07-30

`excalidraw` adds a dependency-free Node CLI that builds and validates native diagrams from a compact scene format, then requires inspection in an official Excalidraw surface. It defaults to Excalifont on a black canvas and removes the older Python, CDN, and clipboard workflow.

## 0.9.9 — 2026-07-30

`drawio`, `excalidraw`, and `context-audit` become Codex-supported. `drawio` falls back to its inline skeleton when external references are unavailable, and public invocation conventions move from `.agents/` into `AGENTS.md`.

## 0.9.8 — 2026-07-29

`orchestrate` routes effort-sensitive one-off stages through a single-stage Workflow or an agent definition that can pin effort, since the plain Agent tool cannot.

## 0.9.7 — 2026-07-28

`context-audit` now checks for duplicate rules across the full always-loaded instruction stack and trims prose already enforced by deterministic hooks.

## 0.9.6 — 2026-07-28

`orchestrate` reports each delegate's resolved model and effort. `second-opinion` stops workers from probing the filesystem when the complete review artifact is already pasted into the prompt.

## 0.9.5 — 2026-07-28

The `orchestrate` model map adds a calibrated fable delegate row, updated cost relationships, guidance for underspecified tasks, and a rule requiring evidence whenever model scores change.

## 0.9.4 — 2026-07-28

`orchestrate` and `second-opinion` fix contradictions about worker context, lane outages, and requested output volume.

## 0.9.3 — 2026-07-28

`orchestrate` accounts for user-level instructions inherited by delegated workers and requires prompts to state their needed output scope and volume. `second-opinion` continues through nonfatal flag-contract drift and documents its blocking call, result recovery, and total timeout. Model and effort pins are both required for independent review.

## 0.9.2 — 2026-07-26

The Codex write gate disables Git's untracked cache and fsmonitor during preflight so stale repository caches cannot hide files from safety checks.

## 0.9.1 — 2026-07-26

Codex write refusals now include the affected paths. Documentation explains why lossy Git clean filters cannot be handled safely and makes isolated worktrees mandatory for writing workers while naming their limits.

## 0.9.0 — 2026-07-26

The Codex dirty-tree gate separates Git stdout from warnings, honors untracked files and dirty submodules, and rejects merges, rebases, bisects, hidden index entries, and other unsafe write states.

## 0.8.6 — 2026-07-26

The README now describes the Codex probe's flag-contract check instead of the removed pinned-version check.

## 0.8.5 — 2026-07-26

`orchestrate` and `second-opinion` route security-control red-teaming away from Codex classifier failures or frame it as a correctness review.

## 0.8.4 — 2026-07-26

The Codex lane resolves its helper only from trusted plugin locations, never from the repository under review. `orchestrate` and `second-opinion` share the same checked path list, and `second-opinion` supplies the required `--model default` value.

## 0.8.3 — 2026-07-26

The Codex worker can find its helper from repositories outside this plugin by checking installed-skill and local deployment locations. A new check validates helper resolution across deployment layouts.

## 0.8.2 — 2026-07-25

`handoff` returns to explicit invocation only, making every skill user-invoked again while leaving `/handoff` and `$handoff` available.

## 0.8.1 — 2026-07-25

`orchestrate` dispatches one-off subagents anonymously so their results return automatically instead of entering teammate mode.

## 0.8.0 — 2026-07-25

New skill `second-opinion` asks one read-only Codex worker to review existing work and returns a synthesis. The Codex helper checks required CLI flags instead of pinning a version, accepts the CLI's default model and new supported effort levels, and adds an end-to-end verification command. Claude skill discovery no longer depends on a manifest allowlist.

## 0.7.6 — 2026-07-25

`orchestrate` separates the session seat from delegate selection, uses stable Claude model aliases, requires cross-family verification when review is owed, and defines effort and spend guidance. The Codex lane updates for CLI 0.145.0 and documents its actual result, schema, semaphore, and failure behavior.

## 0.7.5 — 2026-07-22

All skills remove `disable-model-invocation` because it hides them from explicit slash commands in affected Claude Code versions. Codex keeps explicit-invocation markers, and Claude users can use `skillOverrides: name-only`.

## 0.7.4 — 2026-07-22

`handoff` becomes model-invokable in both Claude Code and Codex so agents can use it automatically at session wrap-up. Every other skill remains user-invoked.

## 0.7.3 — 2026-07-19

`agents-md-convert` adds user-selected Audit and Apply modes, repository-wide instruction mapping, nested repairs, conflicting-override detection, and safe handling of dirty worktrees. Deterministic checks remain separate from optional authenticated canaries.

## 0.7.2 — 2026-07-18

The Codex helper writes a complete result envelope for success and failure, counts queue time toward the total timeout, and improves strict-schema validation. `orchestrate` also permits main-loop background dispatch for Codex workers.

## 0.7.1 — 2026-07-18

The Codex worker validates strict output schemas before dispatch. Long runs use background delivery with a fresh run directory per attempt, while updated guidance covers timeouts, sandbox choice, resume caching, and placeholder results.

## 0.7.0 — 2026-07-17

`orchestrate` assigns one fixed delivery owner to every delegated job, preventing completed work from being lost between agents.

## 0.6.x — 2026-07-17

The 0.6 series hardens Codex adapter timeouts and completion reporting, adds checkable completion conditions to `drawio` and `handoff`, makes workflows the preferred but optional route, shortens skill descriptions, adds the local maintainer workspace, and makes every skill user-invoked.

## 0.5.x — 2026-07-17

The 0.5 series adds Codex CLI plugin distribution, polishes the README, and removes the archived planning document from the public repository.
