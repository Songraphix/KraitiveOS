# KraitiveOS

An organized local operating system for Claude-assisted brand, creative, business, and project work. Start each session with [CLAUDE.md](CLAUDE.md), then load only the context needed for the task.

## Folder map

| Folder | Purpose | Put here |
| --- | --- | --- |
| `.claude/` | Claude Code configuration | Reusable skills and specialist-agent instructions. Keep these short and process-focused. |
| `00-inbox/` | Triage area | New files, rough notes, and unclassified material. Empty it into a permanent home after review. |
| `01-context/` | Stable operating context | Personal profile, people, recurring preferences, and brand-level context. Update only when facts change. |
| `02-knowledge/` | Reusable reference library | Frameworks, books, templates, SOPs, and technical standards that can serve many projects. |
| `03-projects/` | Project-specific work | Client work, owned brands, ventures, media properties, briefs, drafts, deliverables, and project instructions. Create a named project folder before substantial new work. |
| `04-research/` | Research that may age | Search playbooks, market research, source notes, and dated findings. Include source and date in new files. |
| `05-before-you-build/` | Website build playbook | Web standards, story and copy guides, design and conversion rules, blog strategy, site inspo links, and UI screenshots in `06-visual-references/`. Read before any website build. |
| `Brand strategy resources/` | Outside learning material | Courses, books, YouTube transcripts and articles Joseph is learning from. See its README for where each type goes. |
| `90-archive/` | Preserve, do not operationalize by default | Historical imports, source PDFs, installers, and recovered system metadata. Do not treat archive content as current without checking. |

## Where new work belongs

- A new client engagement: `03-projects/client-work/<client-or-project>/`
- A Joseph-owned brand: `03-projects/brands/<brand>/`
- A product, app, course, or startup: `03-projects/products-and-ventures/<name>/`
- A channel, publication, or content property: `03-projects/media-and-content/<name>/`
- A reusable framework or template: `02-knowledge/<topic>/`
- A reusable website guide or UI reference: `05-before-you-build/`
- An unprocessed file: `00-inbox/`

## Claude setup

- `CLAUDE.md` is the short, global onboarding guide.
- `memory.md` holds only confirmed, reusable lessons.
- `.claude/skills/` holds repeatable SOPs. Improve these after an approved working run.
- `.claude/agents/` holds focused specialists. They should read relevant project context, preserve uncertainty, and return evidence-backed work.

The `90-archive/imports/chatgpt-memory-export.md` file is retained as a historical snapshot. It may contain old, incomplete, or conflicting information, so it is not a primary source for current decisions.

