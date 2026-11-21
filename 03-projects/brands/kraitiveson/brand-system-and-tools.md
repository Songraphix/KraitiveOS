---
name: "brand-system-and-tools"
description: "Kraitive Son colour palette and fonts, Claude skills (ks-authority-strategist, ks-carousel-generator), export and document workflows, NotebookLM and Medium"
---

## Brand identity

- Current system (confirmed 19 Nov 2026): see `design-system/README.md` and the "Visual identity and design system" section of the playbook.
- Brand colours: Midnight #0F111D, Navy #171C2A, Royal #0F45DA, Electric #0176FD, Ember #ED6C25, Sky #CDE4FF, Ivory #F6F2EA, Slate #627182
- Typography: Alan Sans (headlines and body), Instrument Serif (emphasis), JetBrains Mono (labels)
- Retired: the earlier navy, cyan and gold palette, and Space Grotesk and Sora. The `ks-carousel-generator` skill spec may still use them and needs updating before its next use.

## Claude skills and generation

- Custom Claude skills in project: `ks-authority-strategist` (voice/content framework) and `ks-carousel-generator` (Instagram carousel generation with full brand spec, 7-slide arc, HTML/CSS output, Playwright PNG export at 1080×1350px)
- Carousel export: per-slide isolation via JavaScript (`querySelectorAll` + hide/show pattern); PNG output zipped for direct Instagram upload — preferred over PDF
- Document generation: `docx` Node.js library for Word documents; reusable cell factory functions for tables; colour constants defined at top of script
- Presentation tool: pptxgenjs for PPTX generation

## Platforms and workflows

- Portfolio/web: kraitiveson.vercel.app
- NotebookLM used for deep research inputs that Joseph then hands to Claude for brand-voice rewriting
- Medium is active; bio set as "Grew up inferior. Now obsessed with excellence. I write about branding, design, and the mindset it takes to build something from nothing."
- Voice memo → content workflow: Joseph sends voice memos; Claude converts them to LinkedIn posts and long-form Medium articles in his voice
