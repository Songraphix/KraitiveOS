# The AI Agent Playbook

Source: Open Residency podcast with Remy (AI with Remy). Principles are model-agnostic and built to last.

---

## 1. The Big Shift: Chat to Agents

| | Chat | Agent |
|---|---|---|
| Mental model | Question to answer | Goal to result |
| Who does the work | You | The agent |
| Analogy | A brilliant consultant | A brilliant hire working in-house |

- Chat is still fine for small questions (can I pay with Apple Pay on the subway?).
- Any meaningful work goes to an agent.
- People using agents report 5-10x productivity. The gap between agent users and chat users is widening.
- "Agent" comes from "agency": the ability to act.

**Example (old vs new)**
- Old: copy a brief from Notion into ChatGPT, paste output into Klaviyo, content calendar, and Ads Manager by hand.
- New: "Kick off the Christmas in July campaign." The agent reads the brief, pulls Shopify images, follows brand guidelines, writes emails and ads, and sets drafts up in Klaviyo and Ads Manager. You pick favorites and approve.

---

## 2. How an Agent Works: Observe, Think, Act

The agent runs a loop until the goal is met:

1. **Observe:** look at the situation.
2. **Think:** decide the next step.
3. **Act:** do it.

Then repeat, often 20-30 times, until done.

**Define "done" clearly.** Vague goals give subjective results. "Research the top 10 business podcasts in a 10-page deck" stops only when it has 10 podcasts in a deck.

**Agent harness:** the app that runs the loop (Claude Code, Claude Cowork, Codex, Manus, Perplexity Computer). Think of them as different cars. Learn to drive once and you can use any of them.

**"I built an agent" usually means "I tuned an agent."** You do not build the loop. You tune four levers:

| Loop step | Lever | What it is |
|---|---|---|
| Observe | Context | Information you give it |
| Observe | Skills | Processes it can follow |
| Think | Model | The LLM brain |
| Act | Tools | What it can use |

A well-tuned Volvo can beat a Lamborghini. Setup matters more than which model you pick.

---

## 3. Onboard Your Agent Like an Employee

An agent is a very capable stranger. It is useless until it has:

1. **Context:** knows you and your business.
2. **Tools:** can do the work (email, browser, apps).
3. **Skills:** knows how you like things done (your SOPs).

---

## 4. Context

### What to write
Create markdown (`.md`) files for:
- About me (story, role, what you do)
- Business info
- Offer catalog (services, prices, upsells)
- Ideal customer profile
- Brand voice
- Values and preferences

### Why markdown
- Plain text with simple formatting (headings, bullets, bold).
- Agents read it easily. PDFs are harder to extract and cost more.
- Notion and ClickUp docs are already markdown-style.

### Own your context
- Chat tools keep a hidden memory file you cannot see or control. It can leak unrelated details into your work.
- Your own files are assets you control and can take to any harness.

### How to build the files fast
- Open a chat, list the files you want, and say: "Interview me to extract the information."
- Talk through answers with voice-to-text (Whisper Flow). Remy spent about 3 hours.
- **Read every line.** One wrong line in your customer profile (e.g., wrong pain point) skews all marketing copy.
- Keep files objective and lean.

### The CLAUDE.md file (agents.md in other tools)
- Auto-loaded at the start of every session. It is your "north star" file.
- Put a short overview of who you are and what you do.
- Point it to your other files: "Everything about me lives in the context folder. Read the relevant files before any task. If the answer is not there, ask me."

**Test:** In an empty folder, "Who am I?" returns nothing. With CLAUDE.md, it answers instantly.

### Memory file
- Create `memory.md` and tell the agent: "When I correct you, write the lesson here. Check it before every task."
- Many harnesses now have built-in memory, but you do not own it. A file you own travels with you.
- Do a "spring clean" every few months: ask the agent to remove contradictions.
- Tip: tagging a file with `@` loads it directly, with no search loop.

### Watch your context window
- Run `/context` to see how full the session is.
- Fresh sessions already use some space (context + skill names).
- Long sessions suffer "context rot": the agent forgets or hallucinates.
- Bloated files waste space. Keep them lean and high-density.

