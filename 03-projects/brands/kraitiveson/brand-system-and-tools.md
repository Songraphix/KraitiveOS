---
name: "brand-system-and-tools"
description: "Kraitive Son colour palette and fonts, Claude skills (ks-authority-strategist, ks-carousel-generator), export and document workflows, NotebookLM and Medium"
---

## Brand identity

- Brand colours: Deep Navy (#0B1124 / #0B1F3B / #172243), Vibrant Cyan (#0AC0EE / #00B4F5), Gold (#C9A24D), Mid Navy (#415C78), Charcoal (#1E1E1E), Off-White (#F4F7FF / #F7F9FC)
- Gold is restricted to premium signal moments only
- Typography: Space Grotesk (headings), Sora (body) — locked brand fonts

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
