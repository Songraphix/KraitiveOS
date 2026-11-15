#!/usr/bin/env python3
"""Builds the designed Brand Strategy Questionnaire as A4 HTML pages.

Source copy: ../1 brand-strategy-questionnaire.md
Output: index.html (open in a browser, print to PDF, or capture into Figma)
"""
from pathlib import Path

OUT = Path(__file__).parent / "index.html"
pages = []


def lines(n, cls=""):
    return f'<div class="lines {cls}">' + '<div class="ln"></div>' * n + "</div>"


def page(body, kind="content", module=None, bg=None):
    pages.append({"body": body, "kind": kind, "module": module, "bg": bg})


def sec_head(code, eyebrow, title, sub, intro=None):
    intro_html = f'<p class="intro">{intro}</p>' if intro else ""
    return f"""
    <header class="sec-head">
      <div class="sec-code">{code}</div>
      <div class="sec-titles">
        <div class="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        <div class="sec-sub">{sub}</div>
      </div>
    </header>{intro_html}"""


def cont_head(code, title):
    return f'<div class="cont-head"><span class="cont-code">{code}</span>{title}<span class="cont-tag">continued</span></div>'


def q(num, title, hint="", n=3, extra=""):
    hint_html = f'<p class="hint">{hint}</p>' if hint else ""
    body = lines(n) if n else ""
    return f"""
    <div class="q">
      <div class="qn">{num:02d}</div>
      <div class="qb"><h4>{title}</h4>{hint_html}{extra}{body}</div>
    </div>"""


def field(label, prompt, n=2):
    return f"""<div class="field"><div class="f-label">{label}</div><p class="f-prompt">{prompt}</p>{lines(n)}</div>"""


def tip(text, title="Strategist's Tip"):
    return f"""
    <aside class="tip">
      <div class="tip-icon"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div><div class="tip-title">{title}</div><p>{text}</p></div>
    </aside>"""


def check(label, sub=""):
    sub_html = f"<span class='chk-sub'>{sub}</span>" if sub else ""
    return f'<label class="chk"><span class="box"></span><span><span class="chk-label">{label}</span>{sub_html}</span></label>'


def divider(num, title, sections):
    items = "".join(
        f'<li><span class="d-letter">{l}</span><span class="d-name">{n}</span><span class="d-sub">{s}</span></li>'
        for l, n, s in sections
    )
    page(
        f"""
        <div class="glow g1"></div><div class="glow g2"></div>
        <img class="d-mark" src="assets/mark-outline-cream.png" alt="">
        <div class="d-top"><img src="assets/wordmark-cream.png" class="d-wordmark" alt="KraitiveSon"><span>Brand Strategy Questionnaire</span></div>
        <div class="d-num">{num}</div>
        <div class="d-label">Module {num}</div>
        <h1 class="d-title">{title}</h1>
        <ul class="d-list">{items}</ul>
        """,
        kind="divider",
        module=num,
    )


# ---------------------------------------------------------------- COVER
page(
    """
    <div class="glow c1"></div><div class="glow c2"></div><div class="glow c3"></div>
        <div class="cover-top">
      <img src="assets/wordmark-cream.png" class="cover-wordmark" alt="KraitiveSon">
      <div class="cover-meta">Client Workbook<br>Modules 01 to 05</div>
    </div>
    <div class="cover-main">
      <div class="cover-eyebrow"><span class="pill">The KraitiveSon Method</span></div>
      <h1 class="cover-title">Brand<br>Strategy<br><span>Questionnaire</span></h1>
      <p class="cover-sub">The questions behind a brand people understand, trust and choose.</p>
    </div>
    <div class="cover-bottom">
      <div class="cover-field"><span>Prepared for</span><div class="cf-line"></div></div>
      <div class="cover-field"><span>Brand</span><div class="cf-line"></div></div>
      <div class="cover-field short"><span>Date</span><div class="cf-line"></div></div>
    </div>
    <div class="cover-foot"><span>Strategy. Design. Growth.</span><img src="assets/logo.png" alt=""></div>
    """,
    kind="cover",
)

# ---------------------------------------------------------------- CONTENTS
toc = [
    ("01", "Brand Foundation: Who You Are and Where You Win",
     ["The Brand Core Pyramid", "The Market Scan", "The Position Finder", "Your Brand as a Person"]),
    ("02", "Voice & Content: How Your Brand Speaks",
     ["What We Stand For", "Content Roots", "The Voice Sort", "Writing Rules", "Look & Feel"]),
    ("03", "Audience & Experience: Who You Serve",
     ["The People Map", "The Audience Pulse", "Your Ideal Client", "The Client Journey"]),
    ("04", "Story & Synthesis: The Brand in One Picture",
     ["The Transformation Story", "Brand on a Page"]),
    ("05", "Digital & Growth: Where Your Brand Shows Up",
     ["Touchpoints & Your Signature Moment", "The Channel Map", "Big Pot, Many Plates", "The Rollout Roadmap", "Measuring What Matters"]),
]
TOC_PAGES = {"01": "04", "02": "12", "03": "19", "04": "25", "05": "29"}
toc_html = ""
for num, title, secs in toc:
    sec_items = "".join(f"<li><span>{chr(65+i)}</span>{s}</li>" for i, s in enumerate(secs))
    toc_html += f"""
    <div class="toc-item">
      <div class="toc-num">{num}</div>
      <div class="toc-body"><div class="toc-title">{title}</div><ul>{sec_items}</ul></div>
      <div class="toc-page">p.{TOC_PAGES[num]}</div>
    </div>"""
page(
    f"""
    <div class="toc-head">
      <div class="eyebrow">Inside this document</div>
      <h2 class="big">Table of<br>Contents</h2>
      <p class="intro">Five modules. Twenty sections. One clear brand at the end of it.</p>
    </div>
    <div class="toc">{toc_html}</div>
    """
)

