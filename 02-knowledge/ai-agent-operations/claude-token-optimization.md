# Claude Token Optimization (Never Hit a Limit Again)

Three layers, in order: **Quick Wins** (habits and cleanup), **System Upgrades** (tooling and model choice), **Nuclear Enhancements** (bigger structural changes).

## How Limits Work

| Term | Meaning |
|------|---------|
| Token | How much text the model must process |
| Model | Sets compute used per token (better model = more compute per token) |
| Compute budget | What your plan (Pro, Max) allots you. **Limits are about total compute, not just token count** |

**Formula:** `compute budget used = tokens consumed x model used`

Every fix below optimizes one of those two variables.

## Audit First

Run `/usage` in Claude Code. Check the "what's using your limits" section. Typical culprits:
- Large share of usage above 150K context.
- Heavy subagent usage.

---

# Part 1: Quick Wins (Reduce Tokens)

## 1. Fix Contextual Habits

Context grows with every message and raises token use. Habits:

| Habit | Action |
|-------|--------|
| Switching tasks | Run `/clear` or start a new chat |
| Work in focused blocks | Waiting too long loses the caching benefit (about a 90% cache discount) |
| Match effort to task | Lower effort = less compute. Desktop: bottom-right effort slider (low / medium / high) |
| Context about 60% full | Run `/compact` to compress into a summary (watch the circular indicator, bottom right) |
| Using terminal | Run `/statusline` to see context on screen |

## 2. Contextual Cleanup

Run `/context` in a fresh chat to see what preloads before you type anything (example: 58.8K tokens). That is your minimum cost for every conversation.

What to clean:
- **MCPs:** remove unused ones (`/mcp` lists them).
- **Skills:** names and descriptions load every session. Delete unused skills and shorten long descriptions.
- **CLAUDE.md:** reread on every message. A 4,000-token file means every conversation starts 4,000 tokens deep. Treat it as a **directory** telling Claude how to work in the project, not as documentation. Keep it **under 200 lines** (Anthropic docs guidance).

**Prompt: Clean up session start context**
```
Audit everything that pre-loads into my context at the start of a
session and help me cut it down. Three parts:

1. MCPs: list every connected MCP server and flag the
   ones I haven't used. Recommend which to remove.

2. Skills: list my skills and their descriptions. Flag unused
   ones to delete, and shorten any description longer than
   it needs to be.

3. CLAUDE.md: review it as a directory, not documentation.
   Trim it toward under 200 lines without losing how the
   system works. Show me the list with your recommendations
   before removing or editing anything.
```

## 3. Reduce Output Tokens

Output is a small share of usage, but an easy win.
- Add to CLAUDE.md: `Be concise with all of your responses.`
- Or install the **Caveman** plugin (Claude speaks tersely).

---

# Part 2: System Upgrades

## Upgrade 1: Compress Inputs Before Claude Sees Them

Claude reads whole files by default (e.g., a 10-page report when you changed page one). Anthropic docs recommend offloading processing to **hooks and skills**.

**RTK** (free, open source) compresses command output with deterministic logic: removes repeated text, boilerplate, and formatting noise before Claude reads it.
- Example: about 15,000 tokens drops to about 1,800.
- Author's test: 92% saved across 13 commands. RTK claims 60-90%. Results vary by task.
- Works for technical and non-technical tasks.

**Prompt: Set up RTK** (paste the RTK repo link with it)
```
Set Up RTK on my Project so it runs automatically
in the background.
```

## Upgrade 2: Subagents and Skills on the Minimum Viable Model

**Principle:** if a task could be done by AI a year ago, it does not need a frontier model. Using Haiku instead of a frontier model can save about 90% of compute on that task.

- **Grunt work** (scrape, summarize, classify, fetch, format): cheap model (Haiku).
- **Judgment work** (synthesize, decide, judge): keep the top model.
- Analogy: the partner leads the case; junior lawyers do the grunt work.

Set it in the skill's frontmatter with two variables: `model` and `context`. `context: fork` runs the skill in a fresh thread, so it carries no conversation context.

**Frontmatter decision table**

| Needs conversation context? | Needs frontier brain? | Frontmatter |
|---|---|---|
| No | No | `context: fork` + `model: haiku` (full win) |
| Yes | No | `model: haiku` only (cheap, keeps the thread) |
| No | Yes | `context: fork` only (hygiene, keeps quality) |
| Yes | Yes | Neither; that is main-thread work |

**Prompt: Find Minimum Viable Model**
```
Find the Minimum Viable Model for every skill in
.claude/skills/ and subagent in .claude/agents/

Grunt work (scrape, summarize, classify, fetch,
format) -> model: haiku.

Judgment work (synthesize, decide, judge) -> keep
the top model.

Return a table: file -> recommended change.
Don't change anything yet.
```

## Upgrade 3: Script-Driven Skills

