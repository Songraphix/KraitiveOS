# Anti-AI Checklist (version 1)

Rule zero: if a line sounds AI, it comes out. A line appearing in an older post is not a reason to keep it.

A post passes only when `tools/ai_lint.py` exits clean, the human test in section F passes, and Joseph approves it.

---

## A. Sentence shapes

| # | Pattern | Looks like | Fix |
| --- | --- | --- | --- |
| A1 | The flip | "It's not a logo, it's a feeling." "Not because X, but because Y." | Say Y. Delete X. |
| A2 | No X. No Y. Just Z. | "No fluff. No theory. Just results." | One concrete sentence. |
| A3 | "That's the ..." wrap-up | "That's the difference." "That's when it clicked." | Delete. Add the fact instead. |
| A4 | Three lines starting with the same word | "Start posting. Start sharing. Start showing up." | Keep the one action that matters. Add a detail. |
| A5 | Fragment starting with "Because" | "Because it doesn't." | Join to the sentence before, or cut. |
| A6 | Two questions in a row | "Why does this matter? Who wins?" | Keep one, or none. |
| A7 | A question answered at once | "The result?" "The lesson?" | State the point. |
| A8 | Lists of three for rhythm | "clarity, trust, and growth" | Use the real number of items. Two or four are fine. |

## B. Setup and pivot lines

Cut any line that announces a point instead of making it.

- "Here's the truth" "Here's the thing" "Here's what most people miss"
- "The truth is" "The real issue" "The hard truth"
- "Let me explain" "Let's break this down" "Let's dive in"
- "Read that again" "So ask yourself" "Let that sink in"

Fix: delete the line and start with the point.

## C. Words

| # | Pattern | Fix |
| --- | --- | --- |
| C1 | Hype words: game-changer, unlock, transform, journey, leverage, empower, elevate, powerful, ultimate, breakthrough, level up, secret, proven, seamless, cutting-edge | Say what happened in plain words. |
| C2 | Filler: just, really, truly, genuinely, actually, simply, literally, very | Cut the word. |
| C3 | Absolutes: always, never, everyone, nobody, every single, impossible, guaranteed, 100% | Give the real case. |
| C4 | Telling the reader how to feel: "This hit me hard." "It clicked." "I was humbled." | Show what happened and what you did next. |
| C5 | AI connectors: moreover, furthermore, additionally, ultimately, essentially, in today's world, whether you're, not only ... but also, delve, landscape, navigate, realm, tapestry | Delete or use "and", "so", "but". |
| C6 | Poster lines: "Your brand is your story." "Consistency is key." "Build in silence." | Delete. Say something only Joseph could say, with a fact. |

## D. Format

| # | Pattern | Rule |
| --- | --- | --- |
| D1 | Em dash or en dash | None anywhere. Use a full stop or a comma. |
| D2 | All-caps words | None, except names and acronyms (GCTU, KNUST, AI, CEO, KS). |
| D3 | Emojis | Three at most, each doing a job. No 👇 after a hook. |
| D4 | Unicode bold or italic letters | Never. |
| D5 | Hook lines | Two lines, each about 62 characters or fewer. |
| D6 | Hashtags | Three at most, at the very end. |

## E. Content

| # | Pattern | Fix |
| --- | --- | --- |
| E1 | A number, name, client, date or story not in the Story Bible or the request | Remove it or list it under "Verify". |
| E2 | A lesson that fits any brand coach on LinkedIn | Add a place, a project, a name, or delete. |
| E3 | A closing line that restates the post | Delete. End on the question or call to action. |
| E4 | Praise for the reader or for Joseph | Delete. |
| E5 | A big statistic with no source ("80% of brands fail") | Delete, or cite a real source. |
| E6 | A title or result Joseph cannot back with work he can show | Delete. |

---

## F. The human test

1. Read it aloud. If you would not say a line to one person across a table, change it.
2. For each paragraph, ask: what is the fact here? No fact, no paragraph.
3. Cover the name. Could any brand coach have posted this? If yes, rewrite it with Joseph's own details.
4. Count lines that tell you something and lines that only make you feel something. The first number must be bigger.

---

## G. Allowed for Joseph

A pattern can move here only if a transcript proves Joseph really says it. Write the quote and the transcript file.

| Pattern | Proof (quote and file) | Date added |
| --- | --- | --- |
| | | |

---

## H. How to run the check

1. Save the draft as a `.txt` file.
2. From the vault folder, run `python3 tools/ai_lint.py draft.txt --min 150 --max 250`
3. Fix every line it prints. Run it again until it exits clean.
4. Do the human test in section F.
5. Log any new habit in section I.

No terminal? Paste the draft into the Claude Project with this prompt:

```
Check this draft against the Anti-AI Checklist, sections A to E.

1. List every match with the rule number and the exact line.
2. Rewrite or delete each one. Do not keep a line because it sounds like my older posts.
3. Return the cleaned post only after the list.
4. Count: hook line lengths in characters, total words, dashes, all-caps words, emojis.
5. If any count breaks a rule, fix it and count again.
```

---

## I. New habits log

When you spot a pattern that sounds AI and is not listed, add a row. Then add it to the lint script.

| Date | Pattern | Example | Added to lint? | Added by |
| --- | --- | --- | --- | --- |
| | | | | |