# ---------------------------------------------------------------- WELCOME
page(
    """
    <div class="welcome">
      <div class="w-left">
        <div class="eyebrow">Before you begin</div>
        <h2 class="big">This is where your brand gets clear.</h2>
        <p class="lead">Branding can feel abstract. This workbook breaks it into plain questions about what you believe, who you serve, how you sound and where you show up. Your answers become the raw material for your brand strategy.</p>
        <p class="body">Take your time. The best answers are honest, specific and in your own words. Polish comes later.</p>
      </div>
      <div class="w-right">
        <div class="w-photo-bg"><div class="w-photo-circle"></div></div>
        <img src="assets/joseph.png" class="w-photo" alt="Joseph Digba">
        <div class="w-badge"><strong>Joseph Digba</strong><span>Authority Brand Strategist, KraitiveSon</span></div>
      </div>
    </div>
    <div class="howto">
      <div class="howto-title">How to use this document</div>
      <div class="howto-grid">
        <div class="step"><div class="step-n">01</div><h5>Work in order</h5><p>Each module builds on the one before it. The foundation shapes everything above it.</p></div>
        <div class="step"><div class="step-n">02</div><h5>Speak as the brand</h5><p>Where a section asks, answer as the brand itself, not as the founder or owner.</p></div>
        <div class="step"><div class="step-n">03</div><h5>Be specific</h5><p>Real examples, real customers, real words. Vague answers lead to a vague brand.</p></div>
        <div class="step"><div class="step-n">04</div><h5>Flag the gaps</h5><p>Unsure about something? Mark it with a ? and we will work through it together.</p></div>
      </div>
    </div>
    <div class="details">
      <div class="details-title">Your details</div>
      <div class="details-grid">
        <div class="d-field"><span>Brand name</span><div class="ln"></div></div>
        <div class="d-field"><span>Your name</span><div class="ln"></div></div>
        <div class="d-field"><span>Role</span><div class="ln"></div></div>
        <div class="d-field"><span>Email / Phone</span><div class="ln"></div></div>
        <div class="d-field"><span>Website / Socials</span><div class="ln"></div></div>
        <div class="d-field"><span>Date completed</span><div class="ln"></div></div>
      </div>
    </div>
    """
)

# ================================================================ MODULE 01
divider("01", "Brand Foundation: Who You Are and Where You Win", [
    ("A", "The Brand Core Pyramid", "The Foundation"),
    ("B", "The Market Scan", "The Landscape"),
    ("C", "The Position Finder", "Your Sweet Spot"),
    ("D", "Your Brand as a Person", "The Character"),
])

pyramid_tiers = [
    ("06", "Signature Idea", "The peak"),
    ("05", "Brand Promise", "The cornerstone"),
    ("04", "Personality", ""),
    ("03", "Culture", ""),
    ("02", "Beliefs & Values", ""),
    ("01", "Mission", "The base"),
]
pyr = "".join(
    f'<div class="tier t{i}"><span class="tn">{n}</span><span class="tl">{l}</span></div>'
    for i, (n, l, s) in enumerate(pyramid_tiers)
)
page(
    sec_head("1A", "Module 01 · Section A", "The Brand Core Pyramid", "The Foundation",
             "Six layers, built from the ground up. Each layer rests on the one below it, so finish one before you move to the next.")
    + f"""
    <div class="pyr-wrap">
      <div class="pyramid">{pyr}</div>
      <div class="pyr-note"><div class="arrow-up">↑</div><strong>Start at the bottom.</strong><span>Get the Mission right first. Everything above it depends on it.</span></div>
    </div>"""
    + q(1, "The Mission <em>Why the brand exists</em>", "", 0, extra=
        field("From the brand's side", "What change does your brand want to see in your field or community? Think beyond money.", 2)
        + field("From your audience's side", "Why does that change matter to the people you serve? Say it the way they would. (e.g. “When I understand my value, I can charge what I'm worth.”)", 2)
        + field("One clear mission", "Bring both sides together in one sentence.", 2)),
    module="01",
)
page(
    cont_head("1A", "The Brand Core Pyramid")
    + q(2, "Beliefs & Values", "Which 2 or 3 principles guide every decision, even when they cost you something? (e.g. Honesty, Excellence, Respect, Generosity)", 3)
    + q(3, "The Culture <em>Values you can see</em>", "Where can someone actually see those values in how you work? (e.g. if you value clarity, your proposals are one page and free of jargon)", 3)
    + q(4, "The Personality", "If your brand walked into a room, how would people describe it? Pick 3 or 4 human words.", 2)
    + q(5, "The Brand Promise <em>What people can count on</em>", "What do people get from you every single time? Keep it short enough to remember.", 2)
    + q(6, "The Signature Idea <em>What people remember</em>", "When someone hears your brand name, what is the one thought you want in their head?", 2)
    + tip("The Mission carries the whole pyramid. If you can only explain it from your own side, it will sound like a slogan. Write both sides first, then join them: <strong>“We want [change] because it helps [people] to [result].”</strong>", title="Strategist's Tip"),
    module="01",
)

# 1B market scan table
rows = ""
for kind, n in (("Direct", 3), ("Indirect", 2)):
    for i in range(n):
        rows += f"""<tr><td class="comp"><span class="tag {'tag-blue' if kind=='Direct' else 'tag-orange'}">{kind} {i+1}</span><div class="ln"></div></td><td></td><td></td><td></td></tr>"""
page(
    sec_head("1B", "Module 01 · Section B", "The Market Scan", "The Landscape",
             "Before you can stand out, you need to know who else is in the room and what they are known for.")
    + """
    <div class="key">
      <div><span class="tag tag-blue">Direct</span> <strong>Your closest alternatives</strong>: people or brands offering a similar service to the same audience. List up to 3.</div>
      <div><span class="tag tag-orange">Indirect</span> <strong>Other options</strong>: what your audience might choose instead of you, or brands you admire from another field.</div>
    </div>
    <table class="bench" data-stretch>
      <thead><tr>
        <th>Alternative</th>
        <th>What they do<span>The practical result they deliver</span></th>
        <th>How they make people feel<span>The emotion they leave behind</span></th>
        <th>What they own<span>The message or look they repeat most</span></th>
      </tr></thead>
      <tbody>""" + rows + """</tbody>
    </table>""",
    module="01",
)

