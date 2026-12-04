# Editing Style Guide — master (merged from 10 reference analyses)

Readers: (a) the editor who approves this, (b) the agent that rebuilds the style with FFmpeg + Whisper + HyperFrames and packages it as a Claude Code skill.

Conventions used everywhere below
- Frame = 1/30 s. "7 f" = 7 frames = 233 ms. All pixels are in the 1080×1920 frame. All times are on the true 30 fps clock.
- Evidence in square brackets = video numbers, e.g. [02, 03, 07]. "corpus" = `_analysis/corpus_stats.md`.
- "(synthesised)" = my merge/recommendation, not a measured value. "(pending check)" = an analyst marked it unverified; never treat it as a rule. "(inferred)" = read by eye from frames/spectrograms, not measured.
- Video slugs: 01 matheus_claude-edita · 02 devin-jatho-style · 03 editor-or-ai · 04 raw-to-premium · 05 podcast-to-short · 06 personal-branding · 07 master-designs · 08 client-sample · 09 ai-edits-natural · 10 next-video-ai. 01 is by Matheus Gobbi; 02-10 by Rohit Gupta.

---

## 0. TL;DR

1. **Everything blurs in.** Text, cards and UI enter with opacity 0→1 + Gaussian blur ≈10-12 px → 0 in 5-7 f (measured: 5 f sine.out [08], 7 f sine.out with y +12→0 [10]; corpus range 3-9 f, 4-16 px). Groups leave together with a 3-6 f blur-out. [all 10]
2. **The voice is the clock, not the beat.** Every cut/scene change lands on a sentence or clause start, the picture leading the first word by 0-240 ms (median −53 ms [06], −120 ms [05]); beat alignment is at chance level [02, 03, 07, 08]. Without voice: music breaks/drops [10] or reading holds of 0.5-1.4 s [09].
3. **Few hard cuts, constant change.** Hard cuts range 0-32.5/min, but a designed scene change comes every ≈2-5 s and something new appears every 0.25-0.6 s [02, 03, 04, 05, 07, 10]. Scene changes are blur dissolves, morphs, pushes and camera moves, not cuts.
4. **Pauses are removed.** Max pause 270-420 ms, none ≥ 500 ms [01, 02, 03, 05, 06]; speech runs 166-262 WPM (median ≈ 222). One deliberate 370 ms pause before a reveal is the only exception [08].
5. **Every claim becomes a live UI object.** Chat windows, checklists, counters, cards and timelines act out the sentence, and their micro-actions (typing, ticks, toggles) are timed to the words [01-08, 10].
6. **Captions are word-synced and phrase-grouped.** Words appear at their spoken onset (median −13 ms [08], +20 ms [03]; range −180…+220 ms). Each phrase has one accent, usually a coloured italic serif under a white/black sans line [03, 04, 05, 06, 07, 09, 10].
7. **One accent colour on neutrals.** Orange in 02, 03, 05, 07, 09 and the target look; gold [04], teal [06], blue [10], mint/red [08]. Light films stay almost colourless (saturation 0.039 [01], 0.117 [09]).
8. **Transitions are made of blur.** Blur dissolves of 4-18 f, a 2-6 f blur-in on the first frames after a cut, zoom-blur pushes of 9-16 f into a hard cut, and flashes of only 1-3 f [02-10].
9. **Moves are short and eased, never linear-stop.** Whole-frame move median 8 f (p10 5, p90 18), power1.out the most common ease (corpus). Talking-head punch-ins stay ≤ +8.6 % over 15-23 f [02]. Video 09's rule is "fast start, invisible stop".
10. **The music bed is not ducked.** It sits 8-15 dB under the voice with no sidechain [02, 03, 04, 05, 07]. Integrated mix −14.3…−16.2 LUFS, voice ≈ −16 LUFS, 78-146 BPM.
11. **Every visual event has a designed sound.** Hits, pops and ticks sit within ±30 ms of the frame (pooled median −3 ms). Whooshes lead by 50-300 ms, risers end on the transition, and chimes mark "done" states [01, 02, 04, 07, 08, 10].
12. **Music is arranged as sound design.** Drums drop in on the first big transition, a break precedes the reveal, and the beat is cut out for the price or CTA [02, 03, 04, 06, 07, 10].
13. **The hook opens at frame 0.** No title card: the speaker or the action is already running, and the whole premise is on screen within 1.7-2.9 s at 2-9 events/s [01, 04, 05, 08, 09, 10].
14. **The ending is a typed keyword CTA.** A comment keyword is typed into a mock comment/DM field (often answered by a DM reply) and the video ends with no end card [01, 02, 03, 04, 06, 07, 10].
15. **Building the target look** (off-white paper, black heading, orange hand-drawn underline, dashed boxes, arrows into a Claude tile): use the Light-canvas family. Take canvas travel and SFX from 01 and type pairing and blur-ins from 09; the 11 f sine.out underline comes from 08. Hand-drawn arrows and dashed boxes are not in the corpus, so their timings are synthesised from its line draw-ons (4-22 f).

---

## 1. Style families

### 1.0 House style (true of all ten)
Blur-in entrances; picture changes timed to the clause (or, without voice, to the music or reading time); short eased moves; one accent colour; soft glows and shadows with no grain [02-10 report none; 01 none]; a designed SFX on every visual beat; integrated loudness −14.3…−16.2 LUFS; 9:16 1080×1920 at 30 fps CFR; numbered progress (steps 01-0N) in 9/10 [all but 08].

### 1.1 Family map

| Family | Videos | Use it when | Look |
|---|---|---|---|
| **A. Light canvas explainer** | 01 (core), 09; target look; light sub-scenes of 06 and 08's notes board | tutorials, step-by-step "passo 1-6" processes, frameworks, anything diagrammatic; Portuguese tutorial voice | off-white/cream paper, black or deep-green ink, one accent, soft shadows, camera glides over one continuous canvas |
| **B. Dark MG canvas (UI-first)** | 05, 10, 03 (70 % MG), 09 structurally | service promos, "how I work" showcases, AI-made showcases with the "Edited with Claude Opus 5.5" badge, VO-only or no-voice pieces | one persistent navy plate, glass cards, two-voice type, morphs instead of cuts |
| **C. Talking head + UI chapters (+ roto)** | 02, 04, 07, 06 (mid-bright variant), A-roll parts of 03 | course sales, creator explainers, lists of 3 lessons, on-camera talent | dark studio (blue/teal slat wall) alternating with navy UI scenes; split screens, PiP, text behind head, B&W cut-out with outline |
| **D. Fast-cut hero-word (single evidence)** | 08 | client/tech-launch pieces of 15-25 s | 1.7 s shots, invert-strobe cuts, ≈200 px hero keyword on scanlined bottle-green, bed as loud as voice |

### 1.2 Defining numbers per family

| Metric | A. Light canvas | B. Dark MG canvas | C. TH + UI chapters | D. Fast-cut |
|---|---|---|---|---|
| Videos | 01, 09 | 03, 05, 10 | 02, 04, 06, 07 | 08 |
| Mean luma / saturation | 223.9 / 0.039 [01]; 216.7 / 0.117 [09] | 30.5-45.6 / 0.54-0.77 | 34.4-40.2 / 0.36-0.65 (06: 141.5 / 0.23) | 69.3 / 0.31 |
| Warmth | +2.9 [01], +22.8 [09] | −12.5…−39.7 (cool) | −7.7…−25 (02 neutral +1.4) | +7.6 |
| Hard cuts/min | 0 [01, 09] (01 detector says 11.6, all are slides/moves) | 7.3 [03]; 0 outside a 1.2 s montage [05]; 4.1 [10] | 4.5-15.9 | 32.5 |
| Designed scene change every | chapter move every 10-14 s plus a camera zoom ≥5 % every 2.2 s [01]; demo every ≈2.8-3.6 s [09] | ≈2.8 s [05]; 3.3-6.2 s [10]; 10-14 s MG stages with an element change every ≈0.4 s [03] | median 2.14 s [04]; 5.0 s [07]; 12.9 changes/min [06]; ≈21/min [02] | 1.63 s median shot |
| On-screen events/s | 1.7 + 4.1 caption states/s [01]; 3.2 [09] | 1.8 [05]; ≈4 [10]; 5.3 [03] | 0.83-2.39 hf events/s (corpus); 3-4/s incl. caption words [06] | ≈3.7 |
| Voice / WPM | 248 WPM pt-BR, no music [01]; no voice [09] | 261.5 [03]; ≈170 [05]; none [10] | 189-236 | 165.8 |
| Music | none [01]; 87 BPM lo-fi, −16.3 LUFS [09] | 93.8-130.4 BPM | 78(156?)-146 BPM | 127.7 BPM, bed 0.8 LU louder than voice |
| Captions | 1 word per state, black sans [01]; designed 1-3-word lines, orange serif accent [09] | two-tier white sans + orange/blue italic serif | two-tier (04, 06, 07) or keyword caps (02) | 42 px connectors + ≈200 px hero word |
| Signature transition | canvas travel (zoom-out → pan → zoom-in) ≈30 f [01]; 17 f blur dissolve [09] | 4-8 f blur cross-dissolve, hero-card morph, zoom-blur push | blur dissolve TH↔UI 10-18 f, split-screen push 15-20 f, PiP shrink 23-30 f | 5 f invert strobe + double beep |

### 1.3 Where the target look fits
The screenshot (passo 2 / ferramentas / 4 dashed boxes / arrows into an orange Claude tile / "vídeos") is **Family A**. It is closest to 01: off-white canvas, numbered "passo" steps, connectors leading to a node, black ink, a Portuguese tutorial. 01 itself has no hand-drawn layer (clean bezier connectors, black badges). The hand-drawn layer borrows from three places: 08's notes board (Caveat-like orange/red marker script, an 11 f sine.out underline, marker-tick SFX), 09's paper palette and blur-in type, and 03/07's stroke and dashed-line draw-ons. Rules that should drive it:
- **Timing**: 01. Camera travel to each "passo" node ≈30 f, a step every 10-14 s, one-word or two-tier captions on the voice, pauses ≤ 250 ms.
- **Motion**: 09 + 10. Blur-ins of 4-7 f with 2-4 f word stagger and 1-2 f letter stagger, exits as 9-11 f blur-outs, no linear stops.
- **Draw-ons**: 08 underline 11 f sine.out; 01 connector 10 f power1.inOut; 07 dashed lines revealed with a mask (≈12 f), not dashoffset.
- **SFX**: 01. A big whoosh + low thump on every step travel (+60…+210 ms after the move starts) and chimes on "done" states; 08 adds a marker tick at +60 ms and a marker stroke at +157 ms for hand-drawn lines.

---

## 2. Core rules (hold in most videos)

| # | Rule | Numbers | Evidence |
|---|---|---|---|
| R1 | Every text/UI entrance is a blur-in | opacity 0→1, blur 10-12 px → 0 (range 4-16 px), 5-7 f (range 3-9 f); ease sine.out (measured [08, 10]) or power2.out (inferred); optional rise y +12→0 [10] | [01 list/blur swap, 02, 03, 04, 05, 06, 07, 08, 09, 10] |
| R2 | Exits are group blur-outs, never per-word | 3-6 f, blur 0→8-12 px, optional y −10 px [03]; 9-11 f, 20 px in the no-voice film [09]; hard 1 f row cut in the fast-cut variant [08] | [03, 04, 05, 06, 07, 09; 08 variant] |
| R3 | Picture changes on clause starts, leading the voice | lead 0-240 ms; medians −53 ms [06], −120 ms [05]; 0-30 ms before [03]; 0-60 ms before [07]; −170…+60 [08]; ±210-220 ms [01, 04] | [01, 02, 03, 04, 05, 06, 07, 08] |
| R4 | Cuts ignore the beat when there is a voice | beat hits are at chance: 3/17 [02], 2/7 [03], 2/5 [07], 3/11 [08] within ±50-90 ms | [02, 03, 07, 08] |
| R5 | Pauses are cut to ≤ ≈250 ms | max 420 [01], 280 [02], 320 [03], 269 [05], 359 [06]; vocal-stem pauses median 189 ms, p90 239 [05]; dips median 90 ms, p90 150 [02]; 0 gaps ≥ 500 ms anywhere | [01, 02, 03, 05, 06, 08] |
| R6 | Constant micro-change | something new every 0.25-0.6 s; a scene/layout change every 1.6-5 s (median: 1.63 [08], 2.14 [04], ≈2.4 [05], 5.0 [07]) | [02, 03, 04, 05, 07, 08, 10] |
| R7 | Literal UI for every claim | re-drawn chat/app/checklist/counter/timeline mock-ups, micro-actions on the word | [01, 02, 03, 04, 05, 06, 07, 08, 10] |
| R8 | One accent per phrase, one accent colour per film | accent = payoff noun/number/outcome; a coloured italic serif at ≈1.5-2× the caption size (04: 1.6×, 07: ≈1.5×, 02: 1.4-2× caps) | [02, 03, 04, 05, 06, 07, 09, 10] |
| R9 | Numbered progress | "passo/STEP/01·", "FIRST/SECOND/THIRD", "01 / 03" headers, countdowns | [01, 02, 03, 04, 05, 06, 07, 09, 10] |
| R10 | Short eased moves | whole-frame move median 8 f (p10 5, p90 18); eases: power1.out 410, linear 281, sine/power1.inOut 181, power2.inOut 77, power2.out 63 (corpus, includes tracker noise) | corpus, [01, 02, 04, 06, 07, 10] |
| R11 | Bed not ducked, 8-15 dB under voice | voice over bed +8.3 [02], +14.0 [03], +9.2 [04], +15.2 [05], +10.6 [07]; duck −0.3…+1.3 dB (none) | [02, 03, 04, 05, 07] (08 outlier +1.0 dB) |
| R12 | Loudness | integrated mix −14.3…−16.2 LUFS (median ≈ −15.6); voice −14.4…−19.3 LUFS (median ≈ −16.0) | corpus, all 10 |
| R13 | Sound on the picture | SFX→visual offset pooled median −3 ms (p10 −152, p90 +136; n = 643); per-video medians −27…+22 ms | corpus, all 10 |
| R14 | Hook at f0, premise by ≈2-3 s | speaker/action at f0; premise on screen by 1.667 s [08], 2.03 [04], 2.1 [09], 2.7 [05], 2.9 [01]; hook 2-9 events/s | [01, 02, 03, 04, 05, 06, 07, 08, 09, 10] |
| R15 | Typed keyword CTA, no end card | comment/DM keyword typed at 7.5-23 chars/s, then a DM-reply/notification/check; video ends on the CTA | [01, 02, 03, 04, 06, 07, 10]; end card only [05] |
| R16 | Clean surfaces | no grain; soft drop shadows; glows on accents only | [01-10] |