Use AI for **judgment**, scripts for everything repeatable. Scripts run the same way every time, cost zero tokens, and never hallucinate. This improves quality, consistency, and speed.

**Prompt: Enhance skills to leverage scripts**
```
Analyze my project and identify and
steps in my existing skills that can be
programmatic scripts. Share those skills
as well as how you'd migrate them to
script optimized skills.

Review my entire conversation history to
identify any addition skills I should create.
```

---

# Part 3: Nuclear Enhancements (do in this order)

## Nuclear 1: Route Token-Heavy Work to Codex

Harness matters, not just model. On some tasks Codex uses about 4x fewer tokens than Claude: Claude is thorough (rereads, verifies, thinks first); Codex is surgical (get in, edit, get out). Use both subscriptions for two budgets and more total capacity.

Use the **Codex plugin for Claude Code**. Commands it adds:
- `/codex:review`: normal read-only review
- `/codex:adversarial-review`: steerable challenge review
- `/codex:rescue`, `/codex:transfer`, `/codex:status`, `/codex:result`, `/codex:cancel`: delegate work, hand off sessions, manage background jobs

**Prompt: Intertwine Codex and Claude Code**
```
Install the Codex plugin for Claude Code. Then add
a rule to my CLAUDE.md: hand any token-heavy
execution task to Codex instead of running it here —
bulk file edits, well-specced builds, and bugs still
failing after 2 tries. Show me the diff before writing.
```

## Nuclear 2: Images Instead of Text

Claude processes images at a different rate than text. Example: a page of 10,000+ text tokens as an image costs about 3,000-4,000 tokens (claimed 60-70% reduction). Tool: **pxpipe** (open source, GitHub).

Trade-offs: text may not be read perfectly; Anthropic could patch this. Status: **keep an eye on it**, not a core move.

## Nuclear 3: Swap the Engine Entirely

Claude Code is the harness; the model behind it can be swapped via environment variables (default is Claude models). Options: **Z.ai GLM** and **DeepSeek** plans, which may offer more capacity per dollar.

Trade-offs: slightly weaker models; data privacy concerns (DeepSeek is a Chinese model). Worth it if most of your work does not need a frontier model.

**Prompt: Swap out Claude models in Claude Code**
```
I want to swap the model behind Claude Code for a
cheaper backend and maybe eject Anthropic entirely.

1. Search for current Claude Code-compatible plans
   (Z.ai GLM, DeepSeek, and any newer ones) —
   offers change constantly, so find what's live today.

2. Compare compute per dollar and model quality
   against my current Claude plan.

3. Build an implementation plan: the exact
   ANTHROPIC_BASE_URL setup, which tasks
   tolerate a weaker model, and which stay on Claude.
```

## Nuclear 4: Run Your Own Model Locally

| Pros | Cons |
|------|------|
| Effectively limitless tokens (you pay for power) | Top open-source models need $10,000+ of hardware |
| You own your data (nothing exposed externally) | No frontier models available locally; lower quality |
| You own the whole stack | You must set up and manage the hardware |

Verdict: know it exists, **do not buy hardware yet**. Likely worthwhile as hardware and open models improve.

---

# Speed-Run Checklist

**Quick wins**
- [ ] `/clear` on every task switch
- [ ] Work in focused blocks (keep the cache discount)
- [ ] Match effort to the task
- [ ] `/compact` at about 60% context
- [ ] Run the cleanup prompt: remove unused MCPs, archive unused skills, shorten descriptions, keep CLAUDE.md as a directory under 200 lines
- [ ] Add "be concise" to CLAUDE.md (or use Caveman)

**System upgrades**
- [ ] Install RTK (60-90% fewer input tokens)
- [ ] Put grunt-work skills on the minimum viable model
- [ ] Turn repeatable steps into scripts inside skills

**Nuclear enhancements**
- [ ] Route token-heavy execution to Codex via the plugin
- [ ] Watch images-instead-of-text
- [ ] Swap the engine (GLM or DeepSeek) if most work does not need a frontier model
- [ ] Local models: know they exist, hold off on hardware

## Links

| Tool | URL |
|------|-----|
| Caveman plugin | https://github.com/juliusbrussee/caveman |
| RTK | https://github.com/rtk-ai/rtk |
| Codex plugin | https://github.com/openai/codex-plugin-cc (link truncated in the screenshot; verify on GitHub) |
| pxpipe | https://github.com/teamchong/pxpipe |

## Prompt Index

| Prompt | Section |
|--------|---------|
| Clean up session start context | Quick Win 2 |
| Set up RTK | Upgrade 1 |
| Find Minimum Viable Model | Upgrade 2 |
| Enhance skills to leverage scripts | Upgrade 3 |
| Intertwine Codex and Claude Code | Nuclear 1 |
| Swap out Claude models in Claude Code | Nuclear 3 |