# 1C position finder
page(
    sec_head("1C", "Module 01 · Section C", "The Position Finder", "Your Sweet Spot",
             "Three circles, one question: where does what people want meet what you do best, without a crowd already standing there?")
    + """
    <div class="venn-wrap">
      <svg class="venn" viewBox="0 0 420 330">
        <circle cx="150" cy="120" r="105" fill="#0176FD" fill-opacity=".16" stroke="#0176FD" stroke-width="2"/>
        <circle cx="270" cy="120" r="105" fill="#0F45DA" fill-opacity=".10" stroke="#0F45DA" stroke-width="2"/>
        <circle cx="210" cy="215" r="105" fill="#ED6C25" fill-opacity=".14" stroke="#ED6C25" stroke-width="2"/>
        <text x="210" y="98" class="vz win" text-anchor="middle">SWEET SPOT</text>
        <text x="148" y="200" class="vz" text-anchor="middle">THEIR TURF</text>
        <text x="272" y="200" class="vz" text-anchor="middle">WASTED</text>
        <text x="210" y="165" class="vz risk" text-anchor="middle">CONTESTED</text>
      </svg>
      <div class="venn-legend">
        <div class="vl"><span class="dot" style="background:#0176FD"></span><div><strong>What people want</strong><p>The practical and emotional needs of your audience.</p></div></div>
        <div class="vl"><span class="dot" style="background:#0F45DA"></span><div><strong>What you do best</strong><p>Your strengths, knowledge and way of working.</p></div></div>
        <div class="vl"><span class="dot" style="background:#ED6C25"></span><div><strong>What others do best</strong><p>Where the alternatives are clearly strong.</p></div></div>
      </div>
    </div>"""
    + q(1, "What people want", "What are your audience looking for, practically and emotionally, that they struggle to find?", 3)
    + q(2, "What you do best", "What do you do better or differently from anyone else? Think about skills, knowledge and the way you work.", 3)
    + q(3, "What others do best", "Where are the alternatives clearly strong? Be honest. It saves you from a fight you can't win.", 3),
    module="01",
)
page(
    cont_head("1C", "The Position Finder")
    + """<div class="q-title-plain"><span class="qn-inline">04</span>Read the overlaps</div>
    <div class="zones">
      <div class="zone z-win"><div class="z-tag">Your Sweet Spot</div><p>What do people want that <strong>you do best</strong> and <strong>others don't offer</strong>? This is where your brand should live.</p>""" + lines(4) + """</div>
      <div class="zone z-risk"><div class="z-tag">Contested Ground</div><p>Where do you and others both meet the same need? What would make you the clear choice here?</p>""" + lines(4) + """</div>
      <div class="zone z-lose"><div class="z-tag">Their Turf</div><p>What do people want that others already do better? Note it and move on. Don't build your brand here.</p>""" + lines(4) + """</div>
    </div>
    <div class="statement">
      <div class="st-head"><div class="eyebrow light">Strategist's Tip</div><h3>Put your position in one sentence</h3><p>Fill the gaps using what you found above.</p></div>
      <p class="st-body">For <span class="bl"><span class="blank w2"></span><em>who you serve</em></span> who <span class="bl"><span class="blank w3"></span><em>what they need</em></span>, <span class="bl"><span class="blank w2"></span><em>your brand</em></span> is the <span class="bl"><span class="blank w2"></span><em>what you are</em></span> that <span class="bl"><span class="blank w4"></span><em>the main result you deliver</em></span>. Unlike <span class="bl"><span class="blank w3"></span><em>the usual alternative</em></span>, we <span class="bl"><span class="blank w5"></span><em>what makes you different and believable</em></span>.</p>
    </div>""",
    module="01",
)

# 1D brand as a person
interview = [
    ("The Room", "When your brand walks into a room, what changes? How do people react?"),
    ("The Outfit", "Your brand is going to an important client meeting. What is it wearing, and why?"),
    ("The Voice Note", "Your brand sends a new client a 30-second voice note. How does it sound?"),
    ("The Bookshelf", "Which books, thinkers or teachers shaped how your brand sees its field?"),
    ("The Debate", "What topic would your brand happily argue about? Which side does it take?"),
    ("The Red Line", "What would your brand never do, even if the money was good?"),
    ("The Free Saturday", "How does your brand spend a day with nothing on the calendar?"),
    ("The Role Model", "Which public figure, living or historical, would your brand look up to?"),
    ("The Compliment", "What do you want people to say about your brand after it leaves the room?"),
    ("The Pet Peeve", "What small thing in your industry drives your brand up the wall?"),
]
cards = "".join(
    f'<div class="icard"><div class="ic-n">{i+1:02d}</div><h5>{t}</h5><p>{p}</p>{lines(2)}</div>'
    for i, (t, p) in enumerate(interview)
)
page(
    sec_head("1D", "Module 01 · Section D", "Your Brand as a Person", "The Character",
             "Brands that feel human are easier to trust. <strong>Answer as if you were the brand itself, not as the founder.</strong>")
    + f'<div class="icards">{cards}</div>',
    module="01",
)
archetypes = [
    ("Sage", "Wise, trusted, clear", "The expert who makes hard ideas simple"),
    ("Creator", "Imaginative, original", "The maker who builds what didn't exist"),
    ("Hero", "Brave, determined", "The coach who pushes you to win"),
    ("Rebel", "Bold, disruptive", "The voice that questions how things are done"),
    ("Explorer", "Curious, independent", "The guide who finds new paths"),
    ("Magician", "Visionary, transformative", "The strategist who makes change feel possible"),
    ("Ruler", "Confident, in control", "The leader who sets the standard"),
    ("Caregiver", "Generous, protective", "The mentor who looks after people"),
    ("Everyperson", "Down to earth, relatable", "The expert who talks like a friend"),
    ("Lover", "Warm, passionate", "The brand that makes people feel seen"),
    ("Jester", "Playful, witty", "The teacher who makes learning fun"),
    ("Innocent", "Optimistic, honest", "The voice that keeps things hopeful and simple"),
]
arch = "".join(
    f'<div class="arch"><span class="box"></span><div class="a-name">{n}</div><div class="a-traits">{t}</div><div class="a-ex">{e}</div></div>'
    for n, t, e in archetypes
)
page(
    cont_head("1D", "Your Brand as a Person")
    + q(11, "The Pace", "Does your brand move fast and bold, or slow and considered?", 0, extra=
        f'<div class="choice-row">{check("Fast and bold", "Quick to act, energetic")}{check("Slow and considered", "Careful, deliberate")}</div>')
    + q(12, "The Brand Archetype", "Which of these 12 characters sounds most like your brand? Tick one main archetype and, if you need to, one supporting one.", 0, extra=f'<div class="archs">{arch}</div>')
    + q(13, "Why this archetype?", "What does your brand do, say or believe that shows it?", 4),
    module="01",
)

