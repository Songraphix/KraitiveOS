# Training: Build Your Personal Brand Vault

A step-by-step course for building a vault that lets AI write posts that sound like you. You are building your own first. Once it works for you, the same method works for clients.

Your vault lives at `03-projects/brands/kraitiveson/personal-brand-vault/`. This file teaches the method. The vault is where you do the work.

---

## Lesson 1. How the system works

A brand vault is a set of files that answer four questions for the AI:

| Question | File | What happens without it |
| --- | --- | --- |
| What is true about you? | Story Bible | The AI invents stories, numbers and clients. |
| How do you sound? | Voice Guide | Every post sounds like every other LinkedIn coach. |
| What must never appear? | Anti-AI Checklist | Posts fill up with "Here's the truth" and "It's not X, it's Y". |
| What are you building and for whom? | Brand Bible | Posts are well written but point nowhere. |

Then three working files turn those answers into posts:

| File | Job |
| --- | --- |
| LinkedIn Playbook | The shapes a post can take: structures, hooks, lengths, closings. |
| Claude Project Instructions | Tells Claude to read the four files and follow a fixed process every time. |
| QA and Weekly Review | Checks every post before it goes out, and turns your edits into new rules. |

The loop that makes it get better:

```
You talk  ->  Story Bible + Voice Guide  ->  Claude drafts  ->  You edit
   ^                                                               |
   |_____________  your edits become new rules  __________________|
```

The vault is never "done". Every edit you make to a draft teaches it something. That is why the correction log matters more than any single file.

### What Derrick's writer got right (study this)

Open `example-derrick-abaitey/` next to this file. Four things make it strong:

1. **Facts are tagged.** Every fact says where it came from: [confirmed], [from project brief] or [to collect]. The AI may only use confirmed facts. This one rule stops most made-up content.
2. **Voice comes from speech, not old posts.** The writer said it plainly: the old archive is for topics, never for wording. Voice notes are the real source because nobody performs in a casual voice note.
3. **Anti-AI rules have numbers.** Not "avoid AI phrasing" but "zero em dashes, hook lines of 62 characters or fewer, three emojis at most". Rules you can count are rules you can check.
4. **Edits feed back.** Every rejected post adds a rule. The system learns from the approver.

### What it was missing (your version fixes this)

- **No brand file.** It knows Derrick's story and voice but has no file for positioning, audience or offers. Your vault adds a Brand Bible.
- **No beliefs section.** Strong LinkedIn voices have opinions. Your Story Bible adds a section for what you believe and what you disagree with.
- **The lint script was referenced but not included.** It mentions "file 07" several times, but that file was not in the set. Your vault includes a working one at `tools/ai_lint.py`.
- **Style evidence came from Facebook.** The writer admitted LinkedIn was untested. Your playbook treats every format as a test until your own numbers say otherwise.

---

## Lesson 2. Your real voice is in your mouth, not your old posts

This is the most important lesson.

Your past LinkedIn posts started as your voice notes, then AI drafted them. So the posts carry the AI's habits, not yours. If we feed them back in as "Joseph's voice", the AI learns to copy itself.

**Rule:** Old posts are for topics and ideas only. Voice comes from raw speech.

### Homework 2A: Rescue your old voice notes

1. Find the original voice notes behind your old posts. Check WhatsApp, your phone's voice recorder, Telegram, or wherever you recorded them.
2. Find the raw transcripts, the text before AI turned it into a post. These are gold.
3. Save each one, unedited, in `personal-brand-vault/voice-samples/transcripts/`.
4. Save the finished posts in `voice-samples/past-posts/`. Mark them clearly as AI-assisted.

**Do not let AI clean the transcripts.** The "ehm", the repeats, the Pidgin, the way you circle back to a point: that is your voice. Cleaning it removes the exact thing we need.

### Homework 2B: Record the interview sessions

Use `voice-note-interview-guide.md`. Six sessions, about 15 minutes each. Talk like you are explaining to a friend, not presenting to a panel.

**Done when:** you have at least 90 minutes of raw speech transcribed and saved. More is better. Derrick's writer asked for 10 transcripts of 20 minutes each. Aim for that over time.

---

## Lesson 3. Build your Story Bible

The Story Bible is the only source of facts. If a fact is not in it, the AI cannot use it.

### How to fill it

1. Open `01-story-bible.md` in your vault. It is already pre-filled with what this workspace knows about you, tagged [from notes]. Those still need your confirmation.
2. Give Claude your interview transcripts with this prompt:

```
Read these interview transcripts. Fill in my Story Bible (01-story-bible.md).

Rules:
- Use only what I said in the transcripts. Do not add or guess.
- Tag each fact [confirmed] if I said it clearly.
- Keep my exact words in quotes wherever you can.
- If two things I said conflict, list both under "Conflicts to resolve".
- For each story, fill: the scene, what happened, the lesson, who can be named.
- List any story that needs more detail under "Follow-up questions".
```

3. Read every line. Change any tag that is wrong. Answer the follow-up questions in a new voice note.

