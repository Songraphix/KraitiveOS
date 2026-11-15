#!/usr/bin/env python3
"""Flag AI-sounding patterns in a LinkedIn draft.

Rules match 03-anti-ai-checklist.md. Exits 1 if any rule fails, 0 if clean.

Usage:
    python3 tools/ai_lint.py draft.txt
    python3 tools/ai_lint.py draft.txt --min 150 --max 250
    python3 tools/ai_lint.py draft.txt --allow MVP,UX
    cat draft.txt | python3 tools/ai_lint.py -
"""

import argparse
import re
import sys

HOOK_MAX_CHARS = 62
MAX_EMOJIS = 3
MAX_HASHTAGS = 3

# Names and acronyms allowed in capitals (rule D2). Add more with --allow.
ALLOWED_CAPS = {
    "AI", "CEO", "GCTU", "KNUST", "KS", "KM", "KMP", "UX", "UI", "SEO",
    "PDF", "DM", "DMS", "LIVE", "PS", "GHS", "USA", "UK", "OK", "TV", "FM",
}

# (rule, description, regex). Matched per line, case-insensitive.
PHRASE_RULES = [
    # A. Sentence shapes
    ("A1", "flip (it's not X, it's Y)",
     r"\b(isn'?t|is not|it'?s not|it is not|aren'?t|are not|wasn'?t|was not)\b[^.!?\n]{1,60}?[,.;:]\s*(it'?s|it is|they'?re|it was|but)\b"),
    ("A1", "flip (not because X, but because Y)", r"\bnot because\b.*\bbut because\b"),
    ("A2", "No X. No Y. Just Z.", r"\bno [\w' ]{1,20}\.\s*no [\w' ]{1,20}\."),
    ("A3", "'That's the...' wrap-up", r"(^|[.!?]\s+)that'?s (the|what|when|why|how)\b"),
    # B. Setup and pivot lines
    ("B", "setup line", r"\bhere'?s (the (truth|thing|shift|kicker|catch|deal)|what (most|nobody|no one))"),
    ("B", "setup line", r"\bthe (hard |real |simple |honest )?truth( is)?\b"),
    ("B", "setup line", r"\bthe real (issue|problem|reason)\b"),
    ("B", "setup line", r"\blet me (explain|tell you|teach|ask you|be honest)\b"),
    ("B", "setup line", r"\blet'?s (break (this|it) down|dive in|walk through|get this straight|talk about)\b"),
    ("B", "setup line", r"\b(read (that|this) again|read on|let that sink in|so ask yourself)\b"),
    # C4. Telling the reader how to feel
    ("C4", "telling the reader how to feel",
     r"\b(it (hit|clicked)|this hit me|hit me hard|i was humbled|surreal|mind[- ]blown|i'?m not crying)\b"),
    # C5. AI connectors and vocabulary
    ("C5", "AI connector", r"\b(moreover|furthermore|additionally|ultimately|essentially|in today'?s (world|fast-paced|digital)|whether you'?re|not only\b.*\bbut also|delve|landscape|navigate the|realm|tapestry|plays a (key|crucial|vital) role)\b"),
    # C6. Poster lines
    ("C6", "poster line", r"\b(consistency is key|build in silence|your brand is your story|age is just a number|the rest is history)\b"),
]

WORD_RULES = [
    ("C1", "hype word", [
        "game-changer", "game changer", "unlock", "unlocked", "unlocks", "transform", "transformed",
        "transformative", "journey", "leverage", "empower", "empowering", "elevate", "powerful",
        "ultimate", "breakthrough", "level up", "secret", "proven", "seamless", "cutting-edge",
        "relentless", "inevitable", "wake-up call",
    ]),
    ("C2", "filler word", [
        "just", "really", "truly", "genuinely", "actually", "simply", "literally", "very", "quietly",
    ]),
    ("C3", "absolute", [
        "always", "never", "everyone", "everybody", "nobody", "every single", "impossible",
        "guaranteed", "forever",
    ]),
]

EMOJI_RE = re.compile(
    "[\U0001F300-\U0001FAFF\U00002600-\U000027BF\U0001F1E6-\U0001F1FF\U00002B50\U00002B55]"
)
MATH_ALNUM_RE = re.compile("[\U0001D400-\U0001D7FF]")
DASH_RE = re.compile(r"[—–]|\s-\s")
CAPS_RE = re.compile(r"\b[A-Z]{2,}\b")
HASHTAG_RE = re.compile(r"#\w+")
SENTENCE_SPLIT_RE = re.compile(r"(?<=[.!?])\s+")


def sentences(text):
    out = []
    for line in text.splitlines():
        out.extend(s.strip() for s in SENTENCE_SPLIT_RE.split(line) if s.strip())
    return out