# ================================================================ MODULE 02
divider("02", "Voice & Content: How Your Brand Speaks", [
    ("A", "What We Stand For", "The Manifesto"),
    ("B", "Content Roots", "What You Talk About"),
    ("C", "The Voice Sort", "How You Sound"),
    ("D", "Writing Rules", "The Details"),
    ("E", "Look & Feel", "The Mood"),
])

manifesto = [
    ("We are…", "Who we are"),
    ("We wake up to…", "What drives us each day"),
    ("We hold on to…", "What we value"),
    ("We exist to…", "Our purpose"),
    ("We pay attention to…", "Where we focus"),
    ("We refuse to…", "What we push against"),
    ("We know that…", "What we have learned"),
    ("So we will always…", "Our commitment"),
]
man = "".join(
    f'<div class="m-row"><div class="m-prompt">{p}<span>{s}</span></div>{lines(2)}</div>' for p, s in manifesto
)
page(
    sec_head("2A", "Module 02 · Section A", "What We Stand For", "The Manifesto",
             "A manifesto is your brand's beliefs said out loud. It keeps your content, your team and your partners pointing the same way. Finish each line in the brand's own voice.")
    + f'<div class="manifesto">{man}</div>',
    module="02",
)
page(
    sec_head("2B", "Module 02 · Section B", "Content Roots", "What You Talk About",
             "Good content grows from a few deep roots. These six questions find yours, so you never stare at a blank calendar again.")
    + q(1, "The Problems You Solve", "What gets in your audience's way on a normal day? List the frustrations they would tell a friend about.", 3)
    + q(2, "What You Know", "Which topics could you teach for hours? Where do you see things others in your field miss?", 3)
    + q(3, "What People Ask", "What questions do people ask you again and again? What would they type into Google, YouTube or ChatGPT?", 3),
    module="02",
)
page(
    cont_head("2B", "Content Roots")
    + q(4, "Your Words", "Which words, phrases or ideas belong to your brand? How do you explain them?", 4)
    + q(5, "Your Stand", "If your brand held up a sign at a rally, what would it say? Keep it to one bold line.", 0, extra='<div class="poster"><div class="poster-board"></div><div class="poster-stick"></div></div>')
    + q(6, "Moments That Matter", "Which dates, seasons or events matter to your audience? (e.g. back to school, Independence Day, year-end planning, industry conferences) How do they link to what you do?", 4),
    module="02",
)

page(
    sec_head("2C", "Module 02 · Section C", "The Voice Sort", "How You Sound",
             "Collect real examples of posts, captions and phrases, then sort them into four piles. The piles become the edges of your brand voice.")
    + """
    <div class="piles">
      <div class="pile p-abs"><div class="p-head"><span class="p-n">01</span><div><h4>That's Us</h4><span>We would say this without thinking twice.</span></div></div><p>Which words, phrases and topics sound exactly like your brand?</p>""" + lines(6) + """</div>
      <div class="pile p-maybe"><div class="p-head"><span class="p-n">02</span><div><h4>Sometimes</h4><span>Fine for the right moment.</span></div></div><p>What works now and then, but shouldn't become your everyday tone?</p>""" + lines(6) + """</div>
      <div class="pile p-no"><div class="p-head"><span class="p-n">03</span><div><h4>Not Quite Us</h4><span>Nothing wrong with it. It just isn't our style.</span></div></div><p>What sounds good, but belongs to a different kind of brand?</p>""" + lines(6) + """</div>
      <div class="pile p-never"><div class="p-head"><span class="p-n">04</span><div><h4>Never Us</h4><span>We will not sound like this.</span></div></div><p>Which clichés, buzzwords or tones should your brand avoid completely?</p>""" + lines(6) + """</div>
    </div>"""
    + tip("Go with your first reaction. If a phrase like “leveraging synergies for holistic growth” makes you wince, it belongs in <strong>Never Us</strong>. A good voice sounds like a real person you would want to listen to."),
    module="02",
)

dict_rows = "".join(
    f'<tr><td class="idx">{i+1}</td><td></td><td></td><td></td></tr>' for i in range(5)
)
page(
    sec_head("2D", "Module 02 · Section D", "Writing Rules", "The Details",
             "Small choices, made once, keep every post, proposal and slide consistent.")
    + f"""
    <div class="rules">
      <div class="rule"><div class="r-n">01</div><div class="r-body"><h4>Spelling</h4><p>Which English do we write in?</p><div class="choice-row">{check("UK English")}{check("US English")}{check("Local mix")}</div><div class="ln short"></div></div></div>
      <div class="rule"><div class="r-n">02</div><div class="r-body"><h4>Local language</h4><p>Do we use Twi, Pidgin or other local phrases?</p><div class="choice-row">{check("Often")}{check("Sometimes")}{check("Never")}</div></div></div>
      <div class="rule"><div class="r-n">03</div><div class="r-body"><h4>Emojis and exclamation marks</h4><p>How freely do we use them?</p><div class="choice-row">{check("Freely", "Friendly and casual")}{check("Rarely", "Calm and confident")}</div></div></div>
      <div class="rule"><div class="r-n">04</div><div class="r-body"><h4>Headings</h4><p>How do we write titles and headings?</p><div class="choice-row">{check("Title Case")}{check("Sentence case")}{check("all lowercase")}</div></div></div>
    </div>
    <div class="q-title-plain"><span class="qn-inline">05</span>Your word list</div>
    <p class="hint wide">List 3 to 5 words in your field that people often spell or use wrongly, and decide how your brand writes them.</p>
    <table class="simple" data-stretch>
      <thead><tr><th class="idx">#</th><th>Word</th><th>How people get it wrong</th><th>How we write and use it</th></tr></thead>
      <tbody>{{dict_rows}}</tbody>
    </table>""".replace("{dict_rows}", dict_rows),
    module="02",
)

