---
name: ks-video-editor
description: KraitiveSon (KS) video editor — edits Joseph Digba's 9:16 short-form branding videos in his approved style. Use whenever the user sends a recorded video (talking head) to "edit ready for posting", sends a script to turn into a video (with voice-over), asks for a reel/short/TikTok in "KS style", or says "KS video editor". Cuts dead air, adds word-synced captions, KraitiveSon design-system motion graphics on living gradients, real recorded SFX and a music bed, a social-profile follow outro, then renders and QA-checks with HyperFrames + FFmpeg + Whisper.
---

# KS Video Editor

Produces posting-ready 1080×1920 / 30 fps videos for **KraitiveSon** (Joseph Digba, Brand Strategist — "brand strategy in
plain English", Ghanaian business audience). The style = the approved **Family A light canvas** from
`references/EDITING_STYLE_GUIDE.md` (merged from 10 analysed reference reels) + the user's design system + the
preferences below. Two proven reference builds are in `templates/`; start every video by copying the closer one.

## 0. Preferences learned from the user (these override the style guide)
1. **Never feel rushed.** Hold each slide ≥ 0.3 s + 0.06 s per on-screen character (min ≈1.2 s) after its last element
   lands, before a transition. Section breaks may breathe 0.5–0.9 s (the bed carries them). TTS at speed ≈1.0.
2. **Real sounds only.** Use `assets/sfx/` (recorded, Mixkit licence — see manifest.json). Never synthesise SFX.
   Ask before downloading anything new (state source, size, licence).
3. **Living gradients, in harmony.** Every background is a gradient with slow drifting colour fields from the *same*
   colour family. **No white sheen / pale blobs on dark themes.** No clashing accent glows.
4. **Gamify where it helps**: progress/meter bars, XP floats (+10 XP), coin/level-up/achievement sounds, checklists,
   timers, confetti on a payoff — tied to what is being said, never random.
5. **Real images from the web** when they make the point (Wikimedia Commons, CC0/public domain via the API; avoid
   files that need a credit line unless the user accepts one).
6. **Outro = realistic social profile** (avatar ring + blue "+" badge, handle `kraitiveson ✔`, counts, name, bio,
   Follow button tapped → "Following ✓", badge → orange ✓). Captions stop when it appears.
7. **TTS pronunciation**: spell acronyms/names phonetically ("ay eye", "Creative Son" for KraitiveSon), then check
   Whisper's transcript of the TTS; if it doesn't read back right, re-spell. Prefer the user's own recorded voice.

## 1. Design system (KraitiveSon) — `references/tokens.css`
- Type: **Alan Sans** 700 headlines/body + **Instrument Serif italic** for the emphasis line/word; JetBrains Mono for
  kicker tags. Fonts are local in `assets/fonts/` (fonts.css injected into the template).
- Palette: Midnight #0F111D · Navy #171C2A · Royal #0F45DA · Electric #0176FD · Ember #ED6C25 (sparingly) · Sky
  #CDE4FF · Ivory #F6F2EA · Slate #627182; tints Ink800 #262C3D, Slate700 #4A5666, Slate300 #8D9AAB, Blue400 #4A97FE,
  Mist #E6F1FF, Sand #E9E2D4.
- Themes: **Ivory** teaching · **Midnight** covers, myth-busting, big statements · **Blue** recognition moments / key
  ideas (large text only) · **Sky** tips, definitions · **Orange** the rare spark — at most once per video.
- Components: mono kicker tag (coloured square + caps label), headline pair (sans line + serif-italic accent line),
  pill button + separate circle-arrow button, chips, white/ink cards r 28–40 px with soft shadows.

## 2. House motion & sound rules (from the style guide, keep them)
- Everything enters with a **blur-in**: opacity 0→1, blur 10–12 px→0, y +8→0, 6 f sine.out; headlines letter by
  letter (1–2 f stagger); groups leave with a 5–8 f blur-out. Pops: back.out(1.4–1.5), 8 f.
- Scene moves: **canvas travel** (zoom-out 15 f → pan 24 f power2.inOut → zoom-in 16 f) for script videos; for
  talking heads, the presenter **slides into a bottom panel** (clip-path inset to y=1000, 16 f power2.inOut) while a
  themed canvas shows above, and back to full frame for personal moments.
- **Captions**: one word per state at its spoken onset, 4 f blur-in (≤ 80 % of the gap to the next word), lowercase
  as spoken, 1–6 accent words per video in Instrument Serif italic Ember. On footage: white 70 px with soft shadow,
  y≈1360 full-frame / y≈1730 in split.
- **Jump cuts** are hidden by alternating framing (scale 1.00 ↔ 1.09, anchor at the face) plus a 3 f focus-in.
  Punch-in +7 % over 20 f on the payoff line.
- **SFX**: hits frame-locked (pops, clicks, coins, chimes at the element's first frame); movement sounds **peak-
  aligned** to the motion (`{"align": "peak"}`); same event → same sound; not every caption gets a sound.
- **Mix** (`hfkit.build_mix`): voice −16 LUFS, music bed ≈ −29/−30 LUFS (13–14 dB under, no sidechain), master
  −15 LUFS, true peak ≤ −1 dBTP. Music moves: drop/break before a reveal (`bed.duck`).

## 3. Workflow A — the user sends a recorded video (talking head)
```bash
cd <project>   # /Users/editor/Movies/CLAUDE-EDITS
.venv/bin/python .claude/skills/ks-video-editor/scripts/cut_pauses.py "<video>" _videos/<name>/cut
```
→ `footage.mp4` (1080×1920 CFR, rotation handled), `voice.wav` (cleaned), `words.json` (cut clock), `cuts.json`.
Pauses are found from the audio level (Whisper word gaps are contiguous and useless for this); gaps > 0.32 s become
≈0.24 s. Check the word list: every spoken word must be present.
1. Read the transcript; split it into sections (hook · point 1 · point 2 · … · summary · CTA) and pick a theme
   per section (§1). Plan which sections are full-frame (personal, emphatic) vs split (explaining, listing).
2. `cp -r .claude/skills/ks-video-editor/templates/talking-head _videos/<name>/` (build.py + index.tpl.html) and adapt:
   `plan` anchors via `at(word, nth)` — **count occurrences carefully** (e.g. the opening "so" is not the summary
   "so"); scene contents in the template's per-section blocks; SFX cues; accent words.
3. Build, lint, snapshot, look, fix, render (§5).

## 4. Workflow B — the user sends a script (no footage)
1. One TTS clip per sentence: `HYPERFRAMES_PYTHON=$PWD/.venv/bin/python hyperframes tts "<sentence>" -v am_michael -s 1.0 -o voice/sNN.wav`
2. `.venv/bin/python .claude/skills/ks-video-editor/scripts/assemble_vo.py _videos/<name>/voice _videos/<name>/build --gaps …`
   (0.15 within a section, 0.25–0.6 between sections — preference §0.1). Verify words.json reads back the script.
3. `cp -r templates/script-explainer _videos/<name>/`, set SCRIPT (caption copy), SAYS (how Whisper spells words),
   THEMES per page, page contents, cues. Images go in `_videos/<name>/images/`.
4. Build, QA, render (§5). Replace its outro with the profile card from the talking-head template (§0.6).

## 5. Build, QA, render, deliver
```bash
.venv/bin/python _videos/<name>/build.py
cd _videos/<name>/project && hyperframes lint .          # 0 errors required
hyperframes snapshot --at t1,t2,…                        # one per section + every transition; READ the contact sheet
hyperframes render . -o renders/<name>_v1.mp4 --quiet
ffmpeg -i renders/<name>_v1.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A12 Summary   # ≈ −15 LUFS, ≤ −1 dBTP
```
Optional deep QA against the references: `.venv/bin/python .claude/skills/ks-video-editor/scripts/analyze_video.py
renders/<file>.mp4 <out_dir>` (sheets on the true clock, motion moves + eases, SFX↔visual sync, loudness).
Deliver with SendUserFile, list what changed and what to check, then fold any new feedback into §0 **and** memory.

## 6. Gotchas already paid for
- HyperFrames 0.9.79 `measure frames --every/--events/--at` mislabel time (~1.2× drift) → use `--range` or ffmpeg.
- A timed `<video data-start>` must not sit inside another element with `data-start` (lint error; wrong frames).
- GSAP `fromTo` renders its *from* state immediately: repeated tweens on one target (per-cut blur, badges) need
  `immediateRender: false`, and things that must be invisible before `t` must start at opacity 0.
- Background layers with z-index need their own stacking context (`#bg {z-index:0; isolation:isolate}`), or they
  cover the content.
- A caption's blur-in longer than the gap to the next word leaves it stuck on screen → cap at 80 % of the gap.
- SVG stroke draw-on with round caps shows a 1 px dot at offset = length → keep `opacity:0` until it starts.
- Loudness: measure the dual-mono stereo file (mono reads 3 dB low) — `hfkit.build_mix` does this.
- Kokoro TTS needs `HYPERFRAMES_PYTHON` pointing at the project venv (kokoro-onnx installed there).
- Toolchain: ffmpeg/ffprobe/yt-dlp in ~/.local/bin (uv tools), `.venv` (Python 3.12: mlx-whisper, demucs, librosa,
  opencv, pyloudnorm, kokoro-onnx), `hyperframes` CLI via npm (Node ≥ 22), Chrome for rendering.

## Files
- `scripts/cut_pauses.py` · `assemble_vo.py` · `hfkit.py` (caption alignment, peak-aligned SFX, bed + mix) ·
  `analyze_video.py` (reference-grade analysis) · `colors.py` (exact hex from a frame)
- `templates/talking-head/` (recorded footage, split layouts, meter/checklist, profile outro) ·
  `templates/script-explainer/` (TTS + canvas travel, gamified scenes, web images)
- `assets/sfx/` (20 recorded SFX + licence manifest) · `assets/music/` (Apple Loops beds, royalty-free) · `assets/fonts/`
- `references/EDITING_STYLE_GUIDE.md` (full measured style) · `references/tokens.css` · `references/sfx.md`