def lint(text, min_words=None, max_words=None, extra_caps=()):
    allowed_caps = ALLOWED_CAPS | {c.upper() for c in extra_caps}
    fails, warns = [], []
    lines = text.splitlines()

    # Per-line checks
    for n, line in enumerate(lines, 1):
        if not line.strip():
            continue
        for rule, desc, pattern in PHRASE_RULES:
            m = re.search(pattern, line, re.IGNORECASE)
            if m:
                fails.append((n, rule, desc, m.group(0).strip()))
        for rule, desc, words in WORD_RULES:
            for w in words:
                if re.search(r"\b" + re.escape(w) + r"\b", line, re.IGNORECASE):
                    fails.append((n, rule, desc, w))
        if DASH_RE.search(line):
            fails.append((n, "D1", "dash", line.strip()[:60]))
        for word in CAPS_RE.findall(line):
            if word not in allowed_caps:
                fails.append((n, "D2", "all-caps word", word))
        if MATH_ALNUM_RE.search(line):
            fails.append((n, "D4", "Unicode bold or italic letters", line.strip()[:60]))
        if "\U0001F447" in line:
            fails.append((n, "D3", "pointing-down emoji", "👇"))
        m = re.search(r"\b\w+, \w+,? and \w+\b", line)
        if m:
            warns.append((n, "A8", "list of three (keep only if the facts give three)", m.group(0)))

    # Sentence-sequence checks
    sents = sentences(text)
    for i, s in enumerate(sents):
        words = s.split()
        if words and words[0].lower().strip("\"'") == "because" and len(words) <= 6:
            fails.append((None, "A5", "'Because' fragment", s))
        if s.endswith("?") and len(words) <= 3 and i < len(sents) - 1:
            fails.append((None, "A7", "question answered at once", s))
        if i + 1 < len(sents) and s.endswith("?") and sents[i + 1].endswith("?"):
            fails.append((None, "A6", "two questions in a row", s + " " + sents[i + 1]))
        if i + 2 < len(sents):
            firsts = [x.split()[0].lower() for x in sents[i:i + 3] if x.split()]
            if len(firsts) == 3 and len(set(firsts)) == 1 and firsts[0] not in {"i", "the", "a"}:
                fails.append((None, "A4", "three sentences start the same", " / ".join(sents[i:i + 3])))

    # Hook
    content_lines = [l for l in lines if l.strip()]
    hook = content_lines[:2]
    hook_lengths = [len(l.strip()) for l in hook]
    for l, length in zip(hook, hook_lengths):
        if length > HOOK_MAX_CHARS:
            fails.append((None, "D5", f"hook line is {length} chars (max {HOOK_MAX_CHARS})", l.strip()))

    # Counts
    word_count = len(re.findall(r"\b[\w'’]+\b", HASHTAG_RE.sub("", text)))
    emoji_count = len(EMOJI_RE.findall(text))
    hashtag_count = len(HASHTAG_RE.findall(text))
    if emoji_count > MAX_EMOJIS:
        fails.append((None, "D3", f"{emoji_count} emojis (max {MAX_EMOJIS})", ""))
    if hashtag_count > MAX_HASHTAGS:
        fails.append((None, "D6", f"{hashtag_count} hashtags (max {MAX_HASHTAGS})", ""))
    if min_words and word_count < min_words:
        fails.append((None, "LEN", f"{word_count} words (min {min_words})", ""))
    if max_words and word_count > max_words:
        fails.append((None, "LEN", f"{word_count} words (max {max_words})", ""))

    counts = {
        "words": word_count,
        "hook line lengths": hook_lengths,
        "dashes": len(DASH_RE.findall(text)),
        "emojis": emoji_count,
        "hashtags": hashtag_count,
    }
    return fails, warns, counts


def main():
    p = argparse.ArgumentParser(description="Flag AI-sounding patterns in a LinkedIn draft.")
    p.add_argument("file", help="draft text file, or - for stdin")
    p.add_argument("--min", type=int, help="minimum word count")
    p.add_argument("--max", type=int, help="maximum word count")
    p.add_argument("--allow", default="", help="extra capitalized words to allow, comma-separated")
    args = p.parse_args()

    text = sys.stdin.read() if args.file == "-" else open(args.file, encoding="utf-8").read()
    extra = [w.strip() for w in args.allow.split(",") if w.strip()]
    fails, warns, counts = lint(text, args.min, args.max, extra)

    def show(items):
        for n, rule, desc, found in items:
            where = f"line {n}" if n else "post"
            print(f"  [{rule}] {where}: {desc}" + (f"  ->  {found}" if found else ""))

    if fails:
        print(f"FAIL: {len(fails)} issue(s)")
        show(fails)
    if warns:
        print(f"CHECK: {len(warns)} item(s) to look at")
        show(warns)
    print("Counts: " + ", ".join(f"{k}: {v}" for k, v in counts.items()))
    if not fails:
        print("PASS: no rule failures. Now do the human test (checklist section F).")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