vibe = [
    ("The Era", "Which time period does your look borrow from?", "e.g. 1970s highlife album covers, Afrofuturism, clean modern minimal"),
    ("The Place", "Which real place feels like your brand?", "e.g. a lively market stall, a quiet garden in Aburi, a bright co-working space"),
    ("The Texture", "Which materials would your brand be made of?", "e.g. woven kente, raw wood, smooth glass, matte paper"),
    ("The Sound", "If your brand had a soundtrack, what would it be?", "e.g. highlife guitar, soft piano, Afrobeats energy, silence"),
    ("The Photo Style", "How should your photos and videos look?", "e.g. warm and grainy, bright natural daylight, bold high contrast"),
]
vcards = "".join(
    f'<div class="vcard"><div class="v-n">{i+1:02d}</div><h5>{t}</h5><p>{p}</p><p class="ex">{e}</p>{lines(3)}</div>'
    for i, (t, p, e) in enumerate(vibe)
)
page(
    sec_head("2E", "Module 02 · Section E", "Look & Feel", "The Mood",
             "Your brand speaks through images, colour and texture as much as words. These prompts set the mood before any design work starts.")
    + f"""<div class="vcards">{vcards}
      <div class="vcard tod"><div class="v-n">06</div><h5>Time of Day</h5><p>When does your brand feel most like itself?</p>
        <div class="tod-opts">
          <div class="tod-o morning"><span class="box"></span><strong>Morning</strong><span>Fresh, bright, full of energy</span></div>
          <div class="tod-o afternoon"><span class="box"></span><strong>Afternoon</strong><span>Warm, social, golden light</span></div>
          <div class="tod-o night"><span class="box"></span><strong>Night</strong><span>Calm, deep, a little moody</span></div>
        </div>
      </div>
    </div>""",
    module="02",
)

# ================================================================ MODULE 03
divider("03", "Audience & Experience: Who You Serve", [
    ("A", "The People Map", "Who Matters"),
    ("B", "The Audience Pulse", "Before and After"),
    ("C", "Your Ideal Client", "One Real Person"),
    ("D", "The Client Journey", "Step by Step"),
])

page(
    sec_head("3A", "Module 03 · Section A", "The People Map", "Who Matters",
             "A brand lives in a network of people, not just buyers. List everyone who shapes whether your brand grows.")
    + """
    <div class="groups">
      <div class="group"><div class="g-head"><span class="g-n">Group 1</span><h4>Who hires you</h4><span class="g-tag">Clients</span></div><p>Who pays for your work or decides to choose you? Think clients, students, buyers and the people who sign off on the decision.</p>""" + lines(3) + """</div>
      <div class="group"><div class="g-head"><span class="g-n">Group 2</span><h4>Who builds with you</h4><span class="g-tag">Partners</span></div><p>Who helps you deliver or grow? Think collaborators, team members, suppliers, platforms and event hosts.</p>""" + lines(3) + """</div>
      <div class="group"><div class="g-head"><span class="g-n">Group 3</span><h4>Who vouches for you</h4><span class="g-tag">Advocates</span></div><p>Whose word makes others trust you? Think past clients, peers, media, community leaders and online voices.</p>""" + lines(3) + """</div>
    </div>""",
    module="03",
)
page(
    cont_head("3A", "The People Map")
    + """<div class="q-title-plain"><span class="qn-inline">04</span>The Priority Grid</div>
    <p class="hint wide">Place each person or group from your map in a box, based on how much influence they have and how much they care about your brand. Then answer the question in each box.</p>
    <div class="matrix" data-stretch>
      <div class="axis-y"><span>Influence</span><em>High</em><em class="lo">Low</em></div>
      <div class="mx-grid">
        <div class="mx m-fac"><div class="mx-head"><h5>Keep Satisfied</h5><span>High influence · Low interest</span></div><p>What do they need from you to stay supportive?</p>""" + lines(5) + """</div>
        <div class="mx m-champ"><div class="mx-head"><h5>Key Players</h5><span>High influence · High interest</span></div><p>How will you involve them early and keep them close?</p>""" + lines(5) + """</div>
        <div class="mx m-fol"><div class="mx-head"><h5>Keep Informed</h5><span>Low influence · Low interest</span></div><p>What simple updates will keep them aware of you?</p>""" + lines(5) + """</div>
        <div class="mx m-con"><div class="mx-head"><h5>Keep Engaged</h5><span>Low influence · High interest</span></div><p>How can you give their enthusiasm somewhere to go?</p>""" + lines(5) + """</div>
      </div>
      <div class="axis-x"><em>Low</em><span>Interest</span><em>High</em></div>
    </div>""",
    module="03",
)

page(
    sec_head("3B", "Module 03 · Section B", "The Audience Pulse", "Before and After",
             "Ask real people from your <strong>Who hires you</strong> group. Their words matter more than our guesses. Capture what they feel and need before they choose someone like you, and after.")
    + """
    <div class="stim">
      <div class="stim-col-h"></div>
      <div class="stim-col-h"><span class="pill dark">Feelings</span></div>
      <div class="stim-col-h"><span class="pill blue">Results</span></div>
      <div class="stim-row-h before"><span>Before</span><em>choosing someone</em></div>
      <div class="stim-cell"><p>What would make you feel confident and safe about hiring someone for this?</p><div class="goal">Listen for: worries, doubts, hopes</div>""" + lines(6) + """</div>
      <div class="stim-cell"><p>What do you need to walk away with? What would make it worth the money?</p><div class="goal">Listen for: outcomes, deadlines, must-haves</div>""" + lines(6) + """</div>
      <div class="stim-row-h after"><span>After</span><em>working together</em></div>
      <div class="stim-cell"><p>How did you feel after working with us (or someone like us)? What stayed with you?</p><div class="goal">Listen for: the feeling they would share</div>""" + lines(6) + """</div>
      <div class="stim-cell"><p>What could have made the experience easier, faster or better?</p><div class="goal">Listen for: gaps you can fix</div>""" + lines(6) + """</div>
    </div>""",
    module="03",
)