---

## 3. Pacing & structure

### 3.1 Hook (first 1-3 s)
- f0 is already in motion: the speaker mid-sentence [01, 06, 07, 08], a blur-in open of 4-5 f [02, 03], a racing timecode [05], or a 10 f fade from black [10]. No title card in any video.
- The first caption word lands by f5-f12 [06 f5, 07 f6, 09 f5, 10 f12].
- Pack the premise into 1.7-2.9 s at 2-9 visual events/s: 01 ≈7 events/s (typed pain prompt + 17 tile pops in 0.84 s + 5 f suck-in + 10 f card expand), 09 15 reveals in 2.1 s, 10 ≈9 events/s, 07 2.3/s, 02 ≈2/s.
- Typical hook devices: a counter locking onto the claim [02, 03, 04, 06, 07]; a problem → solution flip in about 1.2 s [07]; text behind the speaker's head [03]; the hook question set as a sans + serif pair [09].

### 3.2 Section structure (synthesised from all)
Hook (0-3 s) → promise/agenda shown as a TOC, list pills or a countdown (3-6 s) [01, 02, 06, 07] → 3-6 numbered sections, each opening on a header or chapter move [01-07, 09, 10] → proof/payoff (product UI, montage, the reel showing itself) [03, 05] → urgency or recap (optional) [02, 04] → keyword CTA (2-8 s).
- Section length: 10-14 s per step [01]; 7-24 s per numbered lesson [03, 04, 06, 07]; 4-13 s [02]; ≈2.6 s per pillar in a 4-pillar list [05].
- Pattern breaks every ≈10 s: thumbnail wall, IG split, roto [02]; B&W cut-out [04, 07]; flash montage at 66 % of runtime [05].
- Talking-head "breathers" of 0.87-0.93 s between MG stages [03]. In Family A the talking head shows only at step intros, 1.4-2.8 s each, 21 % of runtime [01].

### 3.3 Shot length and cut rules

| | A [01, 09] | B [03, 05, 10] | C [02, 04, 06, 07] | D [08] |
|---|---|---|---|---|
| Detected-shot median (corpus) | 3.83 s [01, all non-cuts]; 9.5 s [09] | 3.63 / 13.33 / 7.3 s | 2.62 / 6.08 / 4.03 / 10.87 s | 1.63 s |
| Real scene/segment median | ≈2.8 s demo spacing [09] | ≈2.4 s [05], 7.65 s stages [03] | 2.14 s [04], 5.0 s [07] | 1.63 s |
| Hard cut used for | never (layers slide, camera moves) | montage of 4 f clips [05]; scene cuts on sentence starts [03] | TH jump cuts hidden by graphics or a blur-in [02, 07] | every clause, with an invert strobe |
| Pooled (all 92 detected shots) | median 3.55 s, p10 1.27, p90 13.84 (corpus) | | | |

Cut rules:
1. Cut or transition on the first word of a sentence or clause; start the transition 0-240 ms before it [R3].
2. Hide every talking-head jump cut: with a graphic change [02, 06], a 4-6 f blur-in on the incoming frame [07 13.33 s, 03], or a 2-4 f focus-in [06].
3. A hard cut is earned by a ramp. 10 uses a 16 f zoom-blur push into a cut onto the beat with a riser; 03 a 9 f zoom-through; 02 a zoom-out whoosh into a flash cut.
4. Montage bursts: 4 f per clip, 9 cuts in 1.2 s, each clip opening on one colour-negative frame [05].
5. Shorten toward the end: the final 10 s cut every 2.0-3.0 s [02]. Elsewhere the pace stays flat (D: hook = body = 1.69 s mean [08]).

### 3.4 Pause removal (numbers for the cutter)
- Keep words contiguous and cut gaps; sentence ends get ≈150 ms of silence (05: "podcast." tail 2.66 → "Most" 2.84). (synthesised default) keep [word.start − 40 ms, word.end + 60 ms], merge gaps < 120 ms, clamp sentence-end pauses to 150-250 ms [01 tool mapping, 05].
- Breaths may stay; silences may not [01].
- Allowed exception: one ≈370 ms dramatic pause right before a reveal [08 8.85-9.21 s].
- Whisper gaps are unreliable (contiguous by construction; missed words show up as fake 0.7-1.2 s gaps [04, 05]). Measure pauses on the vocal stem (< −35…−40 dBFS).

### 3.5 Ending and CTA
- Keyword CTA, visualised: comment bar typing "APP" + DM card delivering prompts.md [01]; "Ultimate Editors" typed at ≈21 chars/s + send ripple + DM auto-reply [02]; prompt bar typing "VIRAL" [03]; comment box + "Sent you the link" DM [04]; "BRAND" + teal send + DM bubble [06]; "ULTIMATE EDITORS" at 1.9 f/char + chime [07]; "EDIT" at 4 f/letter → check, then a "DM me "EDIT" to start" caption [10]; Save → Saved fill wipe [09].
- Music: the beat stops at the final price/CTA [02 60.23 s, 03 ≈50.2 s, 04 drums out 52.6-55.6, 07 bass out 57.3]; or the bed plays through a hard end [08]; or a 0.6-0.7 s fade [09, 10].
- End: no end card [01, 02, 03, 04, 06, 07, 08]; a logo + tagline pill held 2.5 s [05]; a 0.47 s hold [10]. 01 ends 0.35 s after the last word.

---

## 4. Design tokens

Hex sources: **(m)** = sampled/measured by an analyst; **(e)** = analyst estimate pending colors.py; **(t)** = target screenshot, approximate (user input, already used in `_setup/hf-smoke-test/index.html`); **(s)** = synthesised. Type sizes: cap/x-height/ink values are measured with `measure ink` unless marked; px font sizes derived from cap height assume Inter-like cap ≈ 0.73 em (s).

### 4.1 Family A — Light canvas (target look + 01 + 09)

```css
:root[data-family="light"] {
  /* ground & ink */
  --bg:            #ecebe7;  /* (t) target canvas. 01: flat off-white, luma 251, no gradient/grain (hex pending). 09: warm cream + radial highlight TL, peach glow BR (hex pending) */
  --ink:           #111111;  /* (t) heading black; 01 black text/UI; 09 uses deep-green ink instead (hex pending) */
  --muted:         #8a8a8a;  /* (t) kicker "passo 2"; 01 kicker mid-grey */
  --accent:        #d9542b;  /* (t) orange underline + handwritten labels */
  --accent-2:      #E0372D;  /* (m) 08 red marker underline */
  --line:          #1a1a1a;  /* (s) hand-drawn arrows; 01 connectors are thin dark grey ≈#222-#555 (e) */
  --card:          #ffffff;  /* 01 white cards / document card, soft shadow */
  --paper-alt:     #E7E8E1;  /* (m) 08 notes-board paper */
  --sticky:        #DBD3C0;  /* (m) 08 sticky note */
  --script-ink:    #0F1F18;  /* (m) 08 handwritten ink */
  --grid-line:     rgba(0,0,0,.06); /* (s) faint grid; 08 = 2 px grey grid every 96 px (m); 09 faint square grid on the plate */
  --grid-pitch:    96px;     /* (m) 08 */
  --watermark:     rgba(60,50,40,.06); /* 09 giant section word ≈5 % contrast (m contrast, colour s) */

  /* depth — no grain, no glow on light films [01, 09] */
  --shadow-card:   0 20px 60px rgba(60,40,20,.12);  /* (s) 09 tool mapping; 01 "soft, wide, low-opacity" */
  --shadow-soft-ui:0 30px 60px rgba(30,60,70,.18);  /* (s) 06 light paper world */

  /* type — target heading has no measurement; sizes below from 09/01/08 */
  --font-sans:     "Inter Tight", "Inter", system-ui, sans-serif;  /* 09 "Inter Tight / Satoshi-like" (inferred) */
  --font-display:  "Inter Tight", "Poppins", sans-serif;            /* target "bold geometric sans": candidate, user to pick (inferred) */
  --font-serif-it: "Instrument Serif", "Fraunces", serif;           /* 09 thin orange italic accent (inferred) */
  --font-hand:     "Caveat", cursive;                               /* 08 marker script; hw-write-title uses Caveat (inferred) */
  --font-mono:     "JetBrains Mono", "IBM Plex Mono", monospace;    /* 01 TOC numbers, 08 board body (inferred) */
  --fs-kicker:     44px;   /* (s) ≈ 09 kicker ≈45 px cap → ~60 px font; smoke test 44 px; target kicker is small/grey */
  --fs-heading:    120px;  /* (s) 09 hero "look" ≈130 px x-height; smoke test 120 px */
  --fs-accent:     180px;  /* 09 "AI-made" ≈180 px tall (pending check) */
  --fs-subline:    36px;   /* 09 ≈36 px (pending check) */
  --fs-label:      26px;   /* 09 HARD/SMOOTH labels ≈26 px; tracking +15 % */
  --fs-hand:       70px;   /* 08 board accent ≈70 px (127 px incl. underline) */
  --fs-mono:       40px;   /* 08 board body 40 px asc→desc */
  --fs-watermark:  300px;  /* 09 ≈300 px cap, cropped by the frame edge */
  --tracking-tight:-0.04em;/* (s) smoke test; 09 "tight (negative)" */
  --tracking-caps: 0.15em; /* 09 labels "+15 %" */

  /* shapes */
  --r-panel: 40px;  /* 09 panels ≈40 (pending check) */
  --r-card:  28px;  /* 09 analytics card ≈28 */
  --r-pill:  999px;
  --stroke-hand-underline: 8px;  /* (s) 09 ease curve is 6 px round-cap; smoke test 9 px */
  --stroke-hand-arrow:     4px;  /* (s) no arrow in corpus */
  --stroke-dashed-box:     3px;  /* (s) 07 dashed guides are 1-2 px; target boxes read heavier */
  --dash-box:     14 10;         /* (s) dash/gap — not measured anywhere */
  --stroke-connector: 2.5px;     /* 01 ≈2-3 px (pending check) */

  /* layout */
  --margin-x: 100px;   /* 01 ≈100-125 px (pending check); 09 panels use 41 px */
  --caption-y-canvas: 1444px; /* 01 layout A (canvas only) caption centre */
  --caption-y-panel:   898px; /* 01 layout B (talking-head panel present) */
  --head-panel-top:   1150px; /* 01 bottom talking-head panel top edge, full width, rounded top corners */
  --header-y:          300px; /* 01 "Dia 3" y≈300; 09 header y≈300 */
}
```

Target-look layout (synthesised from the screenshot description + 01/09 grids): kicker centred y≈300 → heading y≈360-480 → underline 0-30 px below the heading's baseline → 2×2 grid of dashed rounded boxes (each ≈ 400×300, gutter ≈ 40 px, inside the 100 px margins) → the orange rounded-square Claude tile centred between/below the rows → "vídeos" label below. Arrows start ≥ 20 px from a box edge and stop ≥ 20 px short of the tile.

### 4.2 Families B & C — Dark navy (03, 04, 05, 07, 10; 02 teal-dark)

```css
:root[data-family="dark"] {
  /* plate (05 measured; 10 measured) */
  --bg-top:      #05122e;  /* (m) 10 top */  /* 05: spotlight #33415e at (540,120) (m) */
  --bg-mid:      #172348;  /* (m) 05 mid (540,700) */
  --bg-side:     #111934;  /* (m) 05 */
  --bg-bottom:   #01050c;  /* (m) 10 bottom; 05 corners #060f1e */
  --bg-glow:     #112e61;  /* (m) 10 radial glow behind hero zone */
  --bg-warm:     #281e28;  /* (m) 05 warm blurred glow bottom-left */
  --grid-pitch:  92px;     /* (m) 10, 1 px lines only 1-2 RGB levels above bg, radial-masked */
  --plate: radial-gradient(at 50% 22%, var(--bg-glow) 0, transparent 45%),
           radial-gradient(at 15% 90%, rgba(190,90,40,.25) 0, transparent 35%),
           linear-gradient(var(--bg-top), var(--bg-bottom)); /* (s) merge of 05 + 10 tool mappings */

  /* surfaces */
  --card:        #122e62;  /* (m) 10 card top fill → #0b1f45 bottom */
  --card-2:      #202f56;  /* (m) 05 card */
  --window:      #04112a;  /* (m) 10 glass window fill */
  --border:      rgba(120,160,255,.25); /* (s) 10 1-2 px rim, top brighter (luma ≈90 vs 75) */
  --glass-blur:  20px;     /* (s) 02 backdrop-filter; 02 UI-scene background = talking head blurred σ 25-35 px + darkened luma 45→20 (e) */

  /* text */
  --text:        #e6eef7;  /* (m) 05 */   /* 10 #fbffff */
  --text-dim:    #9aa9c4;  /* (m) 10 previous card dims to this */
  --kicker:      #abbcde;  /* (m) 10 grey-blue kicker */
  --label:       #848ba4;  /* (m) 05 UI labels; 04 mono grey-blue #8A9AC0 (e) */

  /* ONE accent per film — pick one */
  --accent-orange: #ee7522; /* (m) 05; 02/03/07 orange (hex pending) */
  --accent-gold:   #F4B43C; /* (e) 04 */
  --accent-blue:   #86b9ff; /* (m) 10 italic accents, with blue glow */
  --accent-claude: #cd7b67; /* (m) 10 badge spark sample */
  --accent: var(--accent-orange);

  /* glow (on accents and active UI only) */
  --glow-accent: 0 0 18px rgba(238,117,34,.55);   /* (s) 04 gold glow radius 12-20 px (e) */
  --glow-blue:   0 0 30px rgba(110,160,255,.45);  /* (s) 10 tool mapping */
  --vignette: radial-gradient(ellipse at 50% 40%, transparent 55%, rgba(0,0,0,.55)); /* (s) every navy stage is vignetted [03, 04, 05, 07, 10] */

  /* type */
  --font-sans:     "Inter", system-ui, sans-serif;           /* captions/UI [03-08, 10] (inferred) */
  --font-heavy:    "Inter", "Archivo Black", sans-serif;     /* 800-900 headlines/hero numbers [04, 05, 08, 10] */
  --font-extended: "Archivo", "Montserrat", sans-serif;      /* use Archivo wdth 125 / Montserrat 900 for 02/03 extended black caps (Druk Wide/Monument class, inferred) */
  --font-serif-it: "Instrument Serif", serif;                /* thin/regular italic accent [03, 05, 07, 10] (inferred) */
  --font-serif-bi: "Playfair Display", "DM Serif Display", serif; /* bold italic accent [04, 06] (inferred) */
  --font-mono:     "JetBrains Mono", "IBM Plex Mono", monospace;  /* kickers/headers [04, 07] */

  --fs-caption:   44px;  /* 05 ink line 44 px; 04 40-46 px */
  --fs-accent:    72px;  /* 04 ≈1.6× caption; 03 ≈70-80 px; 05 serif ink 60-104 px */
  --fs-headline:  96px;  /* (s) 05 ascender 71 px; 10 bold sans x-height ≈75, line 108 */
  --fs-hero:      170px; /* 10 hero serif ≈170 px font (cap 113-117) */
  --fs-hero-num:  120px; /* (s) 04 hero number cap 75-90 px; 02 payoff caps 90-160 px */
  --fs-kicker:    54px;  /* 10 cap 38-41 px ≈52-56 px font */
  --fs-mono-kick: 16px;  /* 04 14-18 px, tracking .15-.25 em; 05 kicker 15 px caps orange */
  --fs-label:     18px;  /* 10 labels 12-18 px; 02 18-27 px wide caps */
  --tracking-mono: 0.2em;/* 04, 07 "wide (+20 %)" */

  /* shapes */
  --r-window: 36px;  /* (m) 10 */
  --r-card:   32px;  /* (m) 10; 03/04 24-32; 02 price card 40 */
  --r-row:    18px;  /* 02 rows 16-20 */
  --r-clip:   8px;   /* 10 timeline clips */
  --r-input:  68px;  /* 10 input pill = half its 137 px height */
  --border-w: 1px;   /* 1-2 px everywhere; active = 2 px accent + glow [02, 05] */

  /* layout */
  --margin-x: 80px;  /* 10 74-91 px; 03 ≥90; 02 ≈100; 04 ≈140; 05 list 48 */
  --badge: top 150px right 45px 402x56; /* 10 "Edited with Claude Opus 5.5" (m); 05: 404×81 at y 187 */
}
```

