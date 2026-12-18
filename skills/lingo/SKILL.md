---
name: lingo
description: "Show the user how their own messages in this session read to an agent, so they learn to say what they mean with fewer misreads, invoked only by the user typing /lingo (Codex: $lingo), optionally with text to look at. Not for editing documents or general writing advice."
---

# Lingo

Run only when the user typed `/lingo` or `$lingo`; loaded any other way, carry on with their request and say nothing about their wording.

The user wants to learn how their messages land with an agent. Look at the user's own messages in this session, or at the text they give after the command, and show where their words left the agent guessing. A mirror, not a style guide: evidence only from what is there, no generic writing advice. Where the context was compacted, the early messages are a summary: say so, and quote only words you can see.

## What to look for

Only what cost the agent something: a wrong guess, a question back, work redone or held up.

- A message that does not say whether it is an order, a question or thinking aloud ("maybe fine too", "could be worth a try").
- A pointer with no anchor ("see my answer", "that one too"), most often a reply on one surface about something on another.
- Several things in one message with different weight (a decision, a wish, an aside) and nothing telling them apart.
- No word on what done looks like, where the agent had to guess it.

Check each against what the agent actually did with it in this session or the pasted exchange. A loose message the agent read right cost nothing. Where no agent reply is there to check, say what an agent would have to guess and mark it as your reading; never invent an outcome.

## What to leave alone

Slang, loanwords, mixed languages, lower case, typos, abbreviations and stream of consciousness stay as they are, in rewrites too: a ramble often carries the reason behind an ask, which helps. Change only what left the meaning open, and never nudge the user's voice toward formal.

## Reply

In the user's language, short:

- At most three findings, the costliest first. Each: the user's words quoted, what they left open, what the agent did with them, and a rewrite in the user's own casual voice, no longer than it needs to be.
- One line on what worked in their messages.
- One short observation about the language itself, only when there is a real one.
- Where it fits, one cheap habit, such as ending a ramble with what they want out of it.

If nothing cost the agent anything, say so and name what worked, in one line, and stop.
