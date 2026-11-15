# Personal Brand Vault: Joseph Digba

Everything the AI needs to write posts that sound like Joseph and only say what is true.

To learn how this works and how to fill it, follow the training: `02-knowledge/personal-brand-system/training-build-your-brand-vault.md`

## Files

| File | What it is | Status |
| --- | --- | --- |
| `01-story-bible.md` | Every fact about you: story, work, beliefs, people. Tagged by source. | Pre-filled from notes. Needs interviews. |
| `02-voice-guide.md` | How you write. Built from your recorded speech. | Starting draft. Needs voice analysis. |
| `03-anti-ai-checklist.md` | What to cut and what to write instead. | Ready. |
| `04-brand-bible.md` | Positioning, audience, offers and the decisions you still need to make. | Needs your decisions in section 6. |
| `05-linkedin-playbook.md` | Post types, structures, hooks, templates and closings. | Ready. Pick your first three post types. |
| `06-claude-project-instructions.md` | Paste into a Claude Project. | Ready once 01, 02 and 04 are filled. |
| `07-qa-and-weekly-review.md` | Check every post. Log every edit. Review every Monday. | Ready. |
| `voice-samples/` | Your raw transcripts, approved posts and older posts. | Empty. Start here this week. |
| `tools/ai_lint.py` | Flags AI patterns in a draft. | Ready. |

## Setup order

1. Rescue old voice notes and record the six interview sessions. Save transcripts in `voice-samples/transcripts/`.
2. Fill the Story Bible from the transcripts.
3. Run the voice analysis. Fill section 3 of the Voice Guide.
4. Make the decisions in section 6 of the Brand Bible.
5. Pick three post types in the LinkedIn Playbook.
6. Set up the Claude Project and run the three tests.
7. Start posting. Log every edit.

## Using the vault in Claude Code (this workspace)

Ask: "Read my personal brand vault and turn this voice note into a LinkedIn post." Claude will follow `06-claude-project-instructions.md` and run `tools/ai_lint.py` on the draft.