page(
    sec_head("3C", "Module 03 · Section C", "Your Ideal Client", "One Real Person",
             "Turn your audience into one person you can picture. It is easier to speak to someone than to everyone.")
    + """
    <div class="persona">
      <div class="pc-photo"><div class="pc-ph"><svg viewBox="0 0 24 24" width="34" height="34"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><span>Picture them</span><em>Add a photo, a sketch or a few words about how they look and where they spend their day</em></div></div>
      <div class="pc-id">
        <div class="f-label">01 · Name and nickname</div><p class="f-prompt">Give them a name and a short description (e.g. “Ama, the busy consultant ready to be known”)</p>""" + lines(2) + """
        <div class="pc-quote"><span class="qmark">“</span><div><div class="f-label light">02 · In their words</div><p>One sentence they might say that sums up what they need.</p>""" + lines(2, "on-dark") + """</div></div>
      </div>
      <div class="pc-demo">
        <div class="f-label">03 · Their life</div>
        <div class="demo-grid">
          <div><span>Age</span><div class="ln"></div></div><div><span>Work</span><div class="ln"></div></div>
          <div><span>Family</span><div class="ln"></div></div><div><span>Location</span><div class="ln"></div></div>
          <div class="full"><span>A normal day</span><div class="ln"></div><div class="ln"></div></div>
        </div>
      </div>
      <div class="pc-needs"><div class="f-label">04 · What they need</div><p class="f-prompt">What are they trying to achieve? How would your work make that easier or faster?</p>""" + lines(6) + """</div>
      <div class="pc-pain"><div class="f-label orange">05 · What holds them back</div><p class="f-prompt">What frustrates them? What makes them slow to trust someone like you?</p>""" + lines(6) + """</div>
    </div>""",
    module="03",
)

journey_rows = "".join(
    f"""<tr><td class="jm"><span class="jm-n">{i+1}</span><div class="ln"></div></td><td></td>
    <td class="feel"><div class="faces"><span class="f-pos">+</span><span class="f-neu">0</span><span class="f-neg">−</span></div></td><td></td><td></td></tr>"""
    for i in range(6)
)
page(
    sec_head("3D", "Module 03 · Section D", "The Client Journey", "Step by Step",
             "Follow your ideal client through one real situation, from first need to after the work is done.")
    + """<div class="scenario"><span>The situation</span><p>What is your client trying to get done?</p><div class="ln"></div></div>
    <p class="hint wide">Break it into 4 to 6 moments in order (e.g. noticing the problem, searching, first call, working together, results, telling others). Fill in each row and circle how they feel.</p>
    <table class="journey" data-stretch>
      <thead><tr><th>Moment</th><th>Doing<span>What they do, online and offline</span></th><th>Feeling<span>Circle one</span></th><th>Thinking<span>What's on their mind</span></th><th>Where they meet you<span>Channels and places</span></th></tr></thead>
      <tbody>""" + journey_rows + """</tbody>
    </table>"""
    + tip("Pay close attention to the moments you circled minus. Each low point is a chance to step in with the right message, tool or gesture at the right time."),
    module="03",
)

# ================================================================ MODULE 04
divider("04", "Story & Synthesis: The Brand in One Picture", [
    ("A", "The Transformation Story", "Your Client as the Hero"),
    ("B", "Brand on a Page", "Everything in One View"),
])

scenes = [
    ("Meet them…", "Who is your client at the start? Describe their world in a few lines."),
    ("Every day, they…", "What does a normal day or week look like for them?"),
    ("But there's a problem…", "What keeps getting in their way? What does it cost them?"),
    ("They tried…", "What did they try before? Why didn't it work?"),
    ("What they really want is…", "What do they hope for, deep down, for their work or life?"),
    ("Then they find you…", "How do they meet your brand? What do you offer them at that moment?"),
    ("Your way is different because…", "What do you do that the other options didn't? Why does it work?"),
    ("Now they…", "What has changed for them? How do they feel, and what can they do now?"),
]


def scene_cards(rng):
    return "".join(
        f'<div class="scene{" s-hl" if i == 5 else ""}"><div class="sc-top"><span class="sc-n">Scene {i+1}</span></div><h4>{t}</h4><p>{p}</p>{lines(6)}</div>'
        for i, (t, p) in [(i, scenes[i]) for i in rng]
    )


page(
    sec_head("4A", "Module 04 · Section A", "The Transformation Story", "Your Client as the Hero",
             "Every strong brand story is about the client's change, not the brand's greatness. Your client is the hero. Your brand is the guide who helps them get there.")
    + '<div class="roles"><div class="role"><span class="r-dot blue"></span><strong>Hero</strong> = your client</div><div class="role"><span class="r-dot orange"></span><strong>Guide</strong> = your brand</div></div>'
    + f'<div class="scenes">{scene_cards(range(4))}</div>',
    module="04",
)
page(
    cont_head("4A", "The Transformation Story")
    + f'<div class="scenes">{scene_cards(range(4, 8))}</div>'
    + tip("Watch Scene 6. If it starts to sound like “then they found our award-winning team,” the brand has stolen the spotlight. Turn it back to the client: <strong>“Then they found [Brand], and for the first time they could explain their value in one clear sentence.”</strong>"),
    module="04",
)