Per-film overrides (use only with that family variant):
- **02 dark teal + orange**: teal-lit slat wall; heavy extended white caps with a white→light-grey vertical gradient and a soft dark shadow; the orange payoff uses a gradient with glow (hex pending). Glass rows 870×120 px at pitch 156 px from y≈760.
- **06 mid-bright**: dark navy studio (luma ≈26) ↔ pale grey-teal paper world (luma ≈186-210, radial centre, vignette, diagonal window-blind stripes, leaf shadow, ≈40 px grid (pending check)); accent mint/teal; white soft-UI cards r≈30-40 px with long soft shadows.
- **08 bottle green (D)**: `--bg: radial-gradient(circle at 50% 45%, #183127, #0B1813 60%, #06100D)` (m); cards #193028→#0B1813 (m); hero text #EFF6ED (m); 3 px scanlines `repeating-linear-gradient(0deg, rgba(0,0,0,.12) 0 1px, transparent 1px 3px)` (period m, opacity s); end card #000 with #F0F0F0 text.

### 4.3 Shared layout grid (synthesised)
- Centre column x = 540 everywhere [01-10].
- Side margin 74-100 px for cards and text. Hero lines may run to 32-41 px from the edge [02, 09].
- Persistent chrome sits in the top 150-270 px (badge [05, 10], timer pill and mono header row [07]).
- Caption zones: talking head = chest/lower third, y 870-1490 [02, 04, 06, 08]; MG stage = above or below the hero object, y 300-600 or 1070-1450 [01, 03, 05, 08, 09].
- Nothing important below y≈1600 except decorative watermarks [07, 09] and the 01 talking-head panel. (synthesised: platform UI covers the bottom; not measured.)

---

## 5. Motion presets

Durations are given as frames (ms at 30 fps). "Default" is the value to use when unsure (synthesised from the measured range). Ease marks: (m) = fitted by `measure curve` or a per-frame track, (i) = inferred by eye. HF = HyperFrames registry item with a similar effect, verified to exist in `_setup/hf_catalog.json`; its built-in timings are **not** these numbers, so override them.

### 5.1 Preset table

| Preset | Applies to | Default (range) | Delay / stagger | From → to | Ease | Overshoot | Evidence | HF |
|---|---|---|---|---|---|---|---|---|
| wordBlurIn | caption & headline words | 6 f / 200 ms (3-9 f) | at word onset (voice); 2-6 f per word (no voice) | opacity 0→1, blur 10 px→0 (4-16), y +8→0 (0-12) | sine.out (m 08, 10) | 0 | 02-10 | blur-in, soft-blur-in, per-word-rise |
| captionLineBlurIn | caps caption line (Family C, 02) | 7 f / 233 ms | line 2 on its own word | opacity 0, blur 16 px → 1, 0 | power2.out (i) | 0 | 02 | focus-blur-resolve |
| maskWordReveal | two-tier caption words | 7 f (6-9) | at onset | clip inset(0 100% 0 0)→0 + blur 10→0 | power2.out (pending) | 0 | 03 | caption-clip-wipe |
| accentIn | accent phrase as one unit | 7 f (6-8) | on the stressed word | blur 10→0, scale 1.04→1, opacity 0→1 | power2.out (i) | 0 | 04, 05, 07 | caption-editorial-emphasis |
| charBlurIn | serif accent, hero name, handwritten label | 6 f per char (4-8) | 1 f (06, 10) – 2 f (09) | blur 12→0, y +3→0 or x −6→0 | sine.out / power1.out (m 10) | glow 6.5 % back.out(1.4) on first char (m 10) | 06, 09, 10 | hw-write-title (handwriting) |
| accentBlockWipe | accent word | block in 3 f, out 4 f | after line 1 | colour block scaleX 0→1 (left) then 1→0 (right), word revealed under it | power3.inOut (i) | 0 | 07 | lt-mask-reveal |
| karaokeWord | hook kicker | colour swap on the next word | per word | new word accent colour → white | step | 0 | 03 | caption-pill-karaoke (style differs) |
| groupBlurOut | caption block, scene layer | 4 f (3-6); 10 f (9-11) without voice | starts 100-170 ms before the next sentence [05] | opacity 1→0, blur 0→10 px (20 px in 09), y 0→−10 [03] | power1.in (i) | 0 | 03-07, 09 | blur-out-up |
| scalePop | tiles, pills, thumbnails, badges, logo tile | 8 f (4-12) | 1-3 f tiles [01]; 2-3 f grid [04]; 0.15 s avatars [06] | scale 0.6-0.9→1, opacity 0→1, blur 8→0 | back.out(1.4-2.3) (m 05, 10) | 6.5-6.6 % (m) | 01, 04, 05, 06, 07, 10 | — |
| photoDrop | photos, polaroids, sticky notes | 5 f | 7 f, then 6 f | scale 0.93→1, opacity 0.45→1, blur→0 | power2.out (m) | 0 | 08 | paper-collage-reveal |
| cardIn | glass/UI cards, windows | 10 f (5-15) container; children +4/+8/+12 f, 8 f each | 1.0 s between stacked cards [10]; rows 0.3-0.4 s [02] | blur 12→0, opacity 0→1, scale 0.95→1 [07] or y +20 [04] / +64 [06] | power2.out; container back.out(0.5) (m 10) | ≤ 3 % (s) | 02, 04, 06, 07, 10 | soft-blur-in, stagger-cascade |
| whiteHotIn | payoff headline or card | 6 f (4-8) | on cut or beat | white + bloom → final colour/content | power1.out (i) | 0 | 02, 03 | gloss-sweep (related) |
| itemGrow | checklist item | 5 f (text 8 f) | 0.53 s apart | width 17 %→100 %, height 33 %→100 % from centre | linear / power1.in (m) | 0 | 05 | — |
| morphExpand | pill → window, card → card, prompt → page | 19 f core, 30 f total (6-19 f core) | old content blurs out over 10 f; growth starts +7 f; new content at +16 f | box x/y/w/h/radius: 521×102 r51 → 905×965 r36 | power1.out (m) | 0 | 10 (01 cardExpand 10 f; 05 heroMorph 6-18 f; 03 8-14 f) | modal-morph, morph-swap |
| sceneBlurIn | first frames after any cut | 4 f (2-6); scale settle 9-10 f | at the cut | blur 15-30 px→0, scale 1.03→1 | power2.out | 0 | 02, 03, 06, 07, 08 | focus-blur-resolve |
| punchIn | talking head | 20 f (15-23) | on the payoff word | scale 1→1.03-1.086, origin ≈ (47 %, 55 %) chin/upper chest | power1.out (m) | 0 | 02 (06 creeps) | push-in |
| presenterCreep | talking head shot | whole shot, 1.2-6 s | from cut | scale 1→1.03-1.065 | linear | 0 | 06; 08 board +5.8 % / 62 f | push-in |
| canvasTravel | camera on an infinite canvas | ≈31 f: zoom-out 15 f (12-23), pan 24 f (21-28), zoom-in 16 f (13-33), overlapping | starts 0-3 f after the connector dot appears | scale 1→0.38-0.70→next zoom; pan 600-1150 px | zoom sine.inOut, pan power2.inOut (m whole-frame) | 0 | 01 | ui-focus-zoom, pan-stations |
| camPullBack | reveal of a whole graphic | 43 f (19-43) | — | scale 2.24→1 (02: −12.2 % + 250 px; 05: −21.6 %) | power2.out / power1.out (m) | 0 | 02, 05, 06 | pull-back-reveal |
| heroPush | push to one card, defocus others | 30 f (27-35) | — | scale 1→1.43-1.45 + pan to card; siblings blur 6 px | power1.out / linear (m) | 0 | 06 | parallax-zoom, focus-swap |
| gridPan | thumbnail wall tour | 25 f | every 1.2-1.3 s | translate ≈(±160, −155) px | power1.out (m) | 0 | 02 | pan-stations |
| blurDissolve | scene A → B (no cut) | 10 f (4-18) | B starts 1-3 f before A ends; starts ≈4 f before the sentence | A: blur 0→20 px (12-24), fade out; B: blur 20→0, fade in | sine.inOut (i) | 0 | 04, 05, 06, 07, 09 | transitions-blur |
| zoomBlurPushCut | exit into a hard cut | 16 f (14-16) then cut | cut 50 ms before a beat [10] | scale 1→1.09, y 0→−25, blur 0→12 px (mostly last 4 f), opacity held at 1 | scale power2.in, blur expo.in (m) | 0 | 10 | cinematic-zoom |
| zoomThrough | exit into a hard cut via an icon | 9 f + 4 f blur-in after the cut | — | scale 1→5, blur 0→20 px | power2.in (i) | 0 | 03 | zoom-through-transition |
| flash | accent on a cut or drop | 3 f (1-3) | on a beat drop / end of a riser | white overlay 0.35-1.0 → 0 | step / expo.out (i) | — | 03 (1 f), 04 (3 × 1 f), 06 (3 f), 08 (2 f), 10 (3 f) | flash-through-white, editorial-flash-overlay |
| lightLeak | big section change | 24 f | 73 ms after the music drop | streaks 7 f → bloom +29.5 luma → defocus 6 f → new headline blurs in | — | — | 10 | light-leak, organic-light-leak-overlay |
| invertStrobe | Family D cuts | 5 f | — | [neg out] [neg+blur in] [blur] [neg] [clean] | step | — | 08 (05 negative first frame of 4 f clips) | — |
| glitchIn / glitchOut | brand words / overlay exit | 3-7 f / 10 f | re-fire pulse 3 f | RGB split ±6-8 px / slices ±20-60 px | steps | — | 02, 03 | rgb-glitch-text, glitch |
| panelSlideIn/Out | talking-head bottom panel, split screens | in 8 f (5-18), out 12 f (7-39) | in on the sentence onset −0.1 s | y +770→0 [01]; +450/+586/+881 px [04, 02]; split build scale→0.70-0.79, y −217…−237 [06] | in power2.out / expo.out; out power2.inOut / expo.out | 0 | 01, 02, 04, 06 | panel-reveal |
| sceneSlide | lateral page/scene push | 6 f (4-8) fast, or 36 f settle | — | x 0→−100 % with motion blur | power3.out (m 06) | 0 | 01 (iOS push), 06, 07 | page-slide, directional-wipe, whip-pan-cut |
| pipShrink / cardify | talking head → card | 24 f (23-30) | — | scale 1→0.39-0.578, radius 0→24-40 px | power1.in (04, 07) / power1.out (03) (m) | 0 | 03, 04, 07 | parallax-unzoom |
| lineDraw | connector path | 10 f (10-20) | after its start dot pops | dashoffset len→0; fade out ≈1 s after arrival | power1.inOut (i) | 0 | 01 | hw-pipeline (hand-drawn) |
| underlineDraw | hand-drawn underline | stub at 0 f (≈18 % length), draw 11 f starting +7 f | after the keyword | width 152→844 px | sine.out (m) | 0 | 08 | hw-underline |
| strokeDrawOn | outline box, big glyph | 6 f (4-6); glyph: draw 4 f, hold 5 f, fill 2 f | — | dashoffset 100 %→0 (+ fill 0→1) | power1.inOut / linear (i) | 0 | 02, 03 | hw-box-label |
| dashedReveal | dashed lines, dashed boxes | 12 f | dots pop after | mask/clip reveal (never dashoffset on a dashed stroke) | power1.inOut (s) | 0 | 07 | hw-box-label |
| curveDraw + headDot | chart/ease curves, routes | 15 f (4-33) | — | dashoffset + a dot riding the tip | power1.out (s) | 0 | 04 (≈33 f), 05 (22 f), 09 (≈15 f), 10 route (4 f) | chart-story |
| strikeDraw | strike-through | 6 f (6-8) | on the word | scaleX 0→1 from left | power2.out (i) | 0 | 02, 05 | hw-underline (strikethrough) |
| highlightSweep | marker bar, row highlight, button fill | 6 f (2-6) | on the keyword | scaleX 0→1 (left or centre) / clip inset 100 %→0 | power2.out (s) | 0 | 01, 06, 07, 09 | marker-highlight, inline-highlight |
| countUp | stats, prices, timers | 25 f (13-48) | — | n0 → n1 | expo.out (02, 06) / power2.out (03) | 0 (count-up lands with a pulse) | 01, 02, 03, 05, 06, 07 | count-up |
| digitRoll / odometer | hero number | 61-64 f | digits lock left→right every 0.25-0.5 s | blurred grey rolling → locked accent + glow | power3.out (i) | 0 | 02, 04 | slot-machine-roll |
| typeOn | prompts, comment bars, UI text | 21 chars/s (7.5-45) | caret blinks | substring 0→n, no blur | steps | — | 02, 03, 04, 06, 07, 08, 10 | typewriter, typed-prompt |
| typeToSpeech | prompt text that mirrors the VO | each word at its Whisper start | char interval = word duration / chars | text appended word by word | steps | — | 01 | typed-prompt |
| checkTick | checklist rows | 5 f (3-6) | 0.3-0.4 s apart | ring → filled accent disc + tick, scale 0.6→1 | back.out (i) | small | 02, 03, 06 | success-check |
| toggle | iOS toggle | knob 8 f (4-15) + ripple 6 f | icon pops +0.5 s | knob x, track grey→accent; ripple scale 0→1.5, fade | power2.inOut (i) | 0 | 02, 03 | toggle-flip, settings-toggle-flow |
| tapRing / cursor | taps, clicks | 5 f (4-6); cursor travel 15 f | — | ring scale 0.6→1, opacity 0→0.35→0 | power1.out (i) | 0 | 01, 02 | oversized-cursor, magnetic-cursor |
| dimPrev | previous card/row | 5 f (4-6) | with the next card | text #fbffff → #9aa9c4 | sine.inOut (i) | 0 | 06, 10 | — |
| smoothSlide (the rule) | any travelling element | 1.5 s nominal, settles ≈1.27 s | — | x −860→0, motion blur on the fast phase | expo.out (m): 75 % at 0.3 s, 90 % at 0.5 s | 0 | 09 | motion-blur |
| orbit / live loops | decorative motion during holds | 12, 15.6, 21.8 s per turn | — | rotate 360° | none | 0 | 10 | — |

