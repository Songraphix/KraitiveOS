---
name: "content-pipeline"
description: "How Joseph works — transcript-to-carousel pipeline, quote card format, YouTube comment mining, image prompt specs, and content rules"
---

## Transcript → content pipeline
- Joseph drops a transcript; Claude produces carousels and quote cards without needing the brief re-explained each time
- Settled format: one carousel (up to ~10 slides, open count based on content strength) plus 3–5 standalone quote cards per episode
- Carousel structure: hard hook on slide 1, punchy build through guest's story and lessons, closing slide with a provocative question to drive comments, CTA pointing to the full episode
- Quote card attribution format: *"Quote text"* — Guest Name | Guest Title | Konnected Minds Podcast (or Derrick Abaitey | Host | Konnected Minds Podcast for solo episodes)

## YouTube comment analysis
- When Joseph uploads a CSV of comments, the default task — without needing re-instruction — is to identify comments where viewers quote or reference specific lines from the video that resonated, separating verbatim quotes from paraphrases and flagging top candidates by repetition, explicit attribution, and engagement signals

## Design prompt workflow
- Joseph attaches a reference image of the subject to his AI image generation tool for likeness matching, so prompts must account for this
- Subject should occupy the lower half of the frame, leaving the top half clear for text overlay
- Image prompts must embed technical specs: aspect ratio 4:5 (1080×1350px), subject positioned in the lower half of the frame, plain white background with soft natural drop shadow, cutout-ready — this prevents blurring and scaling issues in post-production

## Content rules and learnings
- Carousel content must be punchy and minimal — slides serve as bait to the full episode, not a summary; bulk copy has been explicitly flagged and corrected
- Quote cards must be self-contained — quotes that rely on prior context from the video fail the brief; every quote must read as a standalone insight
- Never mix guest content across episodes — Joseph caught and corrected an instance where content from one guest was inserted into another's carousel; transcripts must be crosschecked before generating
- Document edits should balance trim with substance — when condensing proposals or letters, aggressive cutting makes documents look sparse; the target is a meaningful reduction, not a minimum viable version
- Volume matters for quote extraction — Joseph expects more than 10 quotes per transcript when pulling from solo host content; quantity is valued as long as quality holds

## Communication style
- Terse and directive; short or minimal prompts signal continuation of the established framework
- Joseph expects Claude to diagnose problems and offer solutions independently without requiring elaboration