---

## 5. Tools (MCP Connectors)

**MCP (Model Context Protocol)** is a translator between your agent and third-party tools. It replaces heavy custom development.

**How to connect (Claude desktop):** Customize > Connectors > Browse > Plus > one-click login.

**Custom connector** (for tools not listed): Plus > Add custom connector > name it > paste the tool's MCP server URL (found in the tool's settings).

**Permissions:** Set each action to "needs approval" or "always allow."

**Why it matters**
- Remy does his full workday inside the agent and rarely opens front-end apps.
- He will not buy software that has no MCP.
- Idea: build products as MCPs that plug into Claude, instead of standalone apps.

### The starter tool stack

| Tool | What it does |
|---|---|
| **Apify** | Marketplace of thousands of scrapers (Instagram, YouTube transcripts, Reddit, LinkedIn, Google Maps, leads) |
| **Firecrawl** | Reads and scrapes whole pages (not just search). Enables CRO audits, branding extraction, ad library scraping |
| **Composio** | One bridge to thousands of tools. Supports multiple accounts (e.g., 3 Gmails). Connect tools once and reuse in any harness |
| **Chrome DevTools MCP** | Agent opens its own fresh browser to check its work or fill forms. No saved logins |
| **Playwriter** | Agent controls your current browser, so logins carry over |
| **Higgsfield** | Image and video generation through one MCP (access to Google, OpenAI, and other models). Claude cannot generate images by default |

Also mentioned: Beehive (newsletter data), ClickUp, Notion, Meta Ads connector, 1Password (risky; Touch ID approval helps).

### Security approach
- Weigh risk against productivity gain.
- Start with **read-only** access (read emails, cannot send). Increase as trust builds.
- Safer defaults: draft only, stop before the final click.
- Be most careful with anything tied to payments.
- Separate issue: enterprise concern about sensitive IP passing through a model provider.

---

## 6. Skills

**Skills are SOPs for AI.** The same document you would write for a VA, saved as markdown.

**Why**
- Without a skill, every new session repeats the same back-and-forth (e.g., "move the price to the bottom, logo top-left").
- A skill saves the process once and repeats it reliably.
- Skills package your IP: your taste, your method, your unique approach. Default AI output is generic.

### Anatomy of a skill
A folder containing `SKILL.md` with three parts:
1. **Name**
2. **Description** (when to use it; this is the "spine of the book")
3. **Contents** (step-by-step instructions)

### Progressive disclosure
- Only names and descriptions load at session start.
- The full skill loads only when the task needs it.
- This keeps the context window free.

