# skills

Agent skills for day-to-day work, published as one plugin.
Claude Code ships the full set; Codex exposes the skills marked for both
harnesses.

Browse them on [skills.sh](https://skills.sh/ikkeseb/skills).

## Skills

Invoke skills explicitly: `/name` in Claude Code, the `$` picker in Codex.
No SKILL.md carries `disable-model-invocation`: its effect has changed across
Claude Code versions, and on some it hid the skill from the model and broke
the typed slash command too.
For a symlink or personal install, keep the model from triggering a skill on
its own with `skillOverrides: { "<name>": "name-only" }` in your Claude Code
settings; `html-brief` and `html-showcase` are the two skills meant to be
model-invoked. For a plugin install those overrides do not apply, so the model
may route to any skill whose description fits; explicit-only enforcement there
is unverified.
In Codex every skill except `html-brief` and `html-showcase` sets
`allow_implicit_invocation: false`.

### Claude Code and Codex

| Skill | What it does | Claude Code |
|---|---|---|
| **[handoff](skills/handoff)** | Compacts the session into a paste-ready handoff (or, on request, a file and one start command), for switching sessions or briefing another agent: the user's open asks, what holds up, what rests on unchecked assumptions, what was tried and dropped, and next steps marked as the user's decisions or as advice, the next session owning the result. | `/handoff` |
| **[lingo](skills/lingo)** | Shows the user how their own messages in the session read to an agent: at most three places where the wording left the agent guessing, each with a rewrite in the user's own voice. Leaves slang, typos and mixed languages alone. | `/lingo` |
| **[pretty-pdf](skills/pretty-pdf)** | PDFs that look designed rather than auto-generated (HTML + CSS via weasyprint). | `/pretty-pdf` |
| **[html-brief](skills/html-brief)** | Dark, self-contained HTML documents made to be read, with the point in a summary on the first screen: plans, status, findings, decisions, run sheets. | `/html-brief` |
| **[html-slides](skills/html-slides)** | Presentations as one self-contained HTML file: bundled slide engine with keyboard-only navigation and pattern-bound motion, plus a build step that inlines assets. | `/html-slides` |
| **[html-showcase](skills/html-showcase)** | Art-directed single-file HTML pages for a launch or showcase: a fresh visual concept per invocation, designed by the session agent against the skill's quality floor. | `/html-showcase` |
| **[history-audit](skills/history-audit)** | Mines the machine's agent-session history for the most common failure modes per model × harness, and proposes instruction lines one by one, each citing the run that earned it. | `/history-audit` |
| **[excalidraw](skills/excalidraw)** | `.excalidraw` diagrams that explain something instead of just labeling boxes. | `/excalidraw` |
| **[drawio](skills/drawio)** | Native `.drawio` XML that opens straight in app.diagrams.net. | `/drawio` |
| **[agents-md-convert](skills/agents-md-convert)** | Audits, converts, or repairs repository instruction scopes so `AGENTS.md` is canonical and `CLAUDE.md` stays a one-line import adapter. | `/agents-md-convert` |
| **[context-audit](skills/context-audit)** | Audits instruction reach and the document skeleton, proposing a leaner context structure without stranding mandatory rules. | `/context-audit` |
| **[motion-design](skills/motion-design)** | Motion design pieces as a finished video (reels, promos, title sequences, logo stings, loops): one concept, one timeline driving picture and sound, scenes in the subject's own look, rendered frame-exact and checked for judder. | `/motion-design` |
| **[repo-cosplay](skills/repo-cosplay)** | Operates as a named repository from a session rooted elsewhere, loading that repository's own contract and gates. Explicit ask required. | `/repo-cosplay` |

In Codex, invoke the same skills through the `$` picker.

Each skill folder contains its `SKILL.md`; Excalidraw also carries setup notes
for its render-and-inspect pipeline.

## Install

### Claude Code

Add the repo as a marketplace, then install the plugin (ships every skill above):

```bash
/plugin marketplace add ikkeseb/skills
/plugin install ikkeseb-skills@ikkeseb
```

### Codex CLI

The same repo installs as a Codex plugin. It exposes only the Codex-supported
skills, the ones carrying an `agents/openai.yaml`: `agents-md-convert`,
`context-audit`, `drawio`, `excalidraw`, `handoff`, `history-audit`,
`html-brief`, `lingo`, `pretty-pdf`, `html-slides`, `html-showcase`,
`motion-design`, `repo-cosplay`.
`html-slides` and `html-showcase` need browser automation for their
screenshot QA; without it they deliver with an honest unverified list.
`html-brief`'s done check opens the page in a browser at two widths.
`motion-design` cannot render without Playwright and ffmpeg.
`drawio` degrades gracefully where the sandbox denies network
or exec. `excalidraw` uses the same dependency-free builder, validator, and
layout diagnostic in both harnesses, then requires an official Excalidraw
surface for native visual approval; without one it reports the artifact as
visually unverified. `context-audit` audits the target's effective instruction
reach across Claude Code and Codex, whichever harness runs it.

```bash
codex plugin marketplace add ikkeseb/skills
codex plugin add ikkeseb-skills@ikkeseb
```

Skills surface namespaced (`ikkeseb-skills:<name>`); invoke them through the
TUI's `$` skill picker. Newly installed or upgraded plugins load in the
*next* Codex session. To upgrade later:

```bash
codex plugin marketplace upgrade ikkeseb
codex plugin list   # verify the installed version
```

If you previously symlinked skills from this repo into `~/.agents/skills/`,
remove those symlinks before installing, otherwise the same skills load
twice.

## License

MIT — see [LICENSE](LICENSE).