### 5.2 Code-ready presets (GSAP 3, HyperFrames, 30 fps)

```js
// presets.js — house-style motion presets. Import into a HyperFrames composition script.
// Every function writes into a paused GSAP timeline `tl` at absolute time `at` (seconds).
// Seek-safe: no repeat:-1, no Date/random at play time (seed any randomness).
export const FPS = 30;
export const F = (f) => f / FPS;

/* ───────────── TEXT ───────────── */

// R1 house entrance. (m) 10: per-frame opacity .20/.43/.61/.74/.88/.96/1, blur 8/6/4/2/2/1/1 px, dy +9/+6/+3/+3/+3/+3/0 (7 f, sine.out)
// (m) 08: 5 f sine.out. Range 3-9 f, blur 4-16 px, y 0-12 px.
export function wordBlurIn(tl, el, at, { dur = 6, blur = 10, y = 8, ease = "sine.out" } = {}) {
  tl.fromTo(el, { autoAlpha: 0, filter: `blur(${blur}px)`, y },
                { autoAlpha: 1, filter: "blur(0px)", y: 0, duration: F(dur), ease }, at);
}

// No-voice text (Families A/B without VO): words 2-6 f apart [09: 3 f title, 2 f sub-lines; 10: 4-6 f].
export function wordsStagger(tl, words, at, { stagger = 3, ...o } = {}) {
  words.forEach((w, i) => wordBlurIn(tl, w, at + F(i * stagger), o));
}

// 02 caps caption line: 7 f, 16 px, line 2 appended under line 1 on its own word (line 1 does not move).
export const captionLineBlurIn = (tl, line, at) =>
  wordBlurIn(tl, line, at, { dur: 7, blur: 16, y: 0, ease: "power2.out" });

// 03 two-tier caption words: left→right mask + blur, 6-9 f.
export function maskWordReveal(tl, el, at, { dur = 7 } = {}) {
  tl.fromTo(el, { autoAlpha: 0, filter: "blur(10px)", clipPath: "inset(0 100% 0 0)" },
                { autoAlpha: 1, filter: "blur(0px)", clipPath: "inset(0 0% 0 0)", duration: F(dur), ease: "power2.out" }, at);
}

// 04/05/07 accent phrase as one unit.
export function accentIn(tl, el, at, { dur = 7 } = {}) {
  tl.fromTo(el, { autoAlpha: 0, filter: "blur(10px)", scale: 1.04 },
                { autoAlpha: 1, filter: "blur(0px)", scale: 1, duration: F(dur), ease: "power2.out" }, at);
}

// Per-character blur-in. 06: 5 f/char, 1 f stagger, x −6. 09: ≈4 f, 2 f stagger. 10: 8 f, 1 f stagger, y +3 (first chars blurrier).
export function charBlurIn(tl, chars, at, { dur = 6, stagger = 1, blur = 12, x = 0, y = 3, ease = "sine.out" } = {}) {
  tl.fromTo(chars, { autoAlpha: 0, filter: `blur(${blur}px)`, x, y },
                   { autoAlpha: 1, filter: "blur(0px)", x: 0, y: 0, duration: F(dur), ease, stagger: F(stagger) }, at);
}

// 07 accent word under a solid accent block (block visible ≈6-7 f).
export function accentBlockWipe(tl, word, block, at) {
  tl.set(word, { autoAlpha: 0 }, at)
    .fromTo(block, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: F(3), ease: "power3.inOut" }, at)
    .set(word, { autoAlpha: 1 }, at + F(3))
    .set(block, { transformOrigin: "100% 50%" }, at + F(3))
    .to(block, { scaleX: 0, duration: F(4), ease: "power3.inOut" }, at + F(3));
}

// Group exit. Voice films 3-6 f; 09 (no voice) 9-11 f with 20 px blur and no y.
export function groupBlurOut(tl, el, at, { dur = 4, blur = 10, y = -10, ease = "power1.in" } = {}) {
  tl.to(el, { autoAlpha: 0, filter: `blur(${blur}px)`, y, duration: F(dur), ease }, at);
}

/* ───────────── ELEMENTS / UI ───────────── */

// (m) 05 thumbnail: back.out(2.3), 6.6 % overshoot, settles 12 f; (m) 10 "R": back.out(1.4), 6.5 %.
export function scalePop(tl, els, at, { dur = 8, from = 0.7, stagger = 2, ease = "back.out(1.4)" } = {}) {
  tl.fromTo(els, { autoAlpha: 0, scale: from, filter: "blur(8px)" },
                 { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: F(dur), ease, stagger: F(stagger) }, at);
}

// (m) 08 polaroids: 5 f power2.out, opacity .45→1, +7 % width; stagger 7 f then 6 f.
export function photoDrop(tl, el, at) {
  tl.fromTo(el, { autoAlpha: 0.45, scale: 0.93, filter: "blur(8px)" },
                { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: F(5), ease: "power2.out" }, at);
}

// Card + children. 10 (m): container ≈14 f back.out(0.5), children at +4/+8/+12 f, 8 f sine.out.
// 07: 5 f, scale .95. 04: 8-10 f, y +20. 06: 15 f, y +64, power1.out.
export function cardIn(tl, card, children, at, { dur = 10, blur = 12, y = 20, scale = 0.97, ease = "power2.out" } = {}) {
  tl.fromTo(card, { autoAlpha: 0, filter: `blur(${blur}px)`, y, scale },
                  { autoAlpha: 1, filter: "blur(0px)", y: 0, scale: 1, duration: F(dur), ease }, at);
  if (children && children.length)
    tl.fromTo(children, { autoAlpha: 0, filter: "blur(8px)" },
                        { autoAlpha: 1, filter: "blur(0px)", duration: F(8), ease: "sine.out", stagger: F(4) }, at + F(4));
}
export const cardOut = (tl, card, at, dur = 8) => groupBlurOut(tl, card, at, { dur, blur: 16, y: 0 });

// 02/03 white-hot payoff: overexposed white + bloom cools to the final colour in 4-8 f.
export function whiteHotIn(tl, el, at, { color = "#ee7522", dur = 6 } = {}) { // GSAP cannot tween var(); pass a hex
  tl.fromTo(el, { autoAlpha: 1, color: "#ffffff", textShadow: "0 0 40px #ffffff" },
                { color, textShadow: "0 0 18px rgba(238,117,34,.55)", duration: F(dur), ease: "power1.out" }, at);
}

// (m) 10 pill → window. Old content defocuses 10 f; box grows from +7 f for 19 f; new content from +16 f.
export function morphExpand(tl, box, oldContent, newContent, at, to = { left: 87, top: 558, width: 905, height: 965, borderRadius: 36 }) {
  tl.to(oldContent, { autoAlpha: 0, filter: "blur(20px)", duration: F(10), ease: "power1.in" }, at)
    .to(box, { ...to, duration: F(19), ease: "power1.out" }, at + F(7))
    .fromTo(newContent, { autoAlpha: 0, filter: "blur(12px)" }, { autoAlpha: 1, filter: "blur(0px)", duration: F(8), ease: "sine.out" }, at + F(16));
}

// Checklist tick (02 ≈3 f per tick, 0.3-0.4 s apart; 03 3 f highlight + 4-6 f check, 0.4 s apart).
export function checkTick(tl, row, disc, tick, at, accent = "#ee7522") {
  tl.to(row, { backgroundColor: "rgba(255,255,255,.06)", duration: F(3) }, at)
    .fromTo(disc, { scale: 0.6, backgroundColor: "transparent" }, { scale: 1, backgroundColor: accent, duration: F(5), ease: "back.out(1.7)" }, at + F(1))
    .fromTo(tick, { autoAlpha: 0 }, { autoAlpha: 1, duration: F(2) }, at + F(3));
}

// Toggle (02): knob 8-15 f power2.inOut, track → accent, ripple 0→1.5 & fade in 6 f.
export function toggleOn(tl, knob, track, ripple, at, travel = 44, accent = "#ee7522") {
  tl.to(knob, { x: travel, duration: F(9), ease: "power2.inOut" }, at)
    .to(track, { backgroundColor: accent, duration: F(6) }, at + F(3))
    .fromTo(ripple, { scale: 0, autoAlpha: 0.6 }, { scale: 1.5, autoAlpha: 0, duration: F(6), ease: "power1.out" }, at + F(6));
}

// Tap ring (01): 4-6 f, scale .6→1, opacity 0→.35→0.
export function tapRing(tl, ring, at) {
  tl.fromTo(ring, { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 0.35, duration: F(2), ease: "power1.out" }, at)
    .to(ring, { autoAlpha: 0, duration: F(3) }, at + F(2));
}

// Counters. 02 (m-ish): $1,200→$299 in 25 f expo.out (907 @+3 f, 377 @+10 f, 301 @+17 f). 06: 36-48 f expo.out. 03: 13-36 f power2.out.
export function countUp(tl, el, from, to, at, { dur = 25, ease = "expo.out", fmt = (v) => Math.round(v).toLocaleString("en-US") } = {}) {
  const o = { v: from };
  tl.to(o, { v: to, duration: F(dur), ease, onUpdate: () => { el.textContent = fmt(o.v); } }, at);
}

// Type-on. cps: 02 ≈21, 03 ≈23, 06 ≈20, 07 12.5-16, 08 23-45, 10 7.5 (4 f/letter, no blur on letters).
export function typeOn(tl, el, text, at, { cps = 21 } = {}) {
  const o = { n: 0 };
  tl.to(o, { n: text.length, duration: text.length / cps, ease: "none",
             onUpdate: () => { el.textContent = text.slice(0, Math.floor(o.n)); } }, at);
  return at + text.length / cps;
}
// 01 type-to-speech: each Whisper word appended at its start (e.g. "Eu quero criar u" while "um" is spoken).
export function typeToSpeech(tl, el, words) {
  let acc = "";
  words.forEach((w) => { acc += (acc ? " " : "") + w.word.trim(); const s = acc; tl.call(() => { el.textContent = s; }, null, w.start); });
}

// Decorative orbit without repeat:-1 (seek-safe): degrees accumulated over the clip length. 10: 12 / 15.6 / 21.8 s per turn.
export function orbit(tl, wrap, start, dur, secondsPerTurn = 12) {
  tl.fromTo(wrap, { rotation: 0 }, { rotation: (360 * dur) / secondsPerTurn, duration: dur, ease: "none" }, start);
}

/* ───────────── CAMERA ───────────── */
// Structure: <div id="camera" style="transform-origin:540px 960px"><div id="canvas"> …scenes at absolute coords… </div></div>
// Move #canvas (x,y) to bring a node's centre to (540,960); scale #camera.

// 01 canvas travel (m whole-frame): zoom-out to 0.38-0.70 in 12-23 f sine.inOut; pan 600-1150 px in 21-28 f power2.inOut; zoom-in 13-33 f.
export function canvasTravel(tl, camera, canvas, at, node /* {x,y} centre in canvas px */, { outScale = 0.55, inScale = 1 } = {}) {
  tl.to(camera, { scale: outScale, duration: F(15), ease: "sine.inOut" }, at)
    .to(canvas, { x: 540 - node.x, y: 960 - node.y, duration: F(24), ease: "power2.inOut" }, at + F(3))
    .to(camera, { scale: inScale, duration: F(16), ease: "sine.inOut" }, at + F(15));
}

// 02 punch-in on payoff words (+3.2…+8.6 % / 15-23 f, power1.out, origin chin/upper chest).
export function punchIn(tl, th, at, { amount = 0.07, dur = 20, origin = "47% 55%" } = {}) {
  tl.to(th, { scale: 1 + amount, duration: F(dur), ease: "power1.out", transformOrigin: origin }, at);
}
// 06 slow creep over the whole talking-head shot (+3.1…+6.5 %, linear). Reset on the next cut.
export function presenterCreep(tl, th, start, dur, amount = 0.04) {
  tl.fromTo(th, { scale: 1 }, { scale: 1 + amount, duration: dur, ease: "none" }, start);
}
// 06 pull-back reveal (2.24 → 1 in 43 f power2.out) and hero push (1 → 1.44 in 27-35 f, siblings defocus 6 px).
export function camPullBack(tl, world, at, { from = 2.24, dur = 43 } = {}) {
  tl.fromTo(world, { scale: from, filter: "blur(6px)" }, { scale: 1, filter: "blur(0px)", duration: F(dur), ease: "power2.out" }, at);
}
export function heroPush(tl, world, siblings, at, { scale = 1.44, x = 0, y = 0, dur = 30 } = {}) {
  tl.to(world, { scale, x, y, duration: F(dur), ease: "power1.out" }, at)
    .to(siblings, { filter: "blur(6px)", duration: F(dur * 0.6) }, at);
}

/* ───────────── TRANSITIONS ───────────── */

// Blur dissolve (no cut). 04: 8-15 f, 24 px; 05: 4-8 f, ≈12 px, start ≈4 f before the sentence; 07: out 9 f / 20 px, crossfade 1-4 f, in 5 f; 09: 17 f.
export function blurDissolve(tl, A, B, at, { out = 8, inn = 7, overlap = 2, blur = 20 } = {}) {
  tl.to(A, { autoAlpha: 0, filter: `blur(${blur}px)`, duration: F(out), ease: "sine.in" }, at)
    .fromTo(B, { autoAlpha: 0, filter: `blur(${blur}px)` }, { autoAlpha: 1, filter: "blur(0px)", duration: F(inn), ease: "sine.out" }, at + F(out - overlap));
}

// First frames after a hard cut (02 5 f, 03 3-4 f + scale settle 9-10 f, 06 2-4 f, 07 5 f, 08 5-6 f).
export function sceneBlurIn(tl, scene, cutAt, { blur = 24, dur = 4, settle = 10, scale = 1.03 } = {}) {
  tl.set(scene, { autoAlpha: 1 }, cutAt)
    .fromTo(scene, { filter: `blur(${blur}px)` }, { filter: "blur(0px)", duration: F(dur), ease: "power2.out" }, cutAt)
    .fromTo(scene, { scale }, { scale: 1, duration: F(settle), ease: "power2.out" }, cutAt);
}

// (m) 10 zoom-blur push into a hard cut: 16 f, scale 1→1.09 power2.in, blur 0→12 px expo.in, y −25, no fade.
export function zoomBlurPushCut(tl, scene, cutAt, { dur = 16, origin = "49% 69%" } = {}) {
  const s = cutAt - F(dur);
  tl.to(scene, { scale: 1.09, y: -25, duration: F(dur), ease: "power2.in", transformOrigin: origin }, s)
    .to(scene, { filter: "blur(12px)", duration: F(dur), ease: "expo.in" }, s)
    .set(scene, { autoAlpha: 0 }, cutAt);
}
// 03 zoom-through: 9 f scale ×5, blur → 20 px, power2.in; then sceneBlurIn on the next scene.
export function zoomThrough(tl, target, next, cutAt) {
  tl.to(target, { scale: 5, filter: "blur(20px)", duration: F(9), ease: "power2.in" }, cutAt - F(9))
    .set(target, { autoAlpha: 0 }, cutAt);
  sceneBlurIn(tl, next, cutAt, { blur: 30, dur: 4 });
}

// Flash (1-3 f). 06: +88/+88/+45 luma (hold 2 f, decay 1 f); 10: +29.5 luma, 3 f decay; 03: 1 full white frame.
export function flash(tl, overlay, at, { peak = 0.6, hold = 1, decay = 2, color = "#ffffff" } = {}) {
  tl.set(overlay, { backgroundColor: color, autoAlpha: peak }, at)
    .to(overlay, { autoAlpha: 0, duration: F(decay), ease: "expo.out" }, at + F(hold));
}

// (m) 08 invert strobe around cut frame N: [N-1 neg] [N neg+blur] [N+1 blur] [N+2 neg] [N+3 clean].
export function invertStrobe(tl, outScene, inScene, cutAt) {
  const f = F(1);
  tl.set(outScene, { filter: "invert(1)" }, cutAt - f)
    .set(outScene, { autoAlpha: 0 }, cutAt)
    .set(inScene, { autoAlpha: 1, filter: "invert(1) blur(12px)" }, cutAt)
    .set(inScene, { filter: "blur(12px)" }, cutAt + f)
    .set(inScene, { filter: "invert(1)" }, cutAt + 2 * f)
    .set(inScene, { filter: "none" }, cutAt + 3 * f);
}

// 02 glitch-in (3-7 f): two coloured copies offset ±7 px, stepped.
export function glitchIn(tl, el, red, cyan, at, { frames = 5 } = {}) {
  tl.set(el, { autoAlpha: 1 }, at);
  for (let i = 0; i < frames; i++) {
    const on = i % 2 === 0, t = at + F(i);
    tl.set(red, { autoAlpha: on ? 0.8 : 0, x: on ? -7 : 0 }, t).set(cyan, { autoAlpha: on ? 0.8 : 0, x: on ? 7 : 0 }, t);
  }
  tl.set([red, cyan], { autoAlpha: 0, x: 0 }, at + F(frames));
}

// Talking-head bottom panel (01): in 5-10 f power2.out on the sentence onset −0.1 s; out 7-18 f power2.inOut.
export function panelIn(tl, panel, at, { dist = 770, dur = 8 } = {}) {
  tl.fromTo(panel, { y: dist }, { y: 0, duration: F(dur), ease: "power2.out" }, at);
}
export function panelOut(tl, panel, at, { dist = 770, dur = 12 } = {}) {
  tl.to(panel, { y: dist, duration: F(dur), ease: "power2.inOut" }, at);
}
// 06 split build: graphic scene → top panel (scale .70-.79, y −217…−237, 7-12 f expo.out); presenter focus-in ≈8 f.
export function splitBuild(tl, graphic, presenter, at) {
  tl.to(graphic, { scale: 0.75, y: -230, duration: F(9), ease: "expo.out" }, at)
    .fromTo(presenter, { autoAlpha: 0, filter: "blur(15px)" }, { autoAlpha: 1, filter: "blur(0px)", duration: F(8), ease: "power2.out" }, at + F(2));
}

// Lateral push. Fast: 6 f power3.out + blur during the move (01 iOS push 4-6 f; 06 −487 px / 7 f; 07 6-8 f). Slow: 36 f power3.out (06).
export function sceneSlide(tl, strip, at, { dx = -1080, dur = 6, blur = 8 } = {}) {
  tl.to(strip, { x: `+=${dx}`, duration: F(dur), ease: "power3.out" }, at)
    .fromTo(strip, { filter: `blur(${blur}px)` }, { filter: "blur(0px)", duration: F(dur), ease: "power2.in" }, at);
}

// PiP / card-ify the talking head. 07: →0.39 / 28 f power1.in; 04: →0.578, y +138 / 24 f power1.in; 03: →0.44 / 23 f power1.out.
export function pipShrink(tl, th, at, { scale = 0.44, radius = 40, x = 0, y = 0, dur = 24, ease = "power1.in" } = {}) {
  tl.to(th, { scale, x, y, borderRadius: radius / scale, duration: F(dur), ease }, at);
}

// The 09 rule as an ease: 90 % of the move in the first 20 % of the time. Use for "invisible stop" moves.
export const ninetyAt20 = (u) => 1 - Math.pow(0.1, u / 0.2);
export function smoothSlide(tl, el, at, { x = -860, dur = 1.5, ease = "expo.out" /* (m) 09 */ } = {}) {
  tl.fromTo(el, { x }, { x: 0, duration: dur, ease }, at)
    .fromTo(el, { filter: "blur(6px)" }, { filter: "blur(0px)", duration: 0.3, ease: "power2.out" }, at);
}

/* ───────────── DRAW-ONS (hand-drawn target look) ───────────── */
// PITFALL: an SVG stroke with stroke-linecap="round" shows a 1 px dot when dashoffset = length.
// Keep the path hidden until its draw starts.
export function prepStroke(path) {
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, autoAlpha: 0 });
  return len;
}
export function drawStroke(tl, path, at, { dur = 10, ease = "power1.inOut" } = {}) { // 01 connector ≈10 f power1.inOut
  prepStroke(path);
  tl.set(path, { autoAlpha: 1 }, at).to(path, { strokeDashoffset: 0, duration: F(dur), ease }, at);
}

// (m) 08 marker underline: a stub (≈18 % of length) appears, then the draw runs 11 f sine.out starting 7 f later.
export function hwUnderline(tl, path, at) {
  const len = prepStroke(path);
  tl.set(path, { autoAlpha: 1, strokeDashoffset: len * 0.82 }, at)
    .to(path, { strokeDashoffset: 0, duration: F(11), ease: "sine.out" }, at + F(7));
}

// (s) Hand-drawn arrow: shaft 12 f power1.inOut (01 connector 10 f; 09 curve ≈15 f), then the two head strokes 3 f each.
export function hwArrow(tl, shaft, headA, headB, at, { shaftDur = 12 } = {}) {
  drawStroke(tl, shaft, at, { dur: shaftDur });
  drawStroke(tl, headA, at + F(shaftDur - 1), { dur: 3, ease: "power2.out" });
  drawStroke(tl, headB, at + F(shaftDur + 1), { dur: 3, ease: "power2.out" });
}

// (s) Dashed rounded box: dashoffset cannot draw a dashed stroke, so reveal it through a mask path
// drawn with the same geometry (07 revealed its dashed grid with a clip/mask, ≈12 f).
//   <mask id="m1"><path id="m1p" d="…same rect…" stroke="#fff" stroke-width="12" fill="none"/></mask>
//   <path d="…" stroke="#111" stroke-width="3" stroke-dasharray="14 10" fill="none" mask="url(#m1)"/>
export function dashedBoxReveal(tl, maskPath, at, { dur = 12 } = {}) {
  drawStroke(tl, maskPath, at, { dur, ease: "power1.inOut" });
}

// Curve with a riding head dot (05 22 f; 09 ≈15 f).
export function curveDraw(tl, path, dot, at, { dur = 15, ease = "power1.out" } = {}) {
  const len = prepStroke(path);
  const o = { p: 0 };
  tl.set([path, dot], { autoAlpha: 1 }, at)
    .to(o, { p: 1, duration: F(dur), ease, onUpdate: () => {
      path.style.strokeDashoffset = len * (1 - o.p);
      const pt = path.getPointAtLength(len * o.p); gsap.set(dot, { x: pt.x, y: pt.y });
    } }, at);
}

// Strike / highlight bars (05 strike 6 f power2.out; 09 button fill 6 f; 01 row highlight 2 f).
export function barSweep(tl, bar, at, { dur = 6, origin = "0% 50%" } = {}) {
  tl.fromTo(bar, { scaleX: 0, transformOrigin: origin }, { scaleX: 1, duration: F(dur), ease: "power2.out" }, at);
}
```