### Two ways to create skills
1. **Goal first:** "Build me a brand guidelines skill from this PDF." Works for simple, documented things.
2. **Process first (about 90% of Remy's skills):** do the task with the agent, iterate until you are happy, then say "Create a skill for this process we just did." Most agents include a built-in skill-creator skill.

### Iterate
- V1 is never perfect. Remy's skills are often on V5-10.
- Give feedback and say "update the skill." The next run improves.

### Chain skills
- An **orchestrator skill** calls other skills in sequence (e.g., YouTube publish workflow: titles, then thumbnails, then more).
- Your strategic thinking (what order, what matters) is what stays valuable.

### Example skills from the episode
- **Subject lines:** pulls best-performing past subject lines from Beehive, finds the newest newsletter in Notion, writes 10 ranked options.
- **Ads analyst:** scrapes a competitor's Meta ad library, downloads assets, analyzes landing pages, outputs a strategy report with "things to steal or beat."
- **Product shoot:** turns phone photos of a product into editorial-quality images via Higgsfield.
- **Claude Council:** spins up multiple sessions with different personas (contrarian, optimist, etc.), has them peer review anonymously, and a "chairman" session gives a final verdict. Useful for decisions.
- **Email inbox triage:** run on a schedule 3x a day.

---

## 7. Folder Structure: Your Agent OS

**Core idea:** one master folder (OS). Everything runs from there.

```
OS/                      (holding company)
  CLAUDE.md              (global preferences, principles)
  .claude/skills/        (global skills)
  Company-A/
  Company-B/
  Personal/
    Health/
      CLAUDE.md          (project-level context)
  Active/                (one-off projects and experiments)
  Marketing/ Content/ Finance/ Legal/ Newsletter/ Website/
```

**Principles**
- Remy used to create many narrow "agents" (separate folders per task). Now he runs everything from one OS folder with strong skills. Models are smart enough, and context windows are big enough.
- **Global vs project level:** global = holding company (applies everywhere). Project = sub-company (applies only there). CLAUDE.md files stack on top of each other.
- **Tag folders with `@`** to focus the agent (e.g., `@marketing`). **Use `/` to call skills.**
- Folders starting with `.` are hidden. Use Cmd+Shift+. on Mac to show them.
- Naming matters: know your skills like you know your employees.
- Do not chase the perfect structure. It grows with you.

**What "50 agents working overnight" really means:** a folder + skills + a scheduled task. Example: "Every night, run a Facebook ads report and email it to me."

**Health example:** create a Health folder, dump in DEXA scans and blood work, add a CLAUDE.md with goals, and connect email to automate appointment reminders.

---

## 8. Two Layers of AI in a Business

| Layer | What it is |
|---|---|
| **Personal OS** | Your agent setup. An extension of you. Handles your tasks and grunt work |
| **AI business infrastructure** | Always-on agents (e.g., customer support) on a separate machine (Mac Mini) using frameworks like OpenClaw or Hermes |

Same principles apply: context, tools, skills. These frameworks just run more autonomously.

**Open problem:** sharing skills across a team. Options today are GitHub or Google Drive, but copies drift out of sync. Ownership (employee vs company) is unresolved. Start with your own skills first.

---

## 9. Making a Company AI-Native

- **Top down** (bring in AI specialists): hard, because they cannot know every employee's nuances.
- **Bottom up** (train employees to build their own OS): the people doing the work know it best.
- **Best approach: a mix.** Start with a company-wide pulse check ("What AI tools do you use? What are your bottlenecks?"), then tailor per person.
- Goal is 100x employees, not fewer employees. Hiring freeze while growing.
- Build culture: weekly AI call, build weeks, "skill of the month" prize.
- Fear is real. Employees who learn this become far more valuable.

---

## 10. Cost Reality

- Remy spends about $1,000/month across AI tools (includes testing and forgotten subscriptions).
- A core plan runs $100-$300/month.
- Plans are heavily subsidized by providers, and usage limits are tightening. Newest top models may cost extra.
- Expect cheaper and open-source options to grow.
- Tip: set up a monthly skill that scans email receipts for unused subscriptions.

---

## 11. Quickfire Takeaways

- **First skill to build:** email inbox triage.
- **Biggest beginner mistake:** perfectionism and fear of starting.
- **Most overrated:** AI app builders (use your agent and a project folder instead).
- **Most underrated:** Composio.
- **Time to feel the gain:** a few days.
- **Never delegate:** deep thinking and phone sales.
- **Obsidian:** fine for solo operators, not needed for beginners.

---

## 12. Action Plan: Start Here

1. **Create the folder.** Name it OS.
2. **Build context files.** Open a chat and ask it to interview you for: about me, ideal customer profile, products/services, brand voice. Review every line.
3. **Write CLAUDE.md** with a short overview and pointers to the context folder.
4. **Add memory.md** so corrections stick.
5. **Connect tools.** Start with Apify, Firecrawl, Composio, plus the apps you use daily. Begin with read-only if nervous.
6. **Complete a full workday inside the agent.** Expect it to be messy at first.
7. **Turn repeat tasks into skills.** If you will ask for it again, say "make this a skill."
8. **Iterate.** Update skills and memory after each run.
9. **Schedule.** Put proven skills on a timer (daily reports, inbox triage).
10. **Expand later:** project folders, orchestrator skills, team sharing, always-on agents.

**Final rule:** When stuck, screenshot the error and ask the AI what to do. Most of this was learned by asking Claude.
