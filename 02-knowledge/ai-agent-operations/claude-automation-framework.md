# Claude Automation Framework (6 Steps)

Purpose: a repeatable process to automate anything with Claude. Works for any setup; the principles are universal.

## Minimum Viable Stack

Every automation has three parts:

| Part | Role | Tool used |
|------|------|-----------|
| Trigger | What makes it run | Claude Routines |
| Logic | What it does | Claude Skills |
| Monitoring | Where you see results and fix issues | Claude desktop app |

Rule: skip complex setups (Hermes, OpenClaw, Mac Mini) unless truly needed. Monitoring and maintenance are the real cost.

Running example: a **Daily Brief** (reads email + Slack, summarizes what was missed, adds a quote, emails the result, runs daily).

---

## Step 1: Automation Spike

**Goal:** build the fastest, ugliest end-to-end version to prove it is possible and to expose blockers early.

**Why**
- Confirms no technical blocker exists before you polish anything.
- Gives a quick win and momentum.
- Saves time. Do not polish part one only to find part two is impossible.

**How**
1. List every piece needed. Daily Brief pieces: read email and Slack history, summarize, add quote, send email, run daily.
2. Ask Claude if it is possible in your setup, then actually build it. Do not trust "yes" alone. (Example: sending email through Claude was not possible until a recent update.)
3. Connect the needed connectors (Plus > Add connectors) and run once.

**Prompt: Build out spike from idea**
```
Here's an automation I want to build:
[YOUR AUTOMATION IDEA]

Before I build anything, tell me what it takes to spike this —
the fastest, ugliest version that runs end to end once.

Give me the steps start to finish, the apps and connectors I
need to set up first, and anything that would block the run.

Don't build it yet. I just want to know what's needed to see
it work once.
```

---

## Step 2: Make Results Transferable (Skill-Driven Automations)

**Goal:** move the spike into Routines in a way that is cheap, consistent, and easy to maintain.

**Ways to take the spike into a Routine**

| # | Option | Verdict | Why |
|---|--------|---------|-----|
| 1 | Paste the original creation prompt | Bad | Rediscovers the process each run: slower, more tokens, inconsistent |
| 2 | Ask Claude for a reusable prompt | Weak | Hard to update; copy-paste back and forth |
| 3 | Create a skill and reference it in the routine | Best | Update the skill and the routine updates automatically |

**Rule (non-negotiable): skill-driven automations.**

**How**
1. In the chat where the spike worked, ask Claude to create a skill from the conversation (e.g., `/daily-brief`).
2. In the Routine, just reference the skill: `/daily-brief`.
3. To improve it later: run the brief in chat, give feedback, then say "update the skill to reflect this change." Do not touch the routine.

**Principle:** maintenance effort is the most important variable when scaling automations.

---

## Step 3: When, How Often, and Where to Run

### When
- Run when you will get the most **value**, not when it seems obvious.
- Think impact, not output. Same email, different impact depending on timing.
- Example: a morning brief gets lost in a busy morning; a night-before brief may work better.

### How often
- Lowest frequency possible. Less is more.
- Fewer runs save time, tokens, and usage limits, and avoid alert overload.

### Where
- Default: **stay local**. The cloud adds untested variables ("worked on my machine").

**Stay local when:**
- It touches files on your machine.
- It uses apps you are already logged into.
- You are still calibrating it.
- A missed run costs you nothing.

**Go cloud when:**
- You cannot miss a run (local needs your machine awake).
- It runs when you are not at your desk (overnight, weekends, traveling).
- It must react to something, not a clock (inbound email, form, webhook).
- Someone other than you needs it to fire (team automations, shared triggers).
- It runs long (longer than you would leave a laptop open).

If the cost of a miss is high, test it and move it to the cloud.

---

## Step 4: Four Ways to Enhance an Automation

Start simple, then improve in this order: **Calibrate, Add features, Adjust output format, Enhance system design.**

### 4.1 Calibrate
Run the skill locally and iterate with Claude until the output is right. Add a Gotchas section so mistakes are not repeated. This step usually needs the most work.

**Prompt: Calibrate skills and add Gotchas**
```
Run /daily-brief now and show me the output
before you send anything.

I'm going to give you feedback until it's right.
When I say it's right, update the skill to match.

Then add a Gotchas section to the skill: every
mistake you made this round and the rule that
prevents it next time.
```