### The tags

| Tag | Meaning | Can the AI use it? |
| --- | --- | --- |
| [confirmed] | You said it or approved it | Yes |
| [from notes] | Found in older workspace notes, not checked with you yet | No, it goes under "Verify" |
| [to collect] | Missing | No |
| [private] | True, but not for posts | Never |

**Done when:** your snapshot, at least five stories and at least five beliefs are tagged [confirmed].

---

## Lesson 4. Extract your voice

Now we turn your speech into rules.

### Homework 4: Run the voice analysis

Give Claude all your transcripts with this prompt:

```
These are raw transcripts of me talking. Analyze how I speak. Do not judge it or improve it.

List:
1. Words and phrases I use often (with counts)
2. How I open when I start explaining something
3. How I move from a story to a point
4. How long my sentences usually run
5. Local expressions, Pidgin or Twi I really use, and when
6. How I explain hard ideas (examples? comparisons? questions?)
7. Things I never say that LinkedIn writers often say
8. Three short passages that sound most like me

Quote me for every item. If something appears only once, say so.
```

Then paste the useful findings into section 3 of `02-voice-guide.md`. Keep the quotes. They teach the AI more than any description.

**Test:** read your Voice Guide out loud. If a friend who knows you would say "that's you", it is working.

---

## Lesson 5. Set your Anti-AI rules

Open `03-anti-ai-checklist.md`. It lists the habits that make posts sound machine-made, with a fix for each.

1. Read it once. You will start seeing these patterns everywhere on LinkedIn.
2. Save three of your old AI-assisted posts as `.txt` files in `voice-samples/past-posts/`, then run the lint script on each from inside the vault folder:

```bash
cd ~/Documents/KraitiveOS/03-projects/brands/kraitiveson/personal-brand-vault
```

```bash
python3 tools/ai_lint.py voice-samples/past-posts/post-01.txt
```

3. Note the score. That is your baseline. New posts must beat it.
4. If a line is flagged but you really say it (check your transcripts), add it to the "Allowed for Joseph" section with the transcript as proof. If you cannot find proof, the rule stays.

---

## Lesson 6. Lock your brand decisions

Your workspace has several brand files written at different times. They do not fully agree. The AI cannot pick for you, and it should not.

Open `04-brand-bible.md`. Section 6 lists every conflict found. Decide each one. Write your choice and the date. One clear answer beats three good options.

**Done when:** every row in "Decisions to make" has an answer.

---

## Lesson 7. Choose your LinkedIn formats

Open `05-linkedin-playbook.md`. It gives you structures, hook types and post types.

Pick **three post types** to start. Not seven. Test them for four weeks, then keep what works. Fewer formats done well teach you more than many formats done once.

---

## Lesson 8. Set up the Claude Project and test it

1. Create a Claude Project called "Joseph Ghostwriter" or similar.
2. Paste Part A of `06-claude-project-instructions.md` into the description and Part B into the instructions.
3. Upload as knowledge files: Story Bible, Voice Guide, Anti-AI Checklist, Brand Bible, LinkedIn Playbook, and `voice-samples/approved-posts.md` once it has posts in it.
4. Do not upload the old AI-assisted posts.

### Run three test prompts

1. Send a raw voice note transcript and say "Turn this into a post."
2. Ask for a post on a topic, with no story given. It should ask you for a story or list facts under "Verify", not make one up.
3. Ask for a post that needs a number you never gave. It should refuse to invent it.

If test 2 or 3 invents anything, tighten the instructions before you post a single thing.

---

## Lesson 9. The weekly loop

Every post goes through this:

1. **Talk.** Send a voice note. Raw speech beats a typed brief every time.
2. **Draft.** Claude returns hooks, the post, facts to verify and an anti-AI audit.
3. **Check.** Run the lint script. Read it aloud. Use the QA checklist in `07-qa-and-weekly-review.md`.
4. **Edit and log.** Every change you make, write one line in the correction log: what was wrong, and the rule it creates.
5. **Approve.** Save the final post in `approved-posts.md`. This file becomes your best voice source over time.

You are both the writer and the approver. That makes the correction log more important, not less. It is the only record of your taste.

Every Monday, do the weekly review in file 07. Every month, turn the correction log into new rules in files 02 and 03.

---

## Your timeline

| Week | Work | Done when |
| --- | --- | --- |
| 1 | Lesson 2: rescue old voice notes, record six sessions | 90+ minutes of raw transcripts saved |
| 2 | Lessons 3 to 6: Story Bible, voice analysis, brand decisions | Snapshot, 5 stories, 5 beliefs confirmed; brand conflicts decided |
| 3 | Lessons 7 and 8: pick formats, set up the project, run tests | Three tests pass |
| 4 onward | Lesson 9: post, edit, log, review | Correction log grows every week |

---

## One last thing

You serve experts who want to build a brand around what they know. This vault is exactly that, done for one person. Once yours works, you have a process you have lived through, real before-and-after posts and a set of templates. Document what you learn as you go. It may become your strongest case study.
