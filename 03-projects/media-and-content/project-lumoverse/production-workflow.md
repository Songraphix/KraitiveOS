---
name: "production-workflow"
description: "How Joseph wants Lumo assets produced — Gemini prompt format, Lumo star-head fix, logo/text compositing, thumbnail and volume workflows"
---

- Gemini is the primary AI video/image generation tool; all scene and asset prompts are formatted specifically for its input conventions
- The Brand Bible is the canonical reference document governing all creative and production decisions
- Prompt format preference: copy-paste ready for Gemini — no preamble, no lists, single dense paragraph per scene/asset; established after earlier formatted styles proved harder to use in production
- All video prompts are structured for Gemini's 10-second per-clip output format
- Prefers full deliverables over partial drafts — confirmed explicitly during EP01 production
- Makes structural decisions mid-session and expects those decisions to be baked into all downstream assets immediately

## Key learnings
- Critical Lumo character consistency fix: AI tools were generating Lumo with a star-shaped head by blending the logo's star mark with the character reference
- Fix: all Lumo prompts now include an explicit exclusion line — "Lumo has a normal rounded child's head and face — not a star shape" — and reference images must never be mixed in the same generation batch
- Logo/text compositing rule: generate scene animation clean first, then composite logo and text as post-production overlays to ensure typographic legibility
- Thumbnail workflow: generate image clean (no baked-in text), then add hook text as a post overlay; baked-text variants were also written so Joseph can test which approach performs better with his AI tool
- Volume workflow tip: for large prompt sets (e.g., 37-scene episodes), generate the Adventure section first to catch character drift early before committing to the full sequence