### 5.3 Target-look scene ("passo 2 · ferramentas"), timed with the presets (synthesised)

| t (from scene start) | Event | Preset | SFX |
|---|---|---|---|
| −0.43 s → 0 | camera arrives from the previous step (if canvas) | canvasTravel (≈31 f) | big whoosh + low thump starting +60…+210 ms after the move starts [01] |
| 0.00 | kicker "passo 2" (grey) | wordBlurIn 6 f | none (text reveals are mostly silent in 01) or a soft tick [09] |
| 0.10 | heading "ferramentas" | charBlurIn 6 f, 1 f stagger (or wordBlurIn 7 f) | soft pop at +13 ms [09] |
| 0.45 | orange underline | hwUnderline (stub, +7 f, 11 f sine.out) | marker tick +60 ms, marker stroke +157 ms [08] |
| on each tool word in the VO | dashed box N | dashedBoxReveal 12 f, then the icon draws (drawStroke 10 f), the name wordBlurIn, the orange label charBlurIn 2 f stagger | pop or tick ±30 ms of the box's first frame [07, 09] |
| boxes 1-4 | spacing | follow speech; when listed without speech, 0.3-0.4 s apart [02, 03] | — |
| after box 4 | 4 arrows into the centre | hwArrow 12 f + 2×3 f, 3-4 f apart | short whoosh per arrow leading by 50-100 ms (s) |
| arrows land | Claude tile | scalePop 8 f back.out(1.4) | low thump or sub hit at 0 ms [02, 07] |
| +0.3 s | "vídeos" | wordBlurIn 6 f | — |
| exit | whole scene | groupBlurOut 4-10 f, or the next canvasTravel | — |

---

## 6. Caption spec

### 6.1 Per family

| | A. Light canvas (01; 09 no-voice) | B/C two-tier (03, 04, 05, 06, 07, 10) | C keyword caps (02) | D hero-word (08) |
|---|---|---|---|---|
| Words per state | **1 word** per state, 4.1 states/s [01] · no voice: 1-3 words/line, 2-3 lines [09] | line 1: 2-7 words appear one by one; line 2: 1-3-word accent; optional line 3: 1-5 words | 1-3 words/line (median 2), ≤ 2 lines, median 3 per card; ≈47 % of spoken words shown | 1 word per card (fixed pairs like "an entire") |
| Typography | black neo-grotesk, medium (pending check), lowercase as spoken, proper nouns capitalised, no punctuation [01] · 09: heavy dark sans + thin orange italic serif | white sans 500-600 (Inter-like) + italic serif accent: thin/regular (Instrument Serif-like) [03, 05, 07, 10] or bold italic (Playfair-like) [04, 06] | extended black caps, white→light-grey gradient, soft dark shadow; cap ≈70 px, line pitch 90-100 px | hero ≈200 px heavy grotesk #EFF6ED; connectors ≈42 px in left/centre/right slots; talking-head captions cap ≈60 px |
| Size ratio accent : base | none [01]; serif accent ≈180 px vs ≈45 px kicker cap [09] | ≈1.5-2× (04 1.6×, 07 ≈1.5×; 05 ink 60-104 px vs 44 px line) | payoff 1.4-2× | 4.8× |
| Emphasis rule | none (all words equal) [01]; one orange serif accent per statement [09] | payoff noun/verb/number of each clause; **numbers are always the accent** [07]; colour by valence: accent colour = aspiration, white = negative [06]; key nouns/brands accent-coloured, the rest white [03] | payoff word orange gradient + glow; brand/product names glitch-in | clause keyword becomes the hero word; size jump on line 2 for talking heads |
| Offset vs Whisper word start | −130…+150 ms [01] | median +20 ms, −180…+130 [03]; +50…+150 [04, 05 vs vocal onset]; 0…+100 [06]; −200…+200 [07]; words 2-6 f apart when there is no voice [10] | +100-400 ms at 0.25 s sampling, true ≈0…+100 (pending check) | median −13 ms, −160…+220 |
| Entrance | switches per word (blur not reported) [01]; 09: per-word blur-in 4-5 f, 2-4 f stagger; accent letters 2 f stagger | wordBlurIn 3-7 f per word (03: L→R mask 6-9 f; 06: accent 1 char/f) | captionLineBlurIn 7 f, 16 px | 5 f sine.out blur-fade |
| Exit | replaced by the next word [01]; 09: 9-11 f blur-out | whole block blur-out 3-6 f (03 adds y −10 px) at the clause end | cut or blur-out 6-8 f | whole row cut in 1 f |
| Position | x 540; y≈1444 canvas only, y≈898 with the talking-head panel [01]; under the hero object, y≈1448 [09] | talking head: line 1 y≈1185-1230, accent ≈1276-1320, line 3 ≈1364 [06]; y≈1090-1300 [04]; y≈1170/1250 [03]. MG stage: y≈430/540 [03], y≈344 or ≈1073 [05] | chest, line-1 centre y≈870-1000, never in the top 40 % on the talking head | connectors y 338-369, hero 400-588; talking head y 1300-1490 |
| Over busy UI | white pill + soft shadow (pending check) [01] | captions pause and the UI carries the words while it types or ticks [03]; dropped where a graphic carries the sentence [02] | dropped or reduced to a section header | — |