### 4.2 Create net new features
- Use voice mode to describe the feature. Example: "I want this skill to also review my calendar. Tell me how we can do that and what I need to do, if anything."
- You may need new connections.
- Shortcut: plugins or MCP connections add capability without building from scratch (e.g., the buildpartner.ai plugin's `/expert-advice` skill to bring in expert perspectives).

### 4.3 Adjust output format
Formats to try:
- **Text** (default)
- **HTML file:** "Adjust this skill so the output is an HTML file."
- **Artifact:** "Create an artifact with this daily brief." Produces a shareable URL for you or teammates.

### 4.4 Enhance system design
Two complementary patterns.

**Self-correcting (validation loop):** the system checks its own work and fixes it. Requires something measurable to validate against.

**Prompt: Add a validation loop to /daily-brief**
```
Before it finishes, it has to check its own work
against something measurable: every source was
actually pulled, the summary covers all of them,
and the email sent.

If a check fails, fix it and re-run that step.
Don't tell me it's done until every check passes.
```

**Self-breaking (hard stop):** loops must have a maximum, or they can burn all your tokens without finishing.

**Prompt: Add a hard stop to every loop**
```
Add a hard stop to every loop in my automation skills.

Each loop gets a maximum number of tries, written
into the skill. When it hits the max, it stops and tells
me which check was still failing and what it tried.

No loop runs without a stated maximum.
```

**Self-breaking (fail fast on connections):** check dependencies before doing any work. If a connection is down, stop immediately and say how to fix it. Example: with Slack disconnected, an unprotected brief keeps running and wastes tokens; a protected one stops right away.

**Prompt: Check automation skills and establish clear breaking rules**
```
Go through every automation skill I have.

For each one, list the connections it depends on.
Then add a check at the very top of the skill: if any
connection is missing or broken, stop the run
immediately and send me one message naming
what broke and how to fix it.

It should never start work it can't finish.
```

---

## Step 5: Set Up Your System to Scale

**Goal:** reduce maintenance so automations do not become a full-time job. Do three things.

### 5.1 Avoid whack-a-mole
Problem: the same bug (e.g., a Slack message failure) must be fixed separately in every automation.
Fix: pull repeated steps into **reusable utility skills** (like reusable functions in code). Example: `daily-brief` and `monthly-overview` both call a shared `slack-message` skill. Fix once, fixed everywhere.

**Prompt: Review system to identify reusable skills**
```
Look at all of my automation skills as one system.

Find the steps that repeat across them — sending a
Slack message, sending an email, formatting a
summary — and tell me which ones should be pulled
out into their own reusable skill.

Show me the list before you change anything. I want
to fix a problem once and have it fixed everywhere.
```

### 5.2 Consolidate notifications
Send all automation updates to one place you already check (Slack, email, Telegram, WhatsApp). Pick one and stick with it.

### 5.3 Make AI communicate explicitly
Require real counts and names in every run report. This prevents **green light drift**: AI reports success when it did not actually do the work.

| Vague | Explicit |
|-------|----------|
| "I ran the Daily Brief" | "I analyzed 41 of 41 emails from austin@gmail.com, analyzed 200 Slack messages, and 10 calendar events." |

Check tip: if it says "1 of 1 emails" and you got dozens, something is broken.

**Prompt: How to avoid green light drift**
```
Update every automation skill to end with an explicit
account of what it actually did.

Real counts and real names, not "done": how many
emails out of how many, which inbox, how many Slack
messages, how many calendar events.

If it couldn't reach a source, say that instead of
skipping it quietly.
```

---

## Step 6: Decide What to Automate

Ask whether the task is one of two types:

| Type | Definition |
|------|-----------|
| **Constraint-driven** | Fixes a bottleneck in your day-to-day |
| **Enhancement** | Improves your ability to provide value, or enhances the value you provide |

If it fits neither, **do not build it.** People who automate everything end up with nothing useful.

**Prune regularly.** The world changes and automations go stale. Keep high signal, low noise.

**Example automations**
- **Weekly Twitter digest:** deleted Twitter, now a Friday HTML file with the most important tweets and stories. Removes a time sink and improves quality.
- **Weekly sync-all-data routine:** pulls YouTube, email, meeting notes, and Slack, analyzes them, and ingests the important parts into a Claude project so the team works from current information.

---

## Quick Reference

| Step | Action | Key rule |
|------|--------|----------|
| 1 | Spike | Ugly end-to-end first; verify it actually works |
| 2 | Make transferable | Skill referenced by the routine |
| 3 | Schedule | Value-timed, lowest frequency, local by default |
| 4 | Enhance | Calibrate, features, format, self-correct and self-break |
| 5 | Scale | Utility skills, one notification channel, explicit reports |
| 6 | Choose | Constraint or enhancement only; prune often |

## Prompt Index

| Prompt | Step |
|--------|------|
| Build out spike from idea | 1 |
| Calibrate skills and add Gotchas | 4.1 |
| Add a validation loop to /daily-brief | 4.4 |
| Add a hard stop to every loop | 4.4 |
| Check automation skills and establish clear breaking rules | 4.4 |
| Review system to identify reusable skills | 5.1 |
| How to avoid green light drift | 5.3 |