page(
    sec_head("4B", "Module 04 · Section B", "Brand on a Page", "Everything in One View",
             "Pull your answers together into one page you could pin on a wall. If it fits here, the strategy is clear.")
    + """
    <div class="blueprint">
      <div class="bp bp1"><div class="bp-n">01</div><h4>The Core Truth</h4><p>The one belief your brand is built on.</p><p class="ex">e.g. “Every expert deserves to be known for what they know.”</p>""" + lines(4) + """</div>
      <div class="bp bp2"><div class="bp-n">02</div><h4>Picture Words</h4><p>3 or 4 words a designer could draw. They guide the look and the way you work.</p><p class="ex">e.g. Bridge, Spark, Roots, Ladder</p><div class="slots">""" + "<div class='slot'></div>" * 4 + """</div></div>
      <div class="bp-core"><img src="assets/logo-cream.png" alt=""><span>Brand<br>on a Page</span></div>
      <div class="bp bp3"><div class="bp-n">03</div><h4>The Personality</h4><p>4 human words that describe the brand.</p><p class="ex">e.g. Warm, Sharp, Grounded, Bold</p><div class="slots">""" + "<div class='slot'></div>" * 4 + """</div></div>
      <div class="bp bp4"><div class="bp-n">04</div><h4>The Values</h4><p>3 values that guide what the brand does and says.</p><p class="ex">e.g. Clarity, Respect, Growth</p><div class="slots three">""" + "<div class='slot'></div>" * 3 + """</div></div>
    </div>""",
    module="04",
)

# ================================================================ MODULE 05
divider("05", "Digital & Growth: Where Your Brand Shows Up", [
    ("A", "Touchpoints & Your Signature Moment", "Every Point of Contact"),
    ("B", "The Channel Map", "Where You Connect"),
    ("C", "Big Pot, Many Plates", "Make Once, Share Often"),
    ("D", "The Rollout Roadmap", "Launch to Leadership"),
    ("E", "Measuring What Matters", "Is It Working?"),
])

tp = [
    ("Printed", ["Business cards", "Proposals", "Workbooks", "Packaging", "Event banners"]),
    ("Digital", ["Website", "Email signature", "Slide decks", "PDF guides", "Newsletter", "Social profiles"]),
    ("Personal", ["Calls", "Voice notes", "Presentations", "Client meetings", "WhatsApp chats"]),
    ("Spaces", ["Office or studio", "Workshop venue", "Online meeting room", "Background music"]),
    ("Keepsakes", ["Stickers", "T-shirts", "Notebooks", "Thank-you gifts"]),
]
tp_html = "".join(
    f'<div class="tp"><h5>{c}</h5>' + "".join(check(i) for i in items) + check("Other") + '<div class="ln"></div></div>'
    for c, items in tp
)
page(
    sec_head("5A", "Module 05 · Section A", "Touchpoints & Your Signature Moment", "Every Point of Contact",
             "A touchpoint is any moment someone meets your brand. Each one either builds trust or chips away at it.")
    + q(1, "Your Touchpoints", "Tick every touchpoint your brand has or needs. Add any that are missing.", 0, extra=f'<div class="tps">{tp_html}</div>')
    + q(2, "Where They Meet You", "Look back at your Client Journey. Which of these touchpoints show up at the moments that matter most?", 3),
    module="05",
)
page(
    cont_head("5A", "Touchpoints & Your Signature Moment")
    + """
    <div class="wow">
      <div class="wow-glow"></div>
      <div class="wow-head"><span class="wow-burst">WOW!</span><div><div class="eyebrow light">Question 03</div><h3>Your Signature Moment</h3></div></div>
      <p>Which one touchpoint will you go the extra mile on, so people remember it and talk about it?</p>
      <div class="wow-ex">
        <div><strong>On signing</strong><span>A personal voice note from you the same day</span></div>
        <div><strong>On delivery</strong><span>The strategy printed and framed as a poster</span></div>
        <div><strong>After the work</strong><span>A 30-day check-in with one fresh idea</span></div>
      </div>
      """ + lines(6, "on-dark") + """
    </div>"""
    + q(4, "How will it work?", "Walk through the moment step by step. What will the client see, hear, receive or feel?", 6),
    module="05",
)

channels = ["LinkedIn", "Instagram", "Email newsletter", "Podcast", "YouTube", "TikTok", "X (Twitter)", "Website / Blog", "WhatsApp", "Facebook"]
ch_html = "".join(check(c) for c in channels)
page(
    sec_head("5B", "Module 05 · Section B", "The Channel Map", "Where You Connect",
             "Go where your people already are. This map shows who you reach, through which channels, and where the gaps are.")
    + q(1, "Your Channels", "Based on where your Key Players and Advocates spend time, which channels should your brand focus on?", 0, extra=f'<div class="channels">{ch_html}{check("Other")}</div><div class="ln"></div>')
    + q(2, "Draw the Connections", "Put your brand in the middle. Draw lines to the people on your map and label each line with the channel that connects you.", 0, extra='<div class="drawbox" data-stretch><span>Sketch your map here</span><div class="node n1">Brand</div></div>')
    + q(3, "What the Map Tells You", "Step back and look. What are the 3 or 4 big takeaways? (e.g. “Our clients are on LinkedIn and WhatsApp, not TikTok, so we start there.”)", 0, extra='<ol class="numbered">' + "<li><div class='ln'></div></li>" * 4 + "</ol>"),
    module="05",
)

tapas = [
    ("Clip It", "Cut a 20-minute talk into 5 short videos."),
    ("Carousel It", "Turn 5 key points from an article into a swipeable post."),
    ("Voice Note It", "Share one big idea as a WhatsApp status or broadcast."),
    ("Thread It", "Turn a long piece into a LinkedIn or X thread."),
]
tapas_html = "".join(
    f'<div class="tapa"><div class="tapa-n">{i+1:02d}</div><h5>{t}</h5><p>{p}</p>{lines(3)}</div>' for i, (t, p) in enumerate(tapas)
)
page(
    sec_head("5C", "Module 05 · Section C", "Big Pot, Many Plates", "Make Once, Share Often",
             "Cook one big pot of content, then serve it on many plates. You save time and every channel stays fed.")
    + f"""
    <div class="sandwich">
      <div class="sw-label"><span class="pill orange">The Big Pot</span><h4>Your main piece of content</h4><p>What is the one deep, valuable piece you will make once or twice a month? (e.g. a long article, a workshop recording, a podcast episode, a live session)</p></div>
      {lines(4)}
    </div>
    <div class="flow-arrow"><div class="flow-line"></div><span>serve it as</span></div>
    <div class="tapas-head"><span class="pill blue">The Plates</span><h4>Smaller pieces from the same pot</h4><p>How will you turn the Big Pot into smaller pieces for each channel?</p></div>
    <div class="tapas">{tapas_html}</div>""",
    module="05",
)