Shared copy rules
- **Captions are edited copy, not a transcript.** Paraphrase is allowed ("we interviewed" for "I interviewed" [04]; "you'll" [03]). Filler clauses may go uncaptioned [06]. On-screen spelling overrides Whisper ("Wispr Flow", "Subvocal" [08]; "underrated" misheard [07]).
- **Lay each line out at its final width**, so words appear in place and the line never re-centres as it grows [05]. Exception: the 08 end card re-centres with 5 f power3.inOut slides of about −63 px.
- **One accent per block** [04, 06, 09, 10]; every line ends with a period in no-voice headline copy [10].

### 6.2 Whisper → HyperFrames caption pipeline

1. **Transcribe** the cut voice (§9 step 4) with mlx-whisper large-v3-turbo and `word_timestamps=True` → `work/transcript.json` (OpenAI-Whisper shape: `segments[].words[] {word,start,end,probability}`).
2. **Import into HyperFrames** (for its caption components and SRT export): `hyperframes transcribe work/transcript.json --dir <project>`.
3. **Refine onsets** (optional, recommended): Whisper word starts run early because the words are contiguous [02, 05]. Snap each `start` to the first vocal-stem frame above −35 dBFS within ±100 ms (synthesised).
4. **Group** into phrase blocks and pick one accent per block with `captions.py` below, then **hand-edit** `captions.json`: fix spellings, paraphrase, choose accents, drop filler.
5. **Render** with `captions.js`: one `.cap-block` per phrase, one span per word, each word's tween at `start + offset`.

```python
# captions.py — mlx-whisper transcript.json -> captions.json (phrase blocks + accent index). (synthesised)
# usage: .venv/bin/python captions.py work/transcript.json work/captions.json two-tier|one-word|keyword|hero
import json, re, sys
src, dst, fam = sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "two-tier"
r = json.load(open(src))
W = [dict(t=w["word"].strip(), s=w["start"], e=w["end"]) for sg in r["segments"] for w in sg.get("words", [])]
MAXW = {"one-word": 1, "hero": 1, "keyword": 3, "two-tier": 6}[fam]   # 01 / 08 / 02 / 03-07
blocks, cur = [], []
for i, w in enumerate(W):
    cur.append(w)
    gap = W[i + 1]["s"] - w["e"] if i + 1 < len(W) else 9
    if re.search(r"[.,!?;:]$", w["t"]) or gap >= 0.12 or len(cur) >= MAXW:
        blocks.append(cur); cur = []
if cur: blocks.append(cur)
def score(w):                       # numbers first [07], then longer content words; edit by hand afterwards
    t = re.sub(r"[^\w%$]", "", w["t"])
    return (3 if re.search(r"\d", t) else 0) + min(len(t), 10) / 10
out = [{"start": b[0]["s"], "end": b[-1]["e"],
        "accent": (max(range(len(b)), key=lambda k: score(b[k])) if fam != "one-word" else None),
        "words": [{"text": re.sub(r"[.,;:!?]$", "", w["t"]), "start": w["s"], "end": w["e"]} for w in b]}
       for b in blocks]
json.dump(out, open(dst, "w"), ensure_ascii=False, indent=1)
```

```js
// captions.js — builds the caption layer from captions.json inside a HyperFrames clip element.
import { wordBlurIn, accentIn, groupBlurOut, F } from "./presets.js";
export function buildCaptions(tl, root, blocks, { offset = 0.0 /* s; corpus range −0.13…+0.15 */ } = {}) {
  blocks.forEach((b, i) => {
    const el = document.createElement("div"); el.className = "cap-block"; root.appendChild(el);
    const [l1, acc, tail] = ["cap-l1", "cap-accent", "cap-tail"].map((c) => { const d = document.createElement("div"); d.className = c; el.appendChild(d); return d; });
    b.words.forEach((w, k) => {
      const s = document.createElement("span"); s.textContent = w.text + " ";
      (b.accent == null || k < b.accent ? l1 : k === b.accent ? acc : tail).appendChild(s);
      gsap.set(s, { autoAlpha: 0 });                     // visibility:hidden keeps final layout → no re-centring [05]
      (k === b.accent ? accentIn : wordBlurIn)(tl, s, w.start + offset);
    });
    const next = blocks[i + 1];
    const lastIn = b.words[b.words.length - 1].start + offset + F(7);
    groupBlurOut(tl, el, Math.max(lastIn, next ? next.start + offset - F(4) : b.end + 0.3));
  });
}
```

```css
/* two-tier caption (Families B/C) — sizes from 04/05; positions from 06 (talking head) */
.cap-block { position:absolute; left:var(--margin-x); right:var(--margin-x); top:1170px; text-align:center; }
.cap-l1    { font: 500 44px/1.15 var(--font-sans); color: var(--text); }
.cap-accent{ font: italic 400 76px/1.0 var(--font-serif-it); color: var(--accent); text-shadow: var(--glow-accent); }
.cap-tail  { font: 400 34px/1.2 var(--font-sans); color: var(--text); opacity: .9; }
/* Family A one-word (01) */
.cap-one   { position:absolute; left:0; right:0; top:1444px; text-align:center; font: 500 64px/1 var(--font-sans); color: var(--ink); } /* size pending check; move to top:898px while the talking-head panel is up */
```

---

## 7. Sound design spec

### 7.1 Music, voice, mix

| | Measured | Evidence |
|---|---|---|
| Music presence | 85-100 % of runtime; none in 01 (light tutorial: voice + SFX only) | corpus |
| Genre feel | minimal electronic / tech-house pulse [03, 10]; soft lo-fi / corporate keys + pad [04, 06, 07, 09]; tonal piano/pad bed [05, 08]; dark cinematic pad + pitched kicks [02] | (inferred from spectrograms) |
| BPM | 77.9 (maybe 156, pending check) [02], 87 [09], 93.8 [05], 100 [04], 109.1 [06], 127.7 [08], 130.4 [03, 10], 146.3 [07] | corpus |
| Bed level | no_vocals stem (bed + SFX) −21.7…−28.3 LUFS with voice; −15.5/−16.3 LUFS when there is no voice [10, 09] | corpus |
| Ducking | **none**: bed changes −0.3…+1.3 dB under voice (05: the bed is 4.1 dB *louder* under voice); voice sits 8.3-15.2 dB over the bed | [02, 03, 04, 05, 07] |
| Voice | −14.4…−19.3 LUFS integrated (median ≈ −16.0); peaks −0.4…−3.8 dBFS; 166-262 WPM | corpus |
| Mix | −14.3…−16.2 LUFS integrated (median −15.6); peaks −3.9…0.0 dBFS (08 and 09 hit 0.0) | corpus |
| **Targets (synthesised)** | voice −16 LUFS; bed −27 LUFS (11 dB under, inside the 8-15 dB range); master −15 LUFS integrated, true peak ≤ −1.0 dBTP (stricter than the corpus, which peaks up to 0.0 dBFS) | — |

### 7.2 Music as sound design (event → music move)

| Move | Numbers | Evidence |
|---|---|---|
| Intro without drums, drums/bass drop in on the first big transition | 0-7.0 s pad only [04]; drums enter ≈7.0 s (pending check) [02]; no drums 0-10.1 s, riser 9.3→10.5 into the drop on "Number one" [06]; sparse hook, kick from ≈8.9 s [03] | [02, 03, 04, 06] |
| Break before a reveal | drums + bass muted 17.0-18.3 into the 18.37 flash [04]; break 3.13-3.45 → morph on the re-entry, break 10.30-10.84 → light leak 73 ms after the drop [10] | [04, 10] |
| Low-pass for a somber beat | `lowpass` ≈4 kHz-dark spectrum for the B&W "closes forever" cut-out 47.8-50.2 s | [04] |
| Beat out for the price/CTA | beat stops at the $299 reveal (60.23 s) [02]; kick stops at the CTA cut ≈50.2, pad enters 52.41 [03]; drums out 52.6-55.6 for the price [04]; bass out 57.3 [07] | [02, 03, 04, 07] |
| Low-end drop before a boom | low end muted 43.4-43.9 s before the 43.53 boom | [02] |
| End | 0.6-1.0 s fade [06, 09, 10] or a hard end with the bed playing [08] | |
| Silence | never true silence; the only "silence" is a thinned bed [04] or the beat cut [02]. 08's 370 ms voice pause runs over the bed. | all |

### 7.3 SFX vocabulary

Levels are peak dBFS in the final mix (voice integrated ≈ −16 LUFS, peaks ≈ −1…−2 dBFS); "rise" = dB above the 200 ms before the event, as measured.

| Sound | Spectral signature (measured / inferred) | Visual trigger | Offset vs visual frame | Level | Evidence |
|---|---|---|---|---|---|
| **Big whoosh + low thump** | broadband block to ≈9 kHz + low blob; drums stem 0.5-0.95 | chapter/step camera travel on the canvas; presenter blur-in cut | **+60…+210 ms** after the move starts [01]; −117…+83 ms [08] | rise 27-41 dB [01]; −14.6 dBFS [08] | 01 (6/6 travels), 08 |
| Whoosh | broadband smear, centroid 3-9 kHz, attack 110-380 ms, decay 350-1530 ms | blur dissolves, window rises, panel/scene slides, blur-outs | **leads by 50-300 ms** [04, 07, 09]; 01 window rises +130…+320 ms | −18…−33 dBFS [04, 07]; rise 5-20 dB | 01, 02, 04, 06, 07, 09, 10 |
| Riser (noise or tonal) | rising 1-16 kHz smear, 0.6-2.0 s | **ends on** the big transition/flash/cut; or ends ≈0.5 s before a reveal that is followed by a pause [08] | end = event (±100 ms) [03, 06]; a riser + whoosh pre-announces scene changes 0.5-0.7 s early [07] | rise 4.8-15 dB | 02, 03, 04, 06, 07, 08, 10 |
| Sub boom / impact | centroid 150-1100 Hz, attack 40 ms, decay 340-830 ms; bass/drums stems | payoff words, deadlines, prices, hard scene cuts, things landing (PiP card, Claude tile) | −220…+60 ms (often before the word) [02, 07, 08] | rise 6-35 dB; −11.3…−13.6 dBFS (loudest SFX) [08, 10] | 02, 04 (may be music), 07, 08, 10 |
| Pop | 0.6-2 kHz, attack 30 ms, decay 50-190 ms | element pop-ins: tiles, pills, labels, price card, text pops | −40…+60 ms | rise 6-14 dB; −14…−28 dBFS | 01, 02, 06, 07, 08, 09 |
| Tick / click | 4-12 kHz, attack 20-60 ms, decay 30-60 ms | checklist ticks, digit locks, swatch/label changes, taps, a hard "dead stop" | ±50 ms | rise 6-20 dB; −26…−32 dBFS | 02, 03, 04, 07, 09 |
| Tick train | thin vertical lines every 50-130 ms (10-14 per s), 2-16 kHz | counters/odometers while rolling; stops on the lock | continuous, synced | stem RMS −40…−30 dBFS | 02, 04 |
| Typing clicks | thin vertical lines 4-12 kHz, 4-8 per s, 50-60 ms decay | type-on / prompts / comment bars | per char/word ≈0 (±35 ms) | −26…−29 dBFS | 02, 03, 06, 07, 08, 10 |
| Shimmer / sparkle | dotted or block energy 8-16 kHz, ≈250 ms | accent-word reveals (16× in 06), identity reveals (name/tagline pills), data-scramble text, LIFETIME pill | **leads 0-200 ms** (typ. −100) [06]; ≈0 [07, 10] | rise 12-29 dB [06] | 02, 04, 05, 06, 07, 10 |
| Chime / ding / notification | harmonic partials 0.5-4 kHz (+ 8-12 kHz sparkle), ≈0.6-0.7 s decay | "done" states: download complete, message sent, DM received, success check, timer DONE | ≈0…+20 ms | rise 18-26 dB [01]; ≈−20 dBFS [04] | 01 (4×), 02, 04, 07, 10 |
| Rising tonal sweep | diagonal partial ≈3→11 kHz | sliders, progress bars, export % | spans the move | rise ≈15 dB | 02, 04, 05 |
| Digital double beep / comb chirp | 2 × ≈50 ms tones at 4/8/12 kHz; chirp partials 6.5-14.5 kHz, 100 ms | invert-strobe cuts, glitch brand reveal | +13…+50 ms (beep); −80 ms (chirp) | −14.6 dBFS | 08 |
| Glitch noise | centroid ≈8 kHz, flatness ≈0.6, dotted 4-8 kHz bursts | RGB glitch-in, flash montage | −190…0 ms | rise ≈8 dB | 02, 05 (pending check) |
| Skeuomorphic one-shots | paper slap (broadband click), marker tick (3.5 kHz) and marker stroke (3.1 kHz, 160 ms attack), printer zips (6-7 kHz bursts), stamp thump (1 kHz) | photo drops, **hand-drawn underline**, receipt printing, stamp | slap +90…+127 ms; marker tick +60, stroke +157 [08]; stamp ≈+90 [04] | −12.5…−26.5 dBFS | 04, 08 |
| Falling tone / down-sweep | centroid falling (−21.6 kHz/s) | build into a break or drop; zap on settle | — | rise ≈12.6 dB | 04, 10 (pending check) |

### 7.4 Event → sound mapping rules
1. **Hits are frame-locked.** Pops, ticks, booms and chimes start within ±30 ms of the event's first visible frame. The pooled median offset is −3 ms (p10 −152, p90 +136 ms) [corpus].
2. **Movement sounds lead.** A whoosh starts 50-300 ms before the move's mid-point; a riser ends on the cut. Exception: the canvas-travel whoosh starts 60-210 ms *after* the camera starts [01].
3. **Same event type, same sound, every time.** Each step travel gets the same whoosh + thump (6/6 [01]); each accent word gets the same shimmer (≈16× [06]); each invert cut gets the same beep [08].
4. **Not everything gets a sound.** Captions, taps, tags and most tile pops are silent in 01; 02's caption exits are silent. Sound the *state changes*: arrival, completion, payoff.
5. **Size the sound to the event.** Boom/impact for a payoff or section change (at most one per ≈5-10 s), whoosh for movement, tick/pop for UI micro-actions, shimmer for the accent word, chime for "done".
6. **Arrange the music around reveals.** Break or low-end drop before a reveal, beat out for the CTA (§7.2).
7. **Don't fill voice gaps with SFX.** SFX sit under the speech [01]; the voice is never ducked under SFX.

---

## 8. Do / Don't (checkable)

