#!/usr/bin/env python3
"""Pool the measured numbers of every analysed video into one comparison table.

Usage: .venv/bin/python _tools/corpus_stats.py [_analysis] → writes _analysis/corpus_stats.md and corpus_stats.json
"""
import collections
import json
import sys
from pathlib import Path

import numpy as np


def load(p):
    p = Path(p)
    return json.loads(p.read_text()) if p.exists() and p.stat().st_size else {}


def main():
    root = Path(sys.argv[1] if len(sys.argv) > 1 else "_analysis")
    rows, pooled = [], collections.defaultdict(list)
    for d in sorted(p for p in root.iterdir() if p.is_dir() and p.name[:2].isdigit()):
        ms, aa, tr = load(d / "motion_summary.json"), load(d / "audio_analysis.json"), load(d / "transcript.json")
        look, ev = load(d / "hf_look.json"), load(d / "hf_events.json")
        if not ms:
            continue
        dur = ms.get("seconds", 0) or 1
        sl = ms.get("shot_length", {})
        moves = collections.Counter(m["kind"] for m in ms.get("moves", []))
        sfx = aa.get("sfx_candidates", [])
        labels = collections.Counter(o["label_guess"] for o in sfx)
        sync = aa.get("sfx_sync", {})
        loud = aa.get("loudness", {})
        sp = aa.get("speech", {})
        duck = aa.get("ducking", {})
        counts = ev.get("counts", {})
        r = dict(
            video=d.name, seconds=round(dur, 1), voice=tr.get("has_voice"), language=tr.get("language"),
            shots=sl.get("count"), shot_mean=sl.get("mean"), shot_median=sl.get("median"), shot_min=sl.get("min"),
            shot_max=sl.get("max"), cuts_per_min=ms.get("cuts_per_minute"),
            visual_events_per_s=round((counts.get("appear", 0) + counts.get("change", 0) + counts.get("disappear", 0)) / dur, 2),
            zoom_moves=moves.get("zoom", 0), pan_moves=moves.get("pan_x", 0) + moves.get("pan_y", 0),
            rot_moves=moves.get("rot", 0), flashes=len(ms.get("flashes", [])), shake_segments=len(ms.get("shake", [])),
            luma=look.get("luma"), contrast=look.get("contrast"), saturation=look.get("saturation"), warmth=look.get("warmth"),
            mix_lufs=loud.get("mix", {}).get("integrated_lufs"), voice_lufs=loud.get("vocals", {}).get("integrated_lufs"),
            bed_lufs=loud.get("no_vocals", {}).get("integrated_lufs"), peak_dbfs=loud.get("mix", {}).get("peak_dbfs"),
            duck_db=duck.get("difference_db"), voice_over_bed_db=duck.get("voice_over_bed_db"),
            music_share=aa.get("music_present_share"), bpm=aa.get("tempo_bpm_librosa"),
            wpm=sp.get("wpm"), gap_median_ms=sp.get("gap_median_ms"), gap_p90_ms=sp.get("gap_p90_ms"),
            first_word_s=sp.get("first_word_at"),
            sfx_per_min=round(len(sfx) / (dur / 60), 1), sfx_labels=dict(labels),
            sfx_matched_share=round(sync.get("matched", 0) / max(1, len(sfx)), 2),
            sfx_offset_median_ms=sync.get("median_offset_ms"),
        )
        rows.append(r)
        pooled["shot_lengths"] += [s["seconds"] for s in ms.get("shots", [])]
        pooled["sfx_offsets_ms"] += [p["offset_ms"] for p in sync.get("pairs", []) if p.get("offset_ms") is not None]
        pooled["zoom_amounts_pct"] += [round((np.exp(m["total"]) - 1) * 100, 2) for m in ms.get("moves", []) if m["kind"] == "zoom"]
        pooled["zoom_frames"] += [m["frames"] for m in ms.get("moves", []) if m["kind"] == "zoom"]
        pooled["move_eases"] += [m["closest_ease"] for m in ms.get("moves", []) if m.get("closest_ease")]

    def stats(v):
        v = np.asarray(v, float)
        if not len(v):
            return {}
        return dict(n=len(v), mean=round(float(v.mean()), 2), median=round(float(np.median(v)), 2),
                    p10=round(float(np.percentile(v, 10)), 2), p90=round(float(np.percentile(v, 90)), 2),
                    min=round(float(v.min()), 2), max=round(float(v.max()), 2))

    summary = dict(per_video=rows,
                   pooled=dict(shot_length_s=stats(pooled["shot_lengths"]), sfx_offset_ms=stats(pooled["sfx_offsets_ms"]),
                               zoom_amount_pct=stats(pooled["zoom_amounts_pct"]), zoom_frames=stats(pooled["zoom_frames"]),
                               move_eases=dict(collections.Counter(pooled["move_eases"]).most_common())))
    (root / "corpus_stats.json").write_text(json.dumps(summary, indent=1))
    cols = [c for c in rows[0] if c != "sfx_labels"] if rows else []
    lines = ["# Corpus stats (measured)", "", "| " + " | ".join(cols) + " |", "|" + "---|" * len(cols)]
    for r in rows:
        lines.append("| " + " | ".join("" if r[c] is None else str(r[c]) for c in cols) + " |")
    lines += ["", "## SFX label guesses per video", ""]
    for r in rows:
        lines.append(f"- {r['video']}: {r['sfx_labels']}")
    lines += ["", "## Pooled", "", "```json", json.dumps(summary["pooled"], indent=1), "```"]
    (root / "corpus_stats.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
