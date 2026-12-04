# SFX library and event → sound map

All files in `assets/sfx/` are real recordings from Mixkit (Mixkit Sound Effects Free License: commercial use, no
attribution). 48 kHz mono WAV with leading silence trimmed. Sources are listed in `assets/sfx/manifest.json`.
Levels are peak dBFS before mastering (`hfkit.build_mix` cue format: `(t, name, peak_db[, {"align": "peak", "dur": s}])`).

| Event | Sound | Level | Placement |
|---|---|---|---|
| Camera travel / full↔split layout change | `whoosh_cinematic` | −15…−17 | `align: peak` at the middle of the move |
| Slide-in of a big card / photo | `whoosh_air` (dur ≤ 1.4) | −22…−24 | peak-aligned |
| Small sweep (strike-through, element exit) | `sweep_small` | −19…−24 | peak-aligned |
| Kicker tag appears | `click_ui` | −24…−26 | frame-locked |
| Element / chip / tile pop | `pop_long`, `pop_bubble`, `pop_whoosh` (tiny) | −19…−25 | frame-locked |
| Payoff word / statement / card slam | `pop_hard` | −17…−21 | frame-locked |
| Big reveal / recognition | `impact` (dur 1.5–1.6) | −14…−15 | frame-locked, often + `correct` 80 ms later |
| Button tap | `click_select` | −18…−22 | on the press frame |
| Typing on a prompt | `typing` (dur = typing time) | −27 | start of typing |
| +XP / meter step / list item scored | `game_coin` | −20…−25 | 0.1 s after the item |
| Challenge complete / bonus | `game_bonus` | −18 | with the badge |
| Level / big completion | `game_levelup`, `game_unlock` | −20 | sparingly |
| "Done"/correct state | `correct`, `achievement_bell`, `notify_positive` | −19…−23 | frame-locked |
| Followed / subscribed | `achievement_bubbly` (dur 1.8) | −21 | on "Following ✓" |

Rules: same event type → same sound every time; captions are silent; at most one `impact` per ~10 s; whooshes lead
(peak on the motion), hits land on the frame (pooled reference median −3 ms).

Music beds (`assets/music/`, Apple Loops, royalty-free in your productions): `Dusty_Mirror_Layers_01.wav` (99 BPM warm
chillwave keys, used in approved videos), `Early_Riser_Layers_01.wav` (sparser, calmer pad). Loops are seamless 4.85 s;
`build_mix(bed=…)` tiles them. Keep −29/−30 LUFS under a −16 LUFS voice.