### 8.1 Why AI edits look unnatural (09's rules) and how the references avoid it

| 09 rule (on-screen) | What it means in numbers | How the references comply |
|---|---|---|
| R1 "It's not the design, it's the motion" | the same card looks AI-made or premium depending only on the curve | the house style is motion-led: blur-ins and eased moves in every video |
| R2 linear = "dead stop" | HARD: x −860→0 at a constant 19.1 px/f, 573 px/s → 0 in one frame, no motion blur | eases are power1.out / sine / expo.out; linear is used only for slow creeps where no stop is visible [06, 08] |
| R3 compare at equal duration | both A/B moves take 1.5 s; only the curve differs | keep the timing, fix the curve |
| R4 applies to entries, text and scene changes | HARD text = scale pop with no blur; HARD scene = a 1-frame swap | text blur-ins (R1), scene changes are 4-18 f blur dissolves (R6) |
| R5 "Every frame matters" | — | 1-3 f flashes, 1 f invert frames and 2 f staggers are deliberate [03, 05, 08, 10] |
| R6 "90 % of the move in the first 0.3 s" | of a 1.5 s move ⇒ p(u) = 1 − 0.1^(u/0.2), steeper than expo.out | 09's own SMOOTH demo is expo.out (75 % at 0.3 s, 90 % at 0.5 s, settles at 1.27 s); use `ninetyAt20` only for long travels |

### 8.2 Do
- [ ] Give every entering text/UI element blur ≥ 4 px on its first frame, reaching 0 within 9 f. *Check:* frame strip of the entrance (`hyperframes measure frames --range a,b`).
- [ ] Ease moves out; nothing reaches its end at full speed. *Check:* `hyperframes measure curve` on the element: ease ≠ linear except creeps longer than 1 s.
- [ ] Add motion blur on fast travel (`data-motion-blur="on"` on the root) [01 fastest pans, 09 SMOOTH card, 10 zoom-blur].
- [ ] Start every scene change 0-240 ms before the first word of its sentence. *Check:* compare `hyperframes measure cuts`/events times with words.json.
- [ ] Keep pauses ≤ 270 ms, with at most one ≤ 400 ms pause before a reveal. *Check:* `hyperframes audio --only silence` on the voice.
- [ ] Put a new visual event every ≤ 0.6 s. Holds stay ≤ 1.4 s and keep micro-motion (orbit dots, running timecode, live waveform) [09, 10].
- [ ] Hide every talking-head jump cut (graphic change, 4-6 f blur-in, or focus-in).
- [ ] Use one accent colour per film and one accent per caption block.
- [ ] Make numbers count up; make lists tick; show the CTA keyword being typed.
- [ ] Mix: voice −16 LUFS, bed 8-15 dB under with no sidechain, master −15 LUFS, TP ≤ −1 dBTP (synthesised target). *Check:* `hyperframes audio` loudness / `ffmpeg -af ebur128`.
- [ ] Hits within ±30 ms of their frame; whooshes lead; risers end on the cut. *Check:* `hyperframes audio --range` around each event.