phases = [
    ("Launch", "Get the basics right", "Weeks 1–4", "What must be ready before you go public?", ["Visual identity (logo, colours, brand on a page)", "Everyday tools (cards, email signature, slide template)", "Home base (website or link page, 2 main social profiles)"]),
    ("Build", "Show up consistently", "Months 1–3", "What will you start doing every week after launch?", ["e.g. weekly posts, a newsletter, a simple lead magnet, a media kit"]),
    ("Grow", "Go deeper", "Months 3–6", "What bigger pieces will you add next?", ["e.g. video series, a workshop, a podcast, partnerships"]),
    ("Lead", "Own your space", "Months 6+", "What will make you the go-to name in your field?", ["e.g. speaking, a book or course, community events, awards"]),
]
ph_html = ""
for i, (t, s, w, qtext, ex) in enumerate(phases):
    checks = "".join(check(e) for e in ex) if i == 0 else f'<p class="ex">{ex[0]}</p>'
    ph_html += f"""<div class="phase ph{i}"><div class="ph-dot"></div><div class="ph-when">{w}</div><div class="ph-card"><h4>{t}</h4><div class="ph-sub">{s}</div><p>{qtext}</p>{checks}{lines(1 if i == 0 else 2)}</div></div>"""
page(
    sec_head("5D", "Module 05 · Section D", "The Rollout Roadmap", "Launch to Leadership",
             "Put your plan on a calendar. Dates turn good intentions into real progress, and help you budget time and money.")
    + f'<div class="timeline"><div class="tl-line"></div>{ph_html}</div>',
    module="05",
)

kpis = [
    ("Perception", "Are people starting to see you the way you want?", "client feedback, how people introduce you, survey answers"),
    ("Revenue", "What business results are you aiming for?", "new clients, average project value, repeat clients"),
    ("Leads", "Are more of the right people reaching out?", "enquiries, newsletter sign-ups, guide downloads"),
    ("Content", "Is your content reaching and helping people?", "saves, shares, comments, profile visits"),
    ("Community", "Are people showing up in person or live?", "event attendance, referrals, invitations to speak"),
]
kpi_rows = "".join(
    f'<tr><td class="kpi-type"><span class="k-n">{i+1:02d}</span><strong>{t}</strong><p>{qq}</p><em>e.g. {e}</em></td><td></td><td></td><td></td></tr>'
    for i, (t, qq, e) in enumerate(kpis)
)
page(
    sec_head("5E", "Module 05 · Section E", "Measuring What Matters", "Is It Working?",
             "A strategy isn't finished until you know how you will measure it. Pick a few numbers that link your brand to real results.")
    + f"""<table class="kpis" data-stretch>
      <thead><tr><th>Area</th><th>What we'll measure</th><th>Target</th><th>How and how often</th></tr></thead>
      <tbody>{kpi_rows}</tbody>
    </table>""",
    module="05",
)

# ---------------------------------------------------------------- BACK COVER
page(
    """
    <div class="glow c1"></div><div class="glow c2"></div>
    <div class="back-inner">
      <img src="assets/logo.png" class="back-logo" alt="KraitiveSon">
      <h2>You've done the hard part.</h2>
      <p>Honest answers make a clear brand. Send your completed workbook back to Joseph, and we'll turn it into a strategy you can use.</p>
      <div class="back-sign">
        <div class="ln cream"></div>
        <span>Completed by</span>
      </div>
    </div>
    <div class="cover-foot back-foot"><img src="assets/wordmark-cream.png" alt="KraitiveSon"><span>Strategy. Design. Growth.</span></div>
    """,
    kind="back",
)

# ---------------------------------------------------------------- RENDER
MODULE_NAMES = {
    "01": "Brand Foundation",
    "02": "Voice & Content",
    "03": "Audience & Experience",
    "04": "Story & Synthesis",
    "05": "Digital & Growth",
}

html_pages = []
for i, p in enumerate(pages, start=1):
    if p["kind"] == "content":
        mod = f'Module {p["module"]} · {MODULE_NAMES[p["module"]]}' if p["module"] else "Introduction"
        chrome_top = f'<div class="p-top"><img src="assets/logo.png" class="p-logo" alt=""><span class="p-doc">Brand Strategy Questionnaire</span><span class="p-mod">{mod}</span></div>'
        chrome_bot = f'<div class="p-bot"><span class="p-num">{i:02d}</span><span class="p-brand">KraitiveSon</span><span class="p-tag">Strategy. Design. Growth.</span></div>'
        html_pages.append(f'<section class="page content" id="p{i}" data-page="{i}">{chrome_top}<div class="p-body">{p["body"]}</div>{chrome_bot}</section>')
    else:
        num = f'<div class="p-num-dark">{i:02d}</div>' if p["kind"] == "divider" else ""
        html_pages.append(f'<section class="page {p["kind"]}" id="p{i}" data-page="{i}">{p["body"]}{num}</section>')

css = (Path(__file__).parent / "styles.css").read_text()
fill_js = (Path(__file__).parent / "fill.js").read_text()
export_js = (Path(__file__).parent / "export.js").read_text()
OUT.write_text(f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brand Strategy Questionnaire</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geom:wght@300..900&family=Caveat:wght@400..700&display=swap" rel="stylesheet">
<style>{css}</style>
<script>if (location.search.includes("solo")) document.documentElement.classList.add("solo");</script>
</head>
<body>
{''.join(html_pages)}
<script>{fill_js}</script>
<script>{export_js}</script>
</body>
</html>
""")
print(f"Wrote {OUT} with {len(pages)} pages")
