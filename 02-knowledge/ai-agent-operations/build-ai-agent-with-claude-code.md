# Build an AI Agent Without Coding (Claude Code)

A step-by-step guide to building, improving, and automating an AI agent in the Claude desktop app. No coding or terminal needed.

**Example built in the video:** a content creator agent that turns videos and newsletters into animated Instagram carousel posts.

---

## Chatbot vs. Agent

- A chatbot answers your question.
- An agent takes the job off your plate.
- What makes it an agent is **judgment**: you give it a goal, and it decides what to do first, which tools to use, and whether the result is good enough.

---

## The 5 Parts of Every Agent

| Part | What it is |
|------|-----------|
| **Brain** | The AI model doing the thinking |
| **Context** | What it knows about your brand and business |
| **Job** | The goal it works toward |
| **Rules** | How it should work and what it should never do |
| **Tools** | What it is allowed to use to get the job done |

---

## Level 0: Set Up the Workspace

The step most people skip. Think of it as getting the office ready before a new teammate starts.

**Steps**
1. Create a folder. In the video it is called **Business OS**. This is the one place all your agents live.
2. Drop in useful files: brand logo, personal photos, a few real posts to use as references.
3. Open the Claude desktop app, toggle to the **Code** tab, and pick the folder.
4. Choose **Local** mode (runs on your computer). Cloud comes later.
5. Set permission mode to **Auto**. The agent works without constant interruptions but still blocks risky actions. You can switch anytime.
6. Pick the model. The video uses **Opus 5.5** for precise instruction-following and good design taste.
7. Ask Claude to read your website, files, and folders, then create:
   - An **onboarding guide** (`CLAUDE.md`), the first thing Claude reads every session.
   - A **brand context file** covering business, audience, voice, and visual style.
8. Answer Claude's follow-up questions (fonts, why you like certain posts). This extra context matters.

**Test it:** Start a new session and ask for a week's content plan. Compare it with the same request in an empty folder. The setup makes the output visibly on-brand.

**Why it matters:** Every Claude Code session starts from zero. It only knows what you give it to read.

---

## Level 1: Build Your First Agent

You do not write the agent yourself.

**Steps**
1. Use a ready-made **agent designer prompt** (the creator links it in the video description).
2. Paste it in and describe the job. Claude interviews you and designs the agent.
3. Claude summarizes the five parts and confirms the agent name (here: *content creator agent*).
4. A new agent folder and agent file appear in your workspace.

**Using the agent**
- Type `@` and pick the agent.
- Give it input (a video transcript) and instructions (carousel, max 10 slides).
- It reads the files, uses its judgment, offers angles to choose from, and builds a first version.

**Iterate:** The first draft will rarely be final. In the video, some images were missing and font sizes looked off. Give feedback and it rebuilds.

---

## Level 2: Make It Reliable (Skills)

Problem: each run, the agent makes its own calls on hook, layout, and design. For consistent output, create a **skill**.

- **Agent = teammate. Skill = training manual.**

**Steps**
1. Ask Claude to **interview you** about what to improve. Add "think hard" for better, more thoughtful questions.
2. Answer questions about brand energy, signature emotions, motion style, and so on.
3. Claude creates a **content playbook skill** (workflow plus checklist criteria) in the Claude folder.
4. Test it with the slash command `/`, search for the skill, and use `@` to tag files.
5. **Assign the skill to the agent** so it knows to use it.
6. Update `CLAUDE.md` so Claude uses this agent whenever you ask for social posts or carousels.

**Result in the video:** Carousels with animated slides (self-drawing diagrams, moving objects), each slide exported as its own video file, ready to upload.

**Tip:** Skills can be tweaked anytime. The first version does not need to be perfect.

---

## Level 3: Make It Self-Improving (Memory)

By default, every session is day one. You end up giving the same feedback forever.

**The agent now reads three things:**
- **Onboarding guide:** what you hand over on day one.
- **Playbook:** the training manual.
- **Memory:** a notebook of lessons learned from working with you.

**Steps**
1. Ask Claude in plain English to create a memory file next to `CLAUDE.md` and **read it before every job**.
2. Tell it to **only save feedback that applies to future posts**, not one-off edits. This avoids clutter.
3. Give feedback in bullet points (e.g., no brown boxes, vary inner slide backgrounds).
4. Check the memory file. It now holds the new lessons.
5. Run a new job. The result is better, and each round of feedback improves it further.

**Takeaway:** The more you use it and give feedback, the better its judgment gets.

---

## Level 4: Run It in the Cloud

Right now everything lives on your laptop. Move it to the cloud so it works when you are away.

**Add two tools first**
1. **Notion** (via *Customize > Connectors*). The agent drafts content there. Tell the agent it can now use Notion.
2. **GitHub.** A private online copy of your folder (a "repository" or "repo"). Ask Claude to sync Business OS to a new repo. A free account works.

**Workflow**
1. Drop ideas or materials into a Notion **content inbox**.
2. From the **Claude mobile app**: Code > new session > pick the same repo > ask the agent to check the inbox and make carousels.
3. The agent runs in the background (you can turn off your phone screen) and reports back with Notion links.
4. Send feedback from your phone. It updates the post and its memory.
5. The agent marks tasks as done in Notion. You review and approve.

### Make It Run on Its Own

Create a **scheduled (routine) task**.

1. Go to **Schedule** and create a new task. In the video: **Daily Content Drop**.
2. Paste the instructions: run daily in the evening, check the Notion inbox, turn new items into carousels.
3. Optionally ask it to propose playbook improvements based on feedback.
4. Under advanced settings, pick your repository so it runs **in the cloud**.

Result: whatever you drop in the inbox during the day is ready for review the next morning.

---

## Your Actions This Week

1. **Workspace:** set it up so agents know your business.
2. **Agent:** build it with a clear job, tools, and rules.
3. **Skills:** add a playbook so output is consistent.
4. **Memory:** let it learn from your feedback.
5. **Cloud:** put it online so it works while you are away.

You do not need to do it all at once. Start with one level at a time. The same steps work for any kind of agent, not just content.

---

## Quick Reference

| Level | Goal | Key move |
|-------|------|----------|
| 0 | Workspace | Folder + onboarding guide + brand context |
| 1 | First agent | Agent designer prompt, then iterate |
| 2 | Reliable | Skills (playbook) assigned to the agent |
| 3 | Self-improving | Memory file for lasting feedback |
| 4 | Autonomous | Notion + GitHub + cloud + scheduled task |

**Note:** The creator mentions using the Max plan for this setup.