### 8.3 Don't
- [ ] Don't use linear moves that stop dead (09 HARD), or text scale-pops with no blur. Tiles may pop with back.out 6.5 % overshoot.
- [ ] Don't swap content inside a continuous scene with a 1-frame cut (09 HARD scene change). Use a 10-17 f blur dissolve.
- [ ] Don't cut to the beat at the expense of the sentence (cuts on the beat sit at chance level in the corpus).
- [ ] No sidechain pumping and no ducking dips; don't fill voice gaps with SFX.
- [ ] Don't caption every filler word in Families B/C/D. Keep line 1 ≤ 7 words, ≤ 2-3 lines per block.
- [ ] Don't let a growing caption line re-centre itself [05].
- [ ] Don't stack two accent colours or two accents in one block.
- [ ] No grain, no glow on the light family; glows only on accents in the dark family.
- [ ] No camera shake on talking heads [06 explicit; none designed in 02, 04, 08]. The only shake in the corpus is 14.4 px rms bursts on hook card impacts [03].
- [ ] No title card at f0 and no logo end card (05's service promo is the only exception).
- [ ] Don't draw dashed strokes with dashoffset (use a mask), and never show the round-cap dot before a stroke draws.
- [ ] Don't trust time labels on pre-made sheets/strips (see §9 pitfalls).

---

## 9. Pipeline recipe (raw input → final MP4)

Tools on this machine: ffmpeg 7.0, yt-dlp, HyperFrames CLI 0.9.79, mlx-whisper + demucs in `/Users/editor/Movies/CLAUDE-EDITS/.venv`.

```bash
# 0. project
cd /Users/editor/Movies/CLAUDE-EDITS
P=projects/my-edit; mkdir -p $P/{raw,work,audio/sfx,renders}
PY=/Users/editor/Movies/CLAUDE-EDITS/.venv/bin/python

# 1. (optional) fetch a source
yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -o "$P/raw/src.%(ext)s" "<URL>"

# 2. probe, then normalise to 1080x1920, 30 fps CFR (some sources carry odd timebases: 1/9000000 [06], 1/3000000 [08])
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate,avg_frame_rate,time_base,nb_frames -show_entries format=duration -of json $P/raw/src.mp4
hyperframes measure probe $P/raw/src.mp4
ffmpeg -i $P/raw/src.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1" \
  -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p -c:a pcm_s16le -ar 48000 $P/work/cfr.mov

# 3. words on the raw take (mlx-whisper large-v3-turbo, word timestamps). Language: pt for Family-A tutorials, en otherwise.
ffmpeg -i $P/work/cfr.mov -vn -ac 1 -ar 16000 $P/work/raw16k.wav
$PY - "$P/work/raw16k.wav" "$P/work/raw_words.json" pt <<'PYEOF'
import sys, json, mlx_whisper
wav, out, lang = sys.argv[1:4]
r = mlx_whisper.transcribe(wav, path_or_hf_repo="mlx-community/whisper-large-v3-turbo",
                           word_timestamps=True, condition_on_previous_text=False, language=lang)
json.dump(r, open(out, "w"), ensure_ascii=False, indent=1)
PYEOF
#   (alternative: the analyzer's stems+asr stages transcribe the Demucs vocal stem, which is better with music/noise)
#   $PY _tools/analyze_video.py $P/work/cfr.mov $P/work/an --stages stems,asr
```

```python
# 4a. cutlist.py — pause removal: keep [start−40 ms, end+60 ms] (110 ms after sentence ends), merge gaps < 120 ms.
#     Result: ≤ ≈100-150 ms of room tone at each seam, matching §3.4 (05: ≈150 ms at sentence ends; 02 dips median 90 ms).
import json, sys
tr = json.load(open(sys.argv[1])); out = sys.argv[2]
W = [w for s in tr["segments"] for w in s.get("words", [])]
segs = []
for w in W:
    post = 0.11 if w["word"].strip()[-1:] in ".?!" else 0.06
    a, b = max(0.0, w["start"] - 0.04), w["end"] + post
    if segs and a - segs[-1][1] < 0.12: segs[-1][1] = max(segs[-1][1], b)
    else: segs.append([a, b])
sel = "+".join(f"between(t,{a:.3f},{b:.3f})" for a, b in segs)
open(out, "w").write(
  f"[0:v]select='{sel}',setpts=N/FRAME_RATE/TB[v];[0:a]aselect='{sel}',asetpts=N/SR/TB[a]")
print(f"{len(segs)} segments, kept {sum(b-a for a,b in segs):.2f} s")
```

```bash
# 4b. cut, then re-transcribe the cut (simpler and more exact than remapping timestamps)
$PY cutlist.py $P/work/raw_words.json $P/work/cut.fg
ffmpeg -i $P/work/cfr.mov -filter_complex_script $P/work/cut.fg -map "[v]" -map "[a]" \
  -c:v libx264 -crf 14 -pix_fmt yuv420p -r 30 -c:a pcm_s16le $P/work/cut.mov      # (ffmpeg ≥7.1: -/filter_complex file)
ffmpeg -i $P/work/cut.mov -vn -af "loudnorm=I=-16:TP=-1.5:LRA=7" -ar 48000 $P/audio/voice.wav   # voice ≈ −16 LUFS (§7.1)
ffmpeg -i $P/work/cut.mov -an -c:v copy $P/work/aroll.mp4 2>/dev/null || ffmpeg -i $P/work/cut.mov -an -c:v libx264 -crf 14 $P/work/aroll.mp4
ffmpeg -i $P/audio/voice.wav -ac 1 -ar 16000 $P/work/cut16k.wav
# re-run step 3's python on cut16k.wav → $P/work/transcript.json, then:
hyperframes transcribe $P/work/transcript.json --dir $P          # import the OpenAI-Whisper-shaped JSON
$PY captions.py $P/work/transcript.json $P/work/captions.json two-tier   # §6.2, then hand-edit captions.json
#   Check pauses: hyperframes audio $P/audio/voice.wav --only silence --silence-db -40   → none > 0.27 s except one planned beat
```

```bash
# 5. roto (Family C: text behind head, B&W cut-out with outline)
hyperframes remove-background $P/work/aroll.mp4 -o $P/work/subject.webm --quality best
#    stack: <video aroll> → title/icon layer → <video subject.webm muted> → captions
#    B&W + accent outline [04, 07]: ffmpeg hue=s=0 on plate and subject; outline = dilated alpha (6-8 px) filled with the accent, under the subject
```

```html
<!-- 6. HyperFrames composition skeleton: $P/index.html (conventions as in _setup/hf-smoke-test) -->
<!doctype html>
<html lang="pt" data-resolution="portrait">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800;900&family=Inter+Tight:wght@500;800&family=Instrument+Serif:ital@0;1&family=Caveat:wght@500;700&family=JetBrains+Mono&display=block" rel="stylesheet" />
  <style>/* paste §4 tokens for the chosen family + §6 caption CSS */</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="62.0" data-width="1080" data-height="1920"
     data-motion-blur="on">
  <!-- picture -->
  <video id="aroll" class="clip" src="work/aroll.mp4" muted data-start="0" data-duration="62.0" data-track-index="0"></video>
  <div id="camera" class="clip" data-start="0" data-duration="62.0" data-track-index="1"><div id="canvas"><!-- scenes --></div></div>
  <div id="captions" class="clip" data-start="0" data-duration="62.0" data-track-index="5"></div>
  <div id="flash" class="clip" data-start="0" data-duration="62.0" data-track-index="9" style="position:absolute;inset:0;opacity:0"></div>
  <!-- sound: voice 0 dB; bed static, no ducking (§7.1); SFX one clip per event (step 7) -->
  <audio id="vo"  class="clip" src="audio/voice.wav" data-start="0" data-duration="62.0" data-track-index="20" data-volume="1"></audio>
  <audio id="bed" class="clip" src="audio/bed.mp3"   data-start="0" data-duration="62.0" data-track-index="21" data-volume="0.35" data-fade-out="0.8"></audio>  <!-- 0.35 is a start value (s): tune until the bed sits 8-15 dB under the voice (hyperframes audio) -->
  <!-- music moves (§7.2): split the bed into clips at drops/breaks, or use a data-automation volume lane
       (lane syntax: see the HyperFrames media-use skill, references/mixing.md — not verified here) -->
</div>
<script src="presets.js"></script>   <!-- §5.2 with `export` removed, functions on window.P -->
<script>
  const tl = gsap.timeline({ paused: true });
  // const words = …captions.json inlined…; P.buildCaptions(tl, document.getElementById('captions'), words);
  // scene timings come from transcript.json word starts: transition at sentence-first-word − 0.05…0.24 s (R3)
  window.__timelines = window.__timelines || {};
  window.__timelines["main"] = tl;
  tl.seek(0);
</script>
</body></html>
```

```python
# 7. sfx_cues.py — visual event list → <audio> clips, with the house offsets (§7.3/7.4). (synthesised)
# events.json: [{"t": 6.17, "type": "travel"}, {"t": 12.4, "type": "pop"}, {"t": 30.3, "type": "riser_end", "dur": 1.2}, ...]
import json, sys
OFF = {"hit": 0.0, "pop": 0.0, "tick": 0.0, "chime": 0.0, "boom": -0.05, "whoosh": -0.15, "travel": +0.10,
       "shimmer": -0.10, "marker_tick": +0.06, "marker_stroke": +0.157, "beep": +0.03, "typing": 0.0}
FILE = {k: f"audio/sfx/{k}.wav" for k in list(OFF) + ["riser"]}
ev = json.load(open(sys.argv[1])); tags = []
for i, e in enumerate(ev):
    if e["type"] == "riser_end":                      # risers END on the event
        start, f = e["t"] - e.get("dur", 1.0), FILE["riser"]
    else:
        start, f = e["t"] + OFF[e["type"]], FILE[e["type"]]
    tags.append(f'<audio id="sfx{i}" class="clip" src="{f}" data-start="{max(0,start):.3f}" '
                f'data-duration="{e.get("len", e.get("dur", 1.5))}" data-track-index="{30 + i % 8}" data-volume="{e.get("vol", 0.8)}"></audio>')
print("\n".join(tags))
```

```bash
# 8. registry items that match presets (names verified in _setup/hf_catalog.json); retime them to §5
cd $P
for n in blur-in soft-blur-in focus-blur-resolve caption-editorial-emphasis count-up slot-machine-roll typed-prompt \
         hw-underline hw-arrow hw-box-label hw-pipeline hw-write-title marker-highlight light-leak cinematic-zoom \
         zoom-through-transition flash-through-white modal-morph success-check toggle-flip camera-shake cursor-zoom-follow; do
  hyperframes add $n --no-clipboard --json > /dev/null
done
#   Use only what the family needs. camera-shake: avoid on talking heads (§8). whip-pan / whip-pan-cut exist, but no whip pan appears in the corpus (closest: 06's 7 f lateral slide).

# 9. validate and render (444 chroma keeps thin orange serif/handwriting crisp)
hyperframes check
hyperframes render --fps 30 --quality delivery --chroma-subsampling 444 -o renders/draft.mp4
ffmpeg -i renders/draft.mp4 -c:v copy -af "loudnorm=I=-15:TP=-1:LRA=7" -ar 48000 -c:a aac -b:a 256k renders/final.mp4

# 10. QA against the references (numbers in §1.2 / §2 / §7)
hyperframes measure cuts renders/final.mp4                       # cuts/min vs family table (most "cuts" should be designed transitions)
hyperframes measure look renders/final.mp4 --compare ../../Matheus_Gobbi___*.mp4   # luma/saturation/warmth vs the family reference (01 here)
hyperframes measure curve renders/final.mp4 --start 3.70 --end 5.30 --roi 45,600,990,300 # ease + overshoot of one move (no linear stops)
hyperframes measure frames renders/final.mp4 --range 6.0,6.6    # consecutive native frames; use --range, NOT --every/--events/--at
hyperframes audio renders/final.mp4 --only loudness,silence,onsets
hyperframes diff <reference.mp4> renders/final.mp4 --sbs         # only when rebuilding a reference shot-for-shot
$PY ../../_tools/analyze_video.py renders/final.mp4 ../../_analysis/_mine/my-edit   # same metrics as corpus_stats (WPM, gaps, LUFS, SFX offsets)
ffmpeg -i renders/final.mp4 -vf "select=eq(n\,186)" -vframes 1 work/f186.png    # ground-truth frame N when a label looks off
```

### 9.1 Known pitfalls
1. **Frame-picture time labels.** In HyperFrames 0.9.79 the `measure frames --every` sheets and `--events` strips were mislabelled for all ten videos (sheet labels ≈1.2× too small; strip drift of +7…+67 f). `--at` was wrong in 02 but right in 03, 05 and 09. `--range` was verified exact in 02, 04, 06, 07, 08 and 10, but 03 saw it drop frames (3-20 f label drift). Use `--range` for short windows. For anything frame-exact, confirm with `ffmpeg -vf "select=eq(n\,N)"` (every analyst's ground truth). `motion.csv`, `hf_cuts.json`, `hf_events.json` and audio are on the true clock.
2. **Round-cap dot.** An SVG stroke with `stroke-linecap="round"` shows a 1 px dot when dashoffset = length. Keep it `autoAlpha:0` until its draw starts (`prepStroke` in §5.2).
3. **Dashed strokes** cannot draw with dashoffset (it fights the dash pattern). Reveal them through a mask path [07 used a clip/mask].
4. **Motion-blur filter tier** gives a mover's own clip-path/mask hard edges (HF docs). Put `data-motion-blur="off"` on the hand-drawn/mask layer.
5. **Whisper**: word starts run early and contiguous [02, 05]; missed words appear as fake 0.7-1.2 s gaps [04, 05]; misspellings ("brand"→"graph" [04], "underrated"→"on the way" [07]). Check pauses on the vocal stem and fix copy by hand.
6. **GSAP and CSS variables**: GSAP cannot tween `var(--accent)`; pass hex values.
7. **Seek-safety**: no `repeat:-1`, no wall-clock or unseeded randomness; HyperFrames seeks the paused timeline (`window.__timelines`).
8. **Registry timings**: `hyperframes add` items ship their own durations and eases. Retime them to §5 before use.

---

## 10. Assets needed

### 10.1 Fonts (every identification is inferred from letterforms; free substitutes first)
| Role | Free (Google Fonts) | Inferred original | Used by |
|---|---|---|---|
| Caption/UI sans | **Inter** (400-900), Inter Tight | SF Pro / SF Pro Display | 01, 03-08, 10; 09 "Inter Tight / Satoshi-like" |
| Target heading (bold geometric sans) | Inter Tight 800, Poppins 700, Manrope 800 (user to choose) | unknown (screenshot only) | target |
| Thin/regular italic serif accent | **Instrument Serif** Italic, Fraunces | Instrument Serif; PP Editorial New / Ogg (paid) | 03, 05, 07, 09, 10 |
| Bold italic serif accent | Playfair Display 700-800 Italic, DM Serif Display Italic | same | 04, 06 |
| Extended black caps | Archivo (wdth 125, 900), Montserrat 900 | Druk Wide / Akira Expanded / Monument Extended (paid) | 02, 03 |
| Heavy display / hero numbers | Inter 800-900, Archivo Black | Inter Display / SF Pro Display Heavy | 04, 05, 08, 10 |
| Mono kickers, TOC numbers | JetBrains Mono, IBM Plex Mono | same / SF Mono | 01, 04, 07, 08 |
| Handwriting (orange labels) | **Caveat** 500-700 | Caveat-like marker script | 08; target |

### 10.2 SFX library (build once, reuse; names match `sfx_cues.py`)
| File | Character | Length | From |
|---|---|---|---|
| travel.wav | big broadband whoosh + low thump (sub blob) | 0.5-0.6 s | 01 |
| whoosh.wav ×3 variants | airy broadband, centroid 3-9 kHz, soft attack 110-380 ms | 0.3-1.5 s | 04, 07, 09 |
| riser.wav ×2 (noise, tonal) | rising 1-16 kHz | 0.6, 1.0, 2.0 s versions | 03, 06, 07, 08 |
| boom.wav | sub/low-mid impact, 150-1100 Hz, decay 340-830 ms | 0.4-0.9 s | 02, 07, 08 |
| pop.wav ×2 | 0.6-2 kHz, decay 50-190 ms | ≤ 0.2 s | 01, 06, 07, 09 |
| tick.wav / click.wav | 4-12 kHz, decay 30-60 ms | ≤ 0.08 s | 02, 03, 07, 09 |
| tick_train.wav | 10-14 ticks/s loop for counters | 1-3 s | 02, 04 |
| typing.wav (per-key one-shots) | thin 4-12 kHz clicks | 50-60 ms each | 03, 07, 08, 10 |
| shimmer.wav | sparkle, 8-16 kHz | ≈0.25 s | 06 (×16), 02, 05, 07 |
| chime.wav / ding.wav / success.wav | tonal partials 0.5-4 kHz (+ HF sparkle), staggered onsets | 0.6-0.7 s decay | 01, 04, 07, 10 |
| sweep_up.wav | rising tonal sweep ≈3→11 kHz | 0.6-1.2 s | 02, 04, 05 |
| beep.wav | digital double beep 4/8/12 kHz, 2 × 50 ms | 0.15 s | 08 |
| glitch.wav | noisy 4-8 kHz digital stutter | 0.1-0.3 s | 02, 05 |
| marker_tick.wav, marker_stroke.wav | felt-tip on paper (3-3.5 kHz) | 0.1 / 0.4 s | 08 → target |
| paper_slap.wav, stamp.wav, printer.wav | skeuomorphic | ≤ 0.5 s | 04, 08 |
Free sources: Pixabay sound effects (Pixabay licence), Freesound.org (check CC0 vs CC-BY per file), Mixkit free SFX, Sonniss GDC bundles (royalty-free). Normalise every one-shot to the same peak before placing.

### 10.3 Music beds
- Minimal tech-house / product-launch pulse, ≈130 BPM, with breaks and drops [03, 10].
- Soft lo-fi / corporate keys + pad, 87-110 BPM [04, 06, 07, 09].
- Tonal piano/pad bed, ≈94 BPM [05].
- Dark cinematic pad + pitched kick, ≈78 BPM [02].
- Prefer tracks with stems, or at least a drumless intro and clean break points, because the arrangement moves in §7.2 need them.
- Sources: Pixabay Music, YouTube Audio Library, Mixkit, Uppbeat (free tier with credit).
- Family A tutorials can run with **no music** [01].

### 10.4 Graphics
- Claude spark/logo tile (orange rounded square) and the "Edited with Claude Opus 5.5" badge: white pill 402×56, #f3f3f3, orange spark, "Edited with" #939597 + bold "Claude Opus 5.5" #191919 [10]. Use per the brand owner's guidelines (user decision, §11).
- Thin line icons for the hand-drawn boxes: Lucide / Tabler / Phosphor (free). Add wobble with HF `hw-boil` or roughjs-style jitter (no wobble is evidenced in the corpus).
- App tiles and UI mock-ups are re-drawn as HTML; they are not screen recordings [01, 03].
- B-roll inside cards: Pexels/Pixabay video, graded to the palette (e.g. desaturated and blue-shifted [10]).
- Light leaks and flashes: HF `light-leak`, `organic-light-leak-overlay` and `flash-through-white` (no external files).

---

## 11. Open questions

### 11.1 Decisions for the editor
1. **Default family for the skill.** A (light canvas, the target look) is the obvious default. Should B/C (dark navy UI, talking head + UI) ship as presets in the same skill, or stay out?
2. **Captions in Family A.** Options: 01's one word per state (black sans, ±150 ms); 09's two-voice sans + orange serif; or the target's own labels only.
3. **Music in Family A.** None (01) or a soft 87 BPM lo-fi bed (09)?
4. **Typefaces.** The target heading's geometric sans (Inter Tight / Poppins / Manrope) and the handwriting (Caveat or a custom marker font).
5. **Hand-drawn feel.** Static strokes or boiling/wobbling lines (`hw-boil`)? The corpus has no evidence either way.
6. **Claude branding.** Use the Claude logo tile and the "Edited with Claude Opus 5.5" badge in client work?
7. **Language default.** pt-BR (01, the target) or English (02-10)? This sets the Whisper language and the caption copy rules.

### 11.2 Not determined by the analysis (do not treat as rules)
- **Hand-drawn arrows, dashed boxes and handwritten labels are not in any reference video.** Their timings in §5 are synthesised from line draw-ons (4-22 f). The target screenshot is a still, so its motion is unknown.
- **Hex palettes** are pending (colors.py not run) for 01, 02, 03, 06, 07 and 09. Measured: 05, 08, 10; estimated: 04. The target hexes are approximations from the screenshot.
- **Type sizes** (`measure ink`) are pending for the captions of 01, 02, 03, 06 and 07. 01's caption size, weight, pill-over-UI rule, corner radii and connector stroke width (≈2-3 px) are all pending.
- **Blur radii** are visual estimates in every video, because `measure curve` reads ink/opacity, not blur [08]. The per-frame blur figures measured on 10's words are the only fitted ones.
- **Measured curves** are missing for 01, 02, 03, 04, 06 and 07. Pending in particular: 01 pop-in curves and overshoot, 02 caption/card blur durations, 03 title slam and card-ify, 07 accent block wipe and layout snap, 06 tag swing and pill pops.
- **Designed SFX vs music hits** are pending for 03 (all), 05 (all), 09, 10 (3.92 s zap, 8.78 s boom), 04 (low booms under accent words) and 01 (tile-burst pops and typing at 50-54 s and 61-63 s).
- **Vocal-stem pause lengths** are pending for 01, 03, 04, 06 and 07. The pause rule rests on 02, 05 and 08 plus Whisper gaps.
- 02's tempo (78 vs 156 BPM) and whether its drums enter at ≈7.0 s.
- Whether talking-head micro-drift is designed or tracker noise [03 CTA, 04, 07; 08 shot 6], and whether 07 has designed punch-ins.
- Whether 01's 54.167 / 59.3 / 64.1 s "cuts" are hard cuts (pending check).
- Whether 06's shimmer is one reused sample; whether 05's VO is a human, a clone or TTS.
- Tooling: whether `measure curve` / `measure ink --at` share the frame-label drift [02].

---

## 12. Evidence index

| # | Video | Contributes | Breakdown |
|---|---|---|---|
| 01 | Matheus Gobbi — Claude edits a "Dia 3" app tutorial (pt-BR, 72.6 s) | **Family A core**: infinite-canvas camera travel, sliding talking-head panel, type-to-speech fake UI, one-word captions, no music, whoosh + thump per step, chimes on "done" | [_analysis/01_matheus_claude-edita/breakdown.md](_analysis/01_matheus_claude-edita/breakdown.md) |
| 02 | Rohit — Devin Jatho-style course ad (64.3 s) | Family C: keyword caps captions with an orange payoff, glass toggle checklist, counters/odometer with tick trains, punch-ins, white-hot reveals, beat cut at the price | [_analysis/02_rohit_devin-jatho-style/breakdown.md](_analysis/02_rohit_devin-jatho-style/breakdown.md) |
| 03 | Rohit — "Editor or AI?" Claude workflow (57.2 s) | Family B/C: two-tier sans + italic-serif captions (median +20 ms), blur as transition language, zoom-through, text behind head, risers that end on events | [_analysis/03_rohit_editor-or-ai/breakdown.md](_analysis/03_rohit_editor-or-ai/breakdown.md) |
| 04 | Rohit — raw talking head to premium (58.4 s) | Family C: 20 segments with 5 hard cuts, blur dissolves, split pushes, slot-machine hero number, gold accent, story-driven roto, music arranged around beats | [_analysis/04_rohit_raw-to-premium/breakdown.md](_analysis/04_rohit_raw-to-premium/breakdown.md) |
| 05 | Rohit — podcast → short, RenderMonk (47.9 s, badge) | Family B: one canvas, morph not cut, measured pop/item/slider curves, measured navy palette, flash montage, pauses ≤ 269 ms | [_analysis/05_rohit_podcast-to-short/breakdown.md](_analysis/05_rohit_podcast-to-short/breakdown.md) |
| 06 | Rohit — personal branding (69.9 s, mid-bright) | Family C-light: dark studio ↔ paper world, per-char serif accent, shimmer on 16 accent words, split builds, virtual camera pull-back/push, presenter creep | [_analysis/06_rohit_personal-branding/breakdown.md](_analysis/06_rohit_personal-branding/breakdown.md) |
| 07 | Rohit — master designs in 60 s (66.5 s) | Family C: running countdown pill, orange block-wipe accents, PiP shrink, dashed-grid draw-on (mask), watermark words, riser + whoosh 0.6 s before scene changes | [_analysis/07_rohit_master-designs/breakdown.md](_analysis/07_rohit_master-designs/breakdown.md) |
| 08 | Rohit — client sample, Subvocal (20.3 s) | Family D: 32.5 cuts/min, invert strobe + double beep, ≈200 px hero words (measured 5 f sine.out), notes board with an **11 f sine.out marker underline** and marker SFX | [_analysis/08_rohit_client-sample/breakdown.md](_analysis/08_rohit_client-sample/breakdown.md) |
| 09 | Rohit — why AI edits don't look natural (19.0 s, light/warm, no voice) | Family A motion rules: HARD (linear) vs SMOOTH (expo.out) A/B, "90 % in the first 0.3 s", blur-in everything, two-voice type on cream paper | [_analysis/09_rohit_ai-edits-natural/breakdown.md](_analysis/09_rohit_ai-edits-natural/breakdown.md) |
| 10 | Rohit — your next video edited by me (AI) (14.6 s, badge, no voice) | Family B: fully measured blur-in (7 f sine.out, per-frame values), pill→window morph, zoom-blur push into a cut, light leak on the drop, measured hex palette and radii, scene changes on music breaks | [_analysis/10_rohit_next-video-ai/breakdown.md](_analysis/10_rohit_next-video-ai/breakdown.md) |
| — | Pooled measurements | shot lengths, LUFS, ducking, BPM, WPM, SFX offsets, move eases | [_analysis/corpus_stats.md](_analysis/corpus_stats.md) |
