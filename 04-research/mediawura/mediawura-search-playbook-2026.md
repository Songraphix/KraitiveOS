**MediaWura**

# The MediaWura Search Playbook

How to get found on Google and recommended by ChatGPT, Gemini, Claude, Perplexity and Google AI Overviews in 2026.

**Who** **it's** **for:** business owners, marketers and developers who want their business to show up when buyers search, or ask an AI assistant who to buy from.

**What's** **inside:** how AI assistants choose who to recommend, a 10-step process from measurement to local SEO, schema templates, 30+ copy-paste prompts, and a 90- day checklist.

Free to read and share · Updated 22 October 2026 · mediawura.com

# How to use this playbook

This is the process MediaWura runs for every client who wants to be found on Google and recommended by ChatGPT, Gemini, Claude, Perplexity and Google AI Overviews. It is the same process MediaWura uses on its own site, and the one PayLead runs on paylead.app.

Work through the steps in order. Step 0 (measurement) and Step 1 (technical foundation) come first because nothing else counts if crawlers cannot read the site or you cannot see what changed. Steps 2 to 4 build the entity layer: the pages and markup that tell machines exactly who the business is. Steps 5 to 10 grow demand: research, pages, tools, reviews and mentions.

**Placeholders.** Replace every square-bracket value with the client's real information.

| **Placeholder** | **Meaning** | **Example** |
| --- | --- | --- |
| \[Company\] | Brand name | PayLead |
| \[domain\] | Root domain | paylead.app |
| \[City\] | Headquarters or service city | Accra |
| \[Competitor\] | A real, named competitor | Selar |

and payments platform for creators

small businesses in Ghana and Nigeria

written on LinkedIn

**Three** **business** **types.** Every step applies to all three, but the weight shifts. The playbooks section near the end gives each type its own order of work.

- **Software** **and** **startups** **(SaaS,** **apps,** **platforms).** Win on comparison pages, "alternatives to" pages, free tools, documentation and the About and Facts pages.
- **Ecommerce** **stores** **(online** **shops,** **D2C** **brands).** Win on product and category pages, Product and Offer schema, Merchant Center feeds, reviews and buying guides.
- **Physical** **products** **and** **local** **businesses** **(shops,** **showrooms,** **service** **providers).** Win on Google Business Profile, location pages, reviews, local citations and "near me" intent.

**The** **one** **rule** **above** **all** **others.** Every fact you publish must be true, current and identical everywhere it appears: website, schema, Google Business Profile, social bios and directories. AI systems recommend the brands they can describe with confidence. Contradictions make them hedge or pick a competitor.

### Exactly how to use it, starting from nothing

1. **Read** **two** **sections** **first:** "How Google and AI assistants decide who to recommend" (so you know why each step exists) and "The 90-day rollout and master checklist" (so you know the order).
2. **Start** **a** **client** **folder** with three files: the approved facts list, the content map spreadsheet (Step 5d) and the prompt tracker (Step 0). Everything else in the playbook reads from or writes to these

three.

3. **Write** **the** **approved** **facts** **list** **before** **anything** **else.** Name, entity sentence, founding year, founder, location, products or services, prices, delivery, payment methods, contact, social links, competitors. The client confirms it in writing. Every prompt in this playbook gets this list pasted in.
4. **Run** **the** **audit** **prompts** **A1** **to** **A7** in "Starting from scratch" in the prompt library. One day of work tells you what is broken and what to do first.
5. **Follow** **the** **90-day** **checklist** week by week. Each checklist line points to a step; each step has its prompt.
6. **Run** **each** **prompt** **the** **same** **way:**

    1. Open Claude. Use Claude Cowork or the Claude in Chrome extension for any prompt that says "open Chrome", because it needs to browse.
    2. Paste the approved facts list first, then the prompt.
    3. Replace every {{double-brace}} value. Leave nothing generic.
    4. Ask for the output as a table or spreadsheet you can paste into the client folder.
    5. Check every claim, number and URL in the output against the facts list or the live page. Anything Claude marks \[CHECK\] or \[MISSING\] goes back to the client.
    6. Publish only what is true today.

7. **Keep** **the** **weekly** **routine:** run the tracked prompts, publish one or more pages, send review requests, chase one or two links, log sign-up or lead sources.
8. **Send** **the** **monthly** **report** (Step 0) and adjust the content map to what moved.

# How Google and AI assistants decide who to recommend

AI assistants recommend brands from two sources: what they learned in training, and what they find in a live web search when the question is asked. Training data comes from the open web, so it rewards brands mentioned widely over years. Live search rewards pages that are crawlable, indexed, clear and current. GEO (generative engine optimisation) is SEO plus the work that makes a brand easy to find, read, trust and quote in both.

### The answer pipeline

1. A person asks a question in full sentences.
2. The assistant splits it into several searches behind the scenes. Google calls this query fan-out.
3. Each search runs against an index: Google's for AI Overviews, AI Mode and Gemini; Bing's for Copilot; OpenAI's own index plus licensed and third-party results for ChatGPT; Brave's for Claude; Perplexity's own.
4. The assistant fetches the top pages and reads the raw HTML. Most AI fetchers do not run JavaScript.
5. It writes an answer from the passages it trusts and agrees on, and cites some of them.

Every step is a place to win or lose: be in the index, be in the top results for the fan-out searches, be readable without JavaScript, and say clearly quotable things that other sources confirm.

### Where each assistant gets its sources

**Assistant** **Where** **sources** **come** **from** **Crawler** **to** **allow** **Blocking** **it** **means**

Google AI Google's normal search index; a Googlebot Out of Google Search. Google- Overviews and page must be indexed and eligible Extended only covers Gemini AI Mode for a snippet training and grounding, not AI

Overviews

Gemini app Google index and Google Maps data Googlebot, Google- Less use in Gemini answers Extended

ChatGPT OpenAI's own index plus several OAI-SearchBot; Not shown in ChatGPT search

providers (reported: Google results ChatGPT-User fetches answers

via data vendors, Yelp, TripAdvisor, on request Microsoft)

Claude Brave Search, then live fetches Claude-SearchBot, Not indexed or fetched for Claude-User Claude answers

Perplexity Its own index PerplexityBot; Not shown in Perplexity results Perplexity-User

fetches on request

**Assistant** **Where** **sources** **come** **from** **Crawler** **to** **allow** **Blocking** **it** **means**

Microsoft Bing index Bingbot Out of Bing and Copilot Copilot

Training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) are a separate business decision. Blocking them does not remove a site from live AI search, but allowing them keeps the brand in future models' memory. For most businesses that want to be recommended, allow them all.

Sources: [OpenAI](https://developers.openai.com/api/docs/bots) [crawlers,](https://developers.openai.com/api/docs/bots) [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) [crawlers,](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) [Perplexity](https://docs.perplexity.ai/guides/bots) [crawlers,](https://docs.perplexity.ai/guides/bots) [Google](https://developers.google.com/search/docs/appearance/ai-features) [AI](https://developers.google.com/search/docs/appearance/ai-features) [features,](https://developers.google.com/search/docs/appearance/ai-features) [Google](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) [crawlers,](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) [Peec](https://docs.peec.ai/research/chatgpt-search-result-providers) [on](https://docs.peec.ai/research/chatgpt-search-result-providers) [ChatGPT's](https://docs.peec.ai/research/chatgpt-search-result-providers) [providers,](https://docs.peec.ai/research/chatgpt-search-result-providers) [Claude](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [and](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [Brave.](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/)

## What the evidence says gets cited

**Finding** **Number** **Source**

Brand mentions on other sites predict Correlation 0.664 for mentions vs 0.218 for [Ahrefs,](https://ahrefs.com/blog/ai-overview-brand-correlation/) [2025](https://ahrefs.com/blog/ai-overview-brand-correlation/) AI Overview visibility far better than backlinks, 75,000 brands

backlinks

Adding quotations, statistics and cited Up to +41% (quotes), +31% (statistics), +28% [Princeton](https://arxiv.org/html/2311.09735v3) [GEO](https://arxiv.org/html/2311.09735v3) sources lifts visibility in generative (sources); keyword stuffing −8% [paper,](https://arxiv.org/html/2311.09735v3) [KDD](https://arxiv.org/html/2311.09735v3) [2024](https://arxiv.org/html/2311.09735v3) answers

The same edits help lower-ranked About +115% at position 5 [Princeton](https://arxiv.org/html/2311.09735v3) [GEO](https://arxiv.org/html/2311.09735v3) pages most [paper](https://arxiv.org/html/2311.09735v3)

"Best X" lists are the top page type 43.8% of cited pages; 79% updated in the past year [Ahrefs,](https://ahrefs.com/blog/best-lists-research/) [2025](https://ahrefs.com/blog/best-lists-research/) ChatGPT cites for discovery prompts

AI assistants cite fresher pages than 25.7% fresher on average; ChatGPT the freshest [Ahrefs,](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) [2025](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) organic results

Citations come from the top of the 44% from the first 30% of a page; 78% of cited [Kevin](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [Indig,](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [2026](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) page and from headings questions are headings; definitive wording cited

about 2x as often

YouTube, Reddit, Facebook and YouTube 22.9%, Reddit 18.5%, Facebook 10.1%, [Ahrefs,](https://ahrefs.com/blog/most-cited-domains-ai-overviews/) [2026](https://ahrefs.com/blog/most-cited-domains-ai-overviews/) Wikipedia dominate AI Overview Wikipedia 4.0%

citations

ChatGPT leans on Wikipedia; Perplexity 7.8% and 6.6% of citations [Profound,](https://www.tryprofound.com/blog/ai-platform-citation-patterns) [2025](https://www.tryprofound.com/blog/ai-platform-citation-patterns) leans on Reddit

Fewer AI Overview citations come from 38%, down from 76% a year earlier [Search](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [Engine](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) the organic top 10 [Journal,](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [2026](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/)

Brands cited in an AI Overview get +35% organic, +91% paid clicks (correlation) [Seer](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update) [Interactive,](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update) more clicks [2025](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update)

Main AI crawlers do not run JavaScript GPTBot, ClaudeBot, PerplexityBot fetch raw HTML [Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler) only

Citation shares swing month to month (Reddit's share of ChatGPT answers fell from about 60% to 10% in September 2025, per [Semrush)](https://www.semrush.com/blog/most-cited-domains-ai/). Treat the platform numbers as direction, not law.

### What this means in practice

1. **Be** **readable:** server-rendered HTML, open to search and AI crawlers, indexed in Google and Bing (Step 1).
2. **Be** **unambiguous:** one entity sentence and one set of facts, identical everywhere (Steps 2 to 4).
3. **Be** **the** **best** **answer:** answer-first pages with numbers, tables, quotes and sources, refreshed often (Steps 6 and 7).
4. **Be** **talked** **about:** mentions on lists, Reddit, YouTube, reviews and press, because models trust what others say about a brand more than what it says about itself (Step 9).

### What does not matter as much as people claim

- **llms.txt.** Ahrefs found 97% of llms.txt files got zero requests in a month, and Google says no AI text files are needed. Cheap to add, but not a lever (Step 3).
- **Schema** **as** **an** **AI** **ranking** **trick.** Ahrefs' controlled test found no significant lift in AI citations from adding JSON-LD. Schema still matters for Google rich results and for clarity, so do it, but do not expect it alone to win AI answers [(Ahrefs,](https://ahrefs.com/blog/schema-ai-citations/) [2026)](https://ahrefs.com/blog/schema-ai-citations/).
- **Special** **"AI** **optimisation"** **for** **Google.** Google states there are no extra requirements for AI Overviews beyond normal SEO best practice.
- **Keyword** **stuffing.** It lowers visibility in generative answers.

# Step 0: Measure before you change anything

Set up five measurements in week one, record a baseline, and report against it every month. Without them, AI-driven sign-ups land in "direct" traffic and nobody can prove the work paid.

1. Search engine accounts

- **Google** **Search** **Console:** verify the domain property (DNS), submit the sitemap, and record impressions, clicks and indexed pages. AI Overviews and AI Mode clicks are counted inside normal web search numbers, and the Search Generative AI performance report (global since August 2026) shows impressions in those features by page, country and date.
- **Bing** **Webmaster** **Tools:** verify (it can import from Search Console in one click) and submit the sitemap. Bing's index powers Microsoft Copilot and is one of several sources behind ChatGPT, and its AI Performance report (preview since February 2026) shows how often Copilot and Bing AI answers cite each page. Use URL Submission for the 100 most important pages and IndexNow for new ones.

2. AI referral traffic in analytics

AI assistants that link to a site send visitors with a referrer, and ChatGPT adds utm\_source=chatgpt.com to its links. Create an "AI assistants" channel that matches these sources, placed above Referral so it is not swallowed:

```
chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|meta\.ai|chat\.deepseek\.com|grok\.com|you\.com
```

GA4 added a built-in AI Assistant channel in mid-2026 (it covers ChatGPT, Gemini, Copilot, DeepSeek and Grok but not Google AI Overviews, and is not retroactive). For older data and the missing tools, copy the default channel group, add a channel with "Source matches regex" using the pattern above, and move it above Referral. ChatGPT only adds its tag for sites that allow OAI-SearchBot. Server-side logging (as PayLead does) is more complete because it does not depend on cookie consent or ad blockers.

3. AI crawler visits

Log the user agents of AI crawlers in server or CDN logs: GPTBot, OAI-SearchBot and ChatGPT-User (OpenAI), ClaudeBot, Claude-SearchBot and Claude-User (Anthropic), PerplexityBot and Perplexity- User, Google-Extended, Applebot-Extended, Bingbot, meta-externalagent. A page that no AI crawler has fetched cannot be quoted from live search. Cloudflare's AI Crawl Control report shows the same data without code.

4. Self-reported attribution

Add "How did you hear about us?" to the sign-up, checkout, booking or contact form, with ChatGPT, Gemini, Perplexity, Google search, Instagram, TikTok, a friend and Other as options. If they pick an AI tool, ask what they asked it. Many AI recommendations never produce a click (the person reads the answer, then types the brand name later), so this question catches what analytics misses. PayLead combines this survey with ChatGPT's tagged links; the tags alone show ChatGPT as one of its biggest sources of new sign-ups.

For calls, ask the same question on the phone and log it in the CRM next to the lead.

5. The AI visibility score

Run the 30 to 50 tracked prompts from Step 5c in ChatGPT, Gemini, Perplexity, Google AI Mode and Claude every week or two. Record, per prompt and engine:

**Field** **Example**

Prompt Best platform to sell ebooks in Ghana with mobile money

Engine ChatGPT (search on)

Brand named? Yes, position 2 of 5

Competitors named Selar, Gumroad

URLs cited The pages the answer linked

Accurate? Yes, or which fact was wrong

The headline number is the share of prompts where the brand is named. PayLead's target was 10 of 40 within two months, 20 within six and 28 within a year. Answers vary run to run, so judge trends over several weeks, not single checks. Paid tools (Profound, Peec AI, Otterly, Semrush's AI toolkit, Ahrefs Brand Radar) automate this when the client can afford one; a spreadsheet works for everyone else.

### The monthly report

**Measure** **Source**

Sign-ups, orders, calls or leads by channel, with AI separate Analytics, CRM, form survey

AI visibility score and its trend Prompt tracker

Search clicks and impressions for money pages Search Console, Bing Webmaster Tools

Pages indexed in Google and Bing Search Console, Bing Webmaster Tools

AI crawler visits to key pages Server or CDN logs

New reviews and average rating Google Business Profile, review sites

# Step 1: Technical foundation

If a crawler cannot fetch and read a page, nothing else in this playbook can help it. Run these checks on the homepage, /about, /pricing, the top product or service pages and one blog post.

### 1a. Server-rendered HTML

GPTBot, ClaudeBot and PerplexityBot read raw HTML and do not run JavaScript. A site built only in the browser (a React, Vue or Vite single-page app, or many no-code builders) shows them an empty page. One online store we checked showed AI crawlers just 18 words.

- **Test:** `curl -A "GPTBot" https://[domain]/ | grep "[a sentence from the page]"` , or view source in the browser (not Inspect). The H1, first paragraph, prices, Key Facts and JSON-LD must all be in the raw HTML.
- **Fix:** server-side rendering (Next.js, Nuxt, Inertia SSR, Laravel Blade), static pre-rendering, or a pre- render service for crawlers. PayLead turns SSR on for every public page and leaves the logged-in dashboard client-side.
- Pages that need JavaScript for their main content get a `<noscript>` fallback with the title and description at minimum.

### 1b. Plain-text brand name

Write the brand name in ordinary letters in titles, headings, schema and body text. Styled Unicode letters (𝚜𝚗𝚎𝚊𝚔𝚎𝚛𝚜) are different characters to a machine, so search engines and AI cannot match them to the brand. Style the name with CSS fonts instead.

### 1c. robots.txt that lets the right crawlers in

For a business that wants to be recommended, allow search and AI crawlers and block only private areas:

```
User-agent: *Allow: /
Disallow: /admin/
Disallow: /dashboard/
Disallow: /cart
Disallow: /checkout
# Named so a future blanket rule never blocks them by accidentUser-agent: OAI-SearchBot
User-agent: ChatGPT-UserUser-agent: GPTBot
User-agent: Claude-SearchBotUser-agent: Claude-User
User-agent: ClaudeBot
User-agent: PerplexityBot
User-agent: Perplexity-UserUser-agent: Google-Extended
User-agent: Applebot-Extended
```

```
Allow: /
Sitemap: https://[domain]/sitemap.xml
```

Then fetch the live file ( `curl https://[domain]/robots.txt` ). What the server code says is not always what the world sees.

### 1d. Cloudflare and other CDNs

Cloudflare changed AI crawler defaults twice. Since July 2025 it can block AI crawlers by default, and its managed robots.txt can add rules to or replace yours (PayLead's live robots.txt was Cloudflare's text with no sitemap line until the setting was turned off). Since July 2026, AI bot controls are split into Search, Agent and Training, and from September 2026 new domains and Free-plan sites block Training and Agent bots on pages with ads. Crawlers with several jobs (Googlebot, Bingbot, Applebot) follow the strictest rule that applies.

Check in the Cloudflare dashboard: Security, AI bot policies (Search and Agent allowed), the managed robots.txt setting, and Bot Fight Mode. Then confirm in the server logs that GPTBot, OAI-SearchBot, ClaudeBot and PerplexityBot receive 200 responses. Sources: [Cloudflare,](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) [2025,](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) [The](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [Decoder,](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [2026.](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/)

### 1e. Do not opt out of Google's AI features

Since August 2026, Search Console has a setting that removes a site from AI Overviews and AI Mode. Sites that use it get no traffic or impressions from those features. Leave it off unless the client sells content that AI answers would replace ([Google)](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/).

### 1f. Sitemaps and fast indexing

- Generate the XML sitemap from the database or CMS so new pages appear automatically, with real lastmod dates. Submit it in Search Console and Bing Webmaster Tools and list it in robots.txt.
- **IndexNow** tells Bing, Yandex, Naver, Seznam and Yep about new or changed URLs within minutes. Google does not use it ([IndexNow](https://www.indexnow.org/faq) [FAQ)](https://www.indexnow.org/faq). PayLead pings IndexNow whenever a post is published, renamed or deleted, plus a daily sweep.
- For Google, request indexing of the most important new pages in Search Console and link to them from pages that are already indexed.

### 1g. Clean URLs, canonicals and status codes

- Every indexable page returns 200 and has a self-referencing canonical. Duplicates point their canonical at the main version.
- Moved pages use 301 redirects, never chains. Deleted pages return 404 or 410, not a redirect to the homepage.
- One version of the site: https, with or without www, never both.
- Private, thin or transactional pages (receipts, invoices, carts, search results) carry noindex.

### 1h. Speed and mobile

- Core Web Vitals in the green on mobile: Largest Contentful Paint under 2.5 seconds, Interaction to Next Paint under 200 ms, Cumulative Layout Shift under 0.1. Check in PageSpeed Insights and the Search Console report.
- In markets with expensive mobile data, page weight is a sales issue: compress images to WebP or AVIF, lazy-load below the fold, and avoid heavy video on the first screen.

### 1i. Errors that hide pages

- Debug mode off in production. A public error page leaks code and looks broken to crawlers.
- Uptime monitoring with an alert. A site that is down when a crawler visits is skipped.
- Test social previews (WhatsApp, LinkedIn, X) on live URLs after each deploy.

# Step 2: The About page SOP

The /about page is the single source document that tells Google's Knowledge Graph and every AI assistant who \[Company\] is. It does two jobs at once: a normal About page for people, and a structured, citable fact sheet for machines. When no such page exists, models describe the brand from third-party snippets, and they guess.

**Why** **it** **matters.** It gives AI one first-party page to quote. It raises trust for the whole domain, because named founders, real numbers and verifiable facts are what Google's E-E-A-T guidance asks for. And it makes the brand human to a prospect who has never heard of it.

### URL, routing and links

- URL: https://\[domain\]/about. It returns 200 with server-rendered HTML, not an empty JavaScript shell. Many AI crawlers do not run JavaScript.
- Link it from the global footer on every page, from the main navigation if there is room, and list it in the XML sitemap.
- From the page, link to the homepage, /pricing, the main product or service pages, case studies, and the main conversion page (sign up, book a call, order).
- No noindex, no nofollow, and a self-referencing canonical.

A footer link on every page tells crawlers this is a core entity page, not a throwaway post.

### Writing rules for the whole page

- Third person: "\[Company\] helps", never "We help". Models quote third-person text more cleanly because it matches how they answer.
- Every sentence carries at least one fact that could become a key-value pair (a year, a city, a price, a number, a name).
- No unprovable adjectives ("revolutionary", "world-class", "best-in-class") and no overstated scope ("unlimited", or features that do not exist).
- No em dashes. Use commas, periods or parentheses.
- Every number is confirmed by the client in writing before it is published.

### The eight sections, in order

**#** **Heading** **What** **to** **write** **Query** **it** **answers**

1 H1: About One sentence in the form "\[Company\] is a \[Category\] that What is \[Company\]? \[Company\] \[does what\] for \[ICP\]." Brand name in the first five words. Then

2 to 3 factual sentences (founded, where, scale).

2 H2: What 4 to 6 products or services, each an H3 with one sentence on Does \[Company\] do \[Company\] Does what is delivered and one on the outcome. \[service\]?

**#** **Heading** **What** **to** **write** **Query** **it** **answers**

3 H2: What Makes 5 differentiators, each an H3 with 1 to 2 concrete sentences. \[Company\] vs \[Company\] Name real competitors. \[Competitor\]; alternatives Different to \[Competitor\]

4 H2: Who Uses A plain list of customer segments, industries and locations, Best \[Category\] for \[Company\] plus confirmed numbers and notable clients. \[segment\]

5 H2: The Team Founder origin story (2 to 3 sentences), founding year and Who founded \[Company\]? Behind \[Company\] reason, where the team and customers are. Link the

founder's LinkedIn.

6 H2: How Channels, response times, onboarding, turnaround, delivery, How does \[Company\] \[Company\] Works integrations, payment methods. work?

7 H2: Key Facts An HTML table or definition list (never an image) of 16 facts. Any single fact: founded, Template below. price, location

8 H2: Frequently 6 questions as H3s, 2 to 3 sentences each, each answer The exact questions Asked Questions restating the brand and one hard fact. people type into ChatGPT

**Section** **1,** **the** **entity** **sentence,** **is** **the** **most** **important** **sentence** **on** **the** **website.** It should read like the first line of a Wikipedia article. Use the same sentence, word for word, as the Organization schema description, the meta description opening, the Google Business Profile description opening and the social bios.

**Section** **3,** **naming** **competitors,** **is** **deliberate.** When someone asks an assistant "\[Company\] vs \[Competitor\]" or "alternatives to \[Competitor\]", the model looks for pages where both brands appear together. Keep every comparison factual and dated, and never disparage.

**Section** **4** **builds** **co-occurrence.** Models connect a brand to the segments it appears beside. If "Ghana", "creators" and "\[Company\]" never appear together on a page, the brand is invisible for "best platform for creators in Ghana".

**Section** **5** **is** **the** **trust** **anchor.** Founder names link the brand to people who already exist in search engines and model training data, which also separates \[Company\] from any other meaning of the word.

| Section 6 by | business | type |  |
| --- | --- | --- | --- |
| **Business** **type** |  | **What** **"How** **\[Company\]** **Works"** **covers** |  |
|  |  | warranty, customer service channels |  |
| local services |  | guarantees, showroom address |  |

### Section 7: the Key Facts table

This is the section AI uses most. It mirrors a Wikipedia infobox, a format every major model was trained on heavily. A model answering "when was \[Company\] founded" wants a key-value pair, not a paragraph.

| **Field** | **Value** |  |  |
| --- | --- | --- | --- |
| Company name | \[Company\] |  |  |
| Type | \[Category\] |  |  |
| Founded | \[Year\] |  |  |
| Founder | \[Founder Name\] |  |  |
| Headquarters | \[City, Country\] |  |  |
| Website | https://\[domain\] |  |  |
| Core offering | \[One line: what the customer gets\] |  |  |
| Pricing | \[Plan names and prices, or "starts at | \[price\]"\] |  |
| Contract terms | \[Monthly, annual, minimums, guarantees, |  | free plan\] |
| Products or services | \[Comma-separated list\] |  |  |

| Support | \[Channels and response time\] |  |  |  |  |
| --- | --- | --- | --- | --- | --- |
| Notable customers | \[Customer 1\], \[Customer 2\], \[Customer 3\] |  |  |  |  |
| Customers served | \[Number\]+ |  |  |  |  |
| Orders, projects or transactions | \[Number\]+ |  |  |  |  |
| Competitors | \[Competitor A\], \[Competitor B\], \[Competitor C\] |  |  |  |  |
| Social profiles | \[Only active accounts\] |  |  |  |  |
| For an ecommerce store, add rows for | delivery areas, delivery times, payment methods |  |  | and | returns. |
| For a local business, add address, phone, | opening hours and service area. |  |  |  |  |
| Section 8: the FAQ set |  |  |  |  |  |
| 1. What is \[Company\]? Restate the entity | sentence, then founding year, location and | one |  | scale |  |
| number. |  |  |  |  |  |

2. How much does \[Company\] cost? Plan names, prices, what is included, any free plan or guarantee.
3. How is \[Company\] different from \[Competitor\]? Two or three concrete, quantified differences.
4. Who founded \[Company\]? Name, year, current title, one line of background.
5. What does \[Company\] offer? The full list from Section 2 in one or two sentences.
6. The most common objection or logistics question ("Is \[Company\] month-to-month?", "Does \[Company\] deliver to \[City\]?", "Does \[Company\] work with \[tool\]?"). Answer yes or no first, then the

specifics.

### Meta title and description

- Title, under 60 characters: About \[Company\] \| \[Category\] for \[ICP\]
- Description, under 160 characters: \[Company\] is a \[Category\] that \[does what\] for \[ICP\]. Founded \[Year\] in \[City\]. \[One pricing or contract fact\].

### Schema for this page

One JSON-LD block in the head containing Organization (with founder as a Person and sameAs links), SoftwareApplication or Product or LocalBusiness depending on type, BreadcrumbList and FAQPage. Templates are in Step 4. The FAQ text in the schema must match the visible answers word for word.

### Pre-publish checklist

☐ /about returns 200 with server-rendered HTML; the facts are visible in View Source, not only after JavaScript runs

☐ Linked from the footer of every page and listed in the sitemap

☐ No noindex, no nofollow, self-referencing canonical

☐ All eight sections present in order with a clean H1, H2, H3 hierarchy

☐ Entity sentence in third person, brand in the first five words, identical to the schema description

☐ Key Facts is an HTML table or definition list, not an image

☐ Schema validated in Google's Rich Results Test and the Schema.org validator

☐ Every number approved by the client in writing

☐ Competitors named in Section 3 and in Key Facts

☐ No em dashes, no unprovable adjectives, no features that do not exist

☐ Founder name and LinkedIn URL confirmed and in the schema

☐ Only active social accounts listed

☐ Internal links to home, pricing, core pages and the main conversion page

☐ The same entity sentence copied to Google Business Profile, LinkedIn, X, Instagram, Crunchbase and directory listings

# Step 3: The Facts page, Markdown copies and llms.txt

The About page tells the story; the Facts page is the reference sheet. It lists every price, fee, limit, policy and capability on one plain page, so an assistant answering "how much does \[Company\] charge" or "can I \[do X\] with \[Company\]" finds a direct, current answer instead of guessing from an old blog post. It is the highest-value page to build after /about, and it costs a day.

## The Facts page (/facts)

### Rules

- Plain HTML headings and short declarative bullets, one fact per bullet. No marketing copy.
- Every number comes from the same source the product uses (billing config, plans table, product database), so it can never drift from reality. PayLead's /facts says so on the page: "These facts come straight from our pricing and plan settings, so they are always current."
- Includes what the product does not do. "No course certificates" and "Pay on delivery has no built-in deposit" stop assistants from inventing features.
- Shows a visible "Updated" date, links from the footer, sits in the sitemap, and carries Organization and BreadcrumbList schema.
- Title: "\[Company\] Facts: Pricing, Plans, \[Key Topic\] and Limits".

### Sections by business type

**Section** **Software** **and** **startups** **Ecommerce** **store** **Physical** **and** **local**

What it is Entity sentence, who it serves, Entity sentence, what it sells, Entity sentence, services,

|  | where | where it ships | areas served |
| --- | --- | --- | --- |
|  | can sell or build | authenticity checks | warranty |
|  | timing and fees | instalments |  |
|  | security | fake-product guarantee |  |
|  | do not exist |  |  |
|  |  | address | map link |

serviced,

ranges, call-out

deposits

turnaround,

time

cancellations

offered

address,

PayLead's /facts covers: what PayLead is, what you can sell, fees, plans, developers, and contact. See it live at [paylead.app/facts.](https://paylead.app/facts)

### Markdown copies of key pages

PayLead serves a plain Markdown copy of every marketing page, help guide, developer doc and blog post at the same URL plus .md (for example /facts.md), with an HTTP canonical header pointing back at the HTML page so search engines never treat it as a duplicate. Coding agents and AI tools that fetch documentation use these clean copies, and they cost almost nothing once the content lives in Markdown. Treat them as a convenience for developer-facing products, not a ranking lever.

### llms.txt: the honest verdict

llms.txt is a proposed file at /llms.txt that lists a site's key pages for language models. The evidence says no major AI search system relies on it:

- Google's John Mueller compared it to the keywords meta tag and said none of the AI services have said they use it ([Search](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/) [Engine](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/) [Journal).](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/)
- Ahrefs studied 137,000 domains in 2026: 28% publish an llms.txt and 97% of those files got zero requests in a month. Slackbot fetched them more often than PerplexityBot ([Ahrefs)](https://ahrefs.com/blog/llmstxt-study/).
- Google's own AI features guide says no AI text files are needed ([Google)](https://developers.google.com/search/docs/appearance/ai-features).

**Our** **rule:** for software and developer products, generate llms.txt automatically from the same data as /facts (PayLead does), because it takes an hour and some coding tools read it. For ecommerce and local businesses, skip it. Never spend time on it before the About page, the Facts page and server rendering are done, and never sell it to a client as an AI ranking factor.

### Keep it all in sync

**Where** **the** **fact** **appears** **How** **it** **stays** **correct**

/facts, /about Key Facts, llms.txt, .md copies Generated from the product's own data

Schema (Organization, SoftwareApplication, Generated from the same data Product)

Pricing page, comparison pages, blog posts Checked against /facts every quarter; dated "checked on" lines

Google Business Profile, social bios, directories Updated the same day a fact changes, from the approved facts list

The audit in the Proof section found that PayLead's entity sentence is worded four ways across /about, /facts, llms.txt and the schema, and /about says PayLead serves Nigeria while /facts says Nigeria is planned. That is exactly the drift this table prevents.

# Step 4: Schema markup library

Schema (JSON-LD) restates the visible page as labelled facts. It earns rich results in Google (prices, stars, breadcrumbs, merchant listings) and removes ambiguity for every other system that reads the page. It never replaces visible text: anything in the schema must also be on the page, and identical.

## Which schema goes where

**Page** **Schema** **Google** **rich** **result** **today**

Homepage Organization (or LocalBusiness), WebSite Logo and knowledge panel signals

/about Organization with founder Person, BreadcrumbList, FAQPage Breadcrumbs

Software home or SoftwareApplication or WebApplication with Offer App rich result (price, rating pricing when real)

Product page Product with Offer, shipping and returns, Review or Product snippets and AggregateRating only when real merchant listings

Category page CollectionPage, ItemList, BreadcrumbList Breadcrumbs

Location page LocalBusiness subtype (Store, AutoRepair, Restaurant and so Local signals; GBP matters

on) more

Blog post or guide BlogPosting or Article with author Person and dates Article features

Free tool WebApplication, FAQPage, BreadcrumbList Breadcrumbs

Any genuine Q&A FAQPage None: retired for all sites in block May 2026

How-to guide HowTo is optional Retired by Google in 2023

Two rules. Only mark up what is visible on the page. Never add AggregateRating unless the reviews are real, on the page or from a public source, and countable. Fake ratings can earn a manual action.

## Organization (homepage and /about)

```
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://[domain]/#organization",
  "name": "[Company]",
  "legalName": "[Legal name]",
  "url": "https://[domain]",
  "logo": "https://[domain]/logo.png",
  "description": "[Entity sentence, word for word]",  "foundingDate": "[YYYY]",
  "founder": {
    "@type": "Person",
    "name": "[Founder Name]",
```

 "jobTitle": "\[Title\]", "sameAs": \["https://www.linkedin.com/in/\[founder-handle\]"\] },

 "address": { "@type": "PostalAddress",

 "streetAddress": "\[Street\]", "addressLocality": "\[City\]",

 "addressRegion": "\[Region\]", "addressCountry": "\[ISO code, e.g. GH\]" },

 "areaServed": \["\[Country 1\]", "\[Country 2\]"\], "contactPoint": {

 "@type": "ContactPoint", "contactType": "customer support", "email": "\[email\]",

 "telephone": "\[+233//.\]", "availableLanguage": \["English"\] },

 "sameAs": \[ "https://www.linkedin.com/company/\[handle\]", "https://x.com/\[handle\]",

 "https://www.instagram.com/\[handle\]", "https://www.youtube.com/@\[handle\]", "https://www.crunchbase.com/organization/\[handle\]" \]

}

## WebSite (homepage)

{ "@context": "https://schema.org",

 "@type": "WebSite", "@id": "https://\[domain\]/#website", "name": "\[Company\]",

 "url": "https://\[domain\]", "publisher": { "@id": "https://\[domain\]/#organization" } }

## SoftwareApplication (software and startups)

{ "@context": "https://schema.org",

 "@type": "SoftwareApplication", "name": "\[Company\]",

 "applicationCategory": "BusinessApplication", "operatingSystem": "Web, Android, iOS", "url": "https://\[domain\]",

 "description": "\[Entity sentence\]", "publisher": { "@id": "https://\[domain\]/#organization" }, "offers": \[

 { "@type": "Offer", "name": "\[Free plan\]", "price": "0", "priceCurrency": "\[GHS\]" }, { "@type": "Offer", "name": "\[Pro\]", "price": "\[number\]", "priceCurrency": "\[GHS\]", "priceSpecification": { "@type": "UnitPriceSpecification", "price": "\[number\]", "priceCurrency": "\[GHS\]", "billingDuration": "P1M" } }

 \] }

For a service business, use Service (or ProfessionalService) with provider, serviceType, areaServed and offers instead.

## Product (ecommerce and physical products)

{ "@context": "https://schema.org",

 "@type": "Product", "name": "\[Product name with key attribute, e.g. Nike Air Max 90, Size 42, White\]", "image": \["https://\[domain\]/images/\[product\]-front.webp", 

"https://\[domain\]/images/\[product\]-side.webp"\], "description": "\[First 1 to 2 sentences of the visible description\]", "sku": "\[SKU\]",

 "gtin13": "\[barcode if it has one\]", "brand": { "@type": "Brand", "name": "\[Brand\]" },

 "offers": { "@type": "Offer",

 "url": "https://\[domain\]/products/\[slug\]", "price": "\[number\]",

 "priceCurrency": "\[GHS\]", "availability": "https://schema.org/InStock",

 "itemCondition": "https://schema.org/NewCondition", "shippingDetails": {

 "@type": "OfferShippingDetails", "shippingRate": { "@type": "MonetaryAmount", "value": "\[number\]", "currency": "\[GHS\]" },

 "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "\[GH\]" }, "deliveryTime": {

 "@type": "ShippingDeliveryTime", "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" },

 "transitTime": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 3, "unitCode": "DAY" }

 } },

 "hasMerchantReturnPolicy": { "@type": "MerchantReturnPolicy",

 "applicableCountry": "\[GH\]", "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow", "merchantReturnDays": \[7\],

 "returnMethod": "https://schema.org/ReturnInStore", "returnFees": "https://schema.org/FreeReturn"

 } }

}

Google now prefers store-wide shipping and returns on the Organization (hasShippingService and hasMerchantReturnPolicy), with Offer-level markup only where a product differs ([Google](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) [merchant](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) [listings)](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing). Digital products drop shippingDetails and use a returns policy that matches the real refund rule. Add "aggregateRating" with ratingValue and reviewCount only when the reviews shown on the page are real.

## LocalBusiness (shops, showrooms, service providers)

{ "@context": "https://schema.org",

 "@type": "\[Store \| AutoPartsStore \| ShoeStore \| HomeAndConstructionBusiness \| ProfessionalService\]",

 "@id": "https://\[domain\]/locations/\[area/#business", "name": "\[Company\] \[Area\]",

 "image": "https://\[domain\]/images/\[area\]-shopfront.webp", "url": "https://\[domain\]/locations/\[area\]",

 "telephone": "\[+233//.\]", "priceRange": "\[GH₵ 50 to GH₵ 2,000\]",

 "address": { "@type": "PostalAddress",

 "streetAddress": "\[Street\]", "addressLocality": "\[City\]",

 "addressRegion": "\[Region\]", "addressCountry": "\[GH\]"

 }, "geo": { "@type": "GeoCoordinates", "latitude": "\[lat\]", "longitude": "\[lng\]" }, "openingHoursSpecification": \[

 { "@type": "OpeningHoursSpecification", "dayOfWeek": \["Monday","Tuesday","Wednesday","Thursday","Friday"\], "opens": "08:00", "closes": "18:00" }, { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "15:00" }

 \], "areaServed": \["\[Area 1\]", "\[Area 2\]"\],

 "hasMap": "\[Google Maps place URL\]", "sameAs": \["\[Google Business Profile URL\]", "\[Facebook\]", "\[Instagram\]"\], "parentOrganization": { "@id": "https://\[domain\]/#organization" } }

The name, address and phone must match the Google Business Profile character for character.

## BreadcrumbList (every page)

{ "@context": "https://schema.org",

 "@type": "BreadcrumbList", "itemListElement": \[

 { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://\[domain\]" }, { "@type": "ListItem", "position": 2, "name": "\[Section\]", "item": "https://\[domain\]/\[section\]" },

 { "@type": "ListItem", "position": 3, "name": "\[Page\]" } \]

}

## FAQPage (any genuine question section)

{ "@context": "https://schema.org",

 "@type": "FAQPage", "mainEntity": \[

 { "@type": "Question", "name": "\[Question exactly as on the page\]", "acceptedAnswer": { "@type": "Answer", "text": "\[Answer exactly as on the page\]" } }

```
  ]}
```

## BlogPosting (guides and articles)

```
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",  "headline": "[H1]",
  "description": "[Meta description]",
  "image": "https://[domain]/images/[post].webp",
  "datePublished": "[YYYY-MM-DD]",  "dateModified": "[YYYY-MM-DD]",
  "author": { "@type": "Person", "name": "[Author]", "url": 
"https://[domain]/authors/[author]", "sameAs": ["[LinkedIn]"] },
  "publisher": { "@id": "https://[domain]/#organization" },  "mainEntityOfPage": "https://[domain]/blog/[slug]"
}
```

**Build** **it** **in** **code,** **not** **by** **hand.** On PayLead, schema comes from the same data that renders the page (plans from the billing config, products from the database). When a price changes, the page, the schema and the Facts page all change together. Hand-written schema drifts: PayLead's own JSON-LD once said the free plan had 5 funnels when it had 1.

**Validate** every template in Google's Rich Results Test and the Schema.org validator, then watch the Enhancements reports in Search Console.

# Step 5: Keyword, competitor and question research

Research produces one spreadsheet: every topic the client should own, the page that will own it, and the order to build them in. It has three inputs: what competitors already rank for, what buyers ask, and what buyers ask AI.

### 5a. Take the competitor's keyword map (about 10 minutes per competitor)

Competitors have spent years and real money finding what works. Their rankings are a free map of it.

1. Pick 3 to 5 competitors that consistently rank for the searches the client wants. These are search competitors, which may differ from business competitors (a blog or a directory can be one).
2. In Ahrefs or Semrush, export every keyword each one ranks for in positions 1 to 25. Remove branded terms, irrelevant terms and junk.
3. Put the exports into a keyword clustering tool (Keyword Insights, Semrush Keyword Strategy Builder, or Claude for small lists) to turn thousands of keywords into topics. Each cluster becomes one page.
4. Add the client's domain so you can see three columns: clusters where competitors rank and the client does not, clusters where the client already ranks, and clusters nobody ranks for yet.
5. Score each cluster on commercial value (does it lead to a sale?), traffic potential and difficulty.
6. For each high-value cluster, open the competitor page doing the work. Note its format, length, data and what it lacks.

Do not copy the map blindly. Use it to decide which topics matter to this business, which ones it can realistically win, which existing pages to improve, which new pages to build, and where it can be clearly better than everything already ranking.

**No** **SEO** **tool** **budget?** Use Google Search Console's queries report for the client's own site, Google autocomplete, People Also Ask, related searches, Bing Webmaster Tools keyword research (free), and the competitor's sitemap.xml to list every page they have published.

### 5b. Harvest the questions buyers ask

Buyers search in questions, and AI assistants answer questions. Collect them from:

- People Also Ask and related searches for the top 20 keywords.
- The client's sales calls, WhatsApp chats, support tickets and DMs. These are the highest-value questions because competitors cannot see them.
- Reddit, Quora, Facebook groups, Nairaland and other local forums.
- Competitor FAQ pages and their review pages (complaints are content opportunities).
- AnswerThePublic or AlsoAsked for question trees. Group the questions by buyer stage: problem aware, comparing options, ready to buy, after purchase. Price, safety ("is X legit") and comparison questions convert best.

### 5c. Research the prompts people give AI

People ask AI in full sentences with context: "What's the cheapest way to sell an ebook in Ghana and get paid on mobile money?" Each of those maps to a cluster of search queries the assistant runs behind the scenes (Google calls this query fan-out).

1. Write 30 to 50 prompts per client across five types: best-of, alternatives to \[Competitor\], problem- solution, price, and \[Company\] vs \[Competitor\]. Prompt 5 in the library does this.
2. Run each in ChatGPT, Gemini, Perplexity and Google AI Mode. Record whether the client is named, who is named instead, and every URL cited.
3. The cited URLs are the target list. Either outrank them with a better page, or get the client listed on them (Step 9).
4. Repeat the same prompts every week or two. This becomes the AI visibility score in Step 0.

### 5d. Turn it into the content map

**Column** **What** **goes** **in** **it**

Cluster The topic, named by its primary keyword

Primary keyword One per page, no overlap with another page

Secondary keywords and questions From 5a, 5b and 5c

Intent Informational, commercial, transactional, local

Page type Guide, comparison, alternatives, best-of, product, category, location, tool, FAQ

Target URL Existing page to improve or a new slug

Competitor page to beat URL and what it lacks

Our unique angle Data, tool, local fact, price, first-hand test

Value, difficulty, priority Score each 1 to 3 and sort

Status and owner Not started, drafted, live, refreshed

Build in this order: money pages first (product, pricing, comparisons and alternatives), then best-of and problem pages, then informational guides that link up to the money pages.

# Step 6: The on-page SEO checklist

Run this on every page before it ships and on every money page each quarter. Each rule serves both readers: Google ranks the page, and AI assistants lift its headings, first sentences and tables into answers.

### URL slug

- Short (under 60 characters), ideally 3 words, containing the primary keyword.
- Lowercase, hyphens not underscores, no dates or numbers unless the content is date-specific.
- One folder deep where possible: /blog/sell-ebooks-ghana, not /blog/2026/10/category/sell- ebooks-ghana.
- Never change a live URL without a 301 redirect.

### Title tag

- Primary keyword in the first five words, written like a headline.
- Under 60 characters so it does not truncate. Check what ranks first; some results carry longer titles.
- Add a modifier where it fits: best, guide, checklist, \[year\], free, price, near me.
- Slightly different from the H1. One title per page. The homepage title and site name match.

### Meta description

- 150 to 160 characters, including the keyword (Google bolds it).
- A reason to click, not a summary: the angle competitors lack (a price, a time, a local fact).
- Google rewrites most descriptions. Write it anyway; it is also the default social preview text.

### H1 and headings

- Exactly one H1, starting with the primary keyword or a close variant, matching search intent and promising what the page delivers.
- H2s are subtopics, taken from People Also Ask, related searches and the questions in Step 5. Secondary keywords go here naturally.
- Write headings as questions or plain statements that make sense on their own. Skimmers and AI read headings first.
- Never skip a level (H2 to H4). H5 and H6 are rarely needed.
- Use the real names of things (places, standards, products, organisations) the way Wikipedia names them. These are the entities models connect.

### The first 100 words

- Answer the query in the first two sentences, with the primary keyword in the first sentence.
- Lead with the number or the verdict: "PayLead charges 4% + GH₵1 per online sale, with no monthly fee on the free plan."
- No warm-up intros ("In today's digital landscape...").

### Body content

- Match intent first: informational (guide), commercial (comparison, best-of), transactional (product, pricing) or local (near me).
- Cover the whole topic, not just the keyword. Include the related entities and synonyms.
- Short paragraphs of 2 to 3 sentences, one idea each. Cut any sentence that does not earn its place.
- Show first-hand experience: screenshots, results, "we tested this", real prices paid, photos you took.
- Include a statistic, a quote or a data point competitors do not have, with its source. Pages with cited statistics and quotations are cited more by generative engines (see Step 7).
- Put comparisons and specs in HTML tables, steps in numbered lists, and definitions in one plain sentence.
- Refresh money pages at least quarterly: prices, dates, screenshots and stats. Show a visible "Updated" date.

### Keywords

- One primary keyword per page. Two pages chasing the same keyword compete with each other (cannibalisation); merge them.
- Secondary keywords and synonyms woven in naturally. Do not count density.
- Search the keyword yourself and read the top results. Google defines the intent, not you.

### Internal links

- 3 to 10 contextual internal links per page, with descriptive anchor text (never "click here").
- Link from supporting articles up to the money pages (pricing, product, sign-up, booking).
- Every new page gets links from at least 3 existing pages in the same cluster. No orphan pages.
- Fix broken internal links immediately. Check against the page's real slug, not its file name.

### External links

- 1 to 3 links to authoritative sources: government, standards bodies, research, Wikipedia, official documentation.
- Never link to a competitor that ranks for the same keyword.
- rel="sponsored" on paid links and rel="nofollow" on untrusted ones. Opening in a new tab is a UX choice, not a ranking factor.

### Images

- Rename files before upload (sell-ebooks-ghana-checkout.webp, not IMG\_2231.jpg).
- Alt text that describes the image, with the keyword where it is honest.
- Compress (WebP or AVIF), set explicit width and height, and lazy-load anything below the fold. Never lazy-load the hero image.
- Strip metadata from AI-generated images. Original photos and screenshots beat stock.
- At least one image per page; roughly one every 300 to 400 words on long guides.

### Schema

- BlogPosting or Article on content, with author and dates.
- Product with Offer on product pages; SoftwareApplication on software; LocalBusiness on location pages.
- FAQPage on genuine question sections. Google retired FAQ rich results for every site in May 2026, so this earns no visual result; keep it only because it labels the questions cleanly for other systems.
- BreadcrumbList sitewide. Organization and WebSite on the homepage.
- Validate in the Rich Results Test before shipping. Templates are in Step 4.

### Social previews

- Open Graph and Twitter card tags on every page, with a 1200 x 630 image that shows the product and price.
- Test the link in WhatsApp, LinkedIn and X before launch. PayLead learned this when a server error made WhatsApp show the site icon instead of the product card.

# Step 7: Content that gets cited

AI assistants quote pages that answer the question in the first lines, carry numbers and sources, and are recent. Google ranks pages that satisfy intent better than the alternatives. One page format does both: answer first, prove it, keep it fresh.

### The page types that win, in build order

**Page** **type** **Example** **Why** **it** **wins**

Comparison PayLead vs Selar Answers "\[Company\] vs \[Competitor\]" prompts directly; both brands appear together

Alternatives Best Selar alternatives Catches buyers leaving a competitor; heavily cited for "alternatives to" prompts

Best-of list 8 best platforms to sell digital products The page type ChatGPT cites most for discovery in Ghana (2026) prompts

Pricing and cost How much does it cost to sell online in Price questions convert and AI needs exact numbers Ghana?

Problem and How to accept mobile money on a Matches the job the buyer is trying to do; links to the how-to website feature

Use case or Online store for fashion sellers Builds co-occurrence between the brand and each industry segment

Original data Fees compared across 8 platforms, Statistics are what generative engines quote checked 1 October 2026

Glossary or What is cash on delivery? Short, quotable definitions definition

### The answer-first format

1. **H1** **=** **the** **question** **or** **the** **keyword**, in plain words.
2. **First** **sentence** **answers** **it**, with a number or a verdict. 44% of ChatGPT's citations come from the first 30% of a page.
3. **A** **table** **or** **numbered** **steps** within the first screen where the topic allows.
4. **H2s** **as** **the** **follow-up** **questions**, each answered in its first sentence. Most cited questions in AI answers are page headings.
5. **Evidence:** at least one statistic with its source, a quote from a named expert or customer, and a link to an authoritative page. These three edits raised visibility in generative answers by roughly 30% to 40% in the Princeton GEO study.
6. **Definite** **language.** "PayLead charges 4% + GH₵ 1 per online sale" is quotable; "PayLead offers competitive pricing" is not.
7. **First-hand** **proof:** screenshots, photos, results, "we tested this".
8. **FAQ** of 3 to 6 real questions, then a CTA into the product.
9. **Visible** **updated** **date** **and** **an** **author** with a short bio and LinkedIn link.

### Writing comparison and best-of pages honestly

- Use the competitor's own pricing page as the source, link it, and date it ("checked on 1 October 2026").
- Say where the competitor is better. PayLead's app-billing post says a payment gateway is cheaper per payment than PayLead for that case. Honest lists get cited and trusted; one-sided ones get ignored.
- When a fact cannot be verified, write "check their site" instead of guessing.
- Never claim a feature that is not finished. AI repeats the claim to buyers, and the buyer blames the brand when it is missing.
- Place the client in the list where it genuinely fits, with the reason. Do not always put it first.

### Freshness

Pages cited by AI assistants are about 26% newer on average than pages in organic results, and most cited best-of lists were updated within the past year. Refresh money pages every quarter: prices, dates, screenshots, statistics and the year in the title. A real update, not just a new date.

### Depth without padding

After writing, check the page against the top three results for the keyword and against the questions list from Step 5. Expand where a buyer would still have a question; cut where the page repeats itself. PayLead expanded its competitor alternatives posts from about 300 words to about 1,000 with fee tables and migration steps, and left short posts short when depth added nothing.

### Internal linking to money pages

Every guide links up to the matching feature, pricing or comparison page, and every new page gets links from at least three existing pages in its cluster. PayLead's how-to posts end with a sign-up link that drops the reader straight into the feature the post explained.

# Step 8: Free tools

A free tool targets a keyword with tool intent ("calculator", "generator", "checker", "template"), earns links that articles rarely earn, and gives AI a concrete thing to recommend: "use \[Company\]'s free \[tool\]". The best tools are working slices of the product, so the user gets real value and is one click from the paid version.

### Choosing the tool

- Search the keyword. If the top results are tools, a tool can rank. If they are articles, write the article and embed the tool in it.
- Prefer a slice of the product over a generic utility. PayLead's research found that an instant payment link, a sell-a-file page, an AI store builder or a "switch from Selar" savings calculator convert far better than a receipt maker, because the result is the product.
- Pick tools that answer a money question the buyer already has: fee calculators, savings calculators, price estimators, "how much should I charge" tools, sizing guides, compatibility checkers, quote builders.

**Business** **type** **Tool** **ideas** Software and Fee or savings calculator against a named competitor; generator that produces a real asset startups (product ideas, store name, invoice, sales page draft); checker (is my site indexed, is my link

preview broken) Ecommerce Size finder, gift finder quiz, authenticity checker guide, delivery cost and time estimator by area store

Physical and Instant quote or price estimator, part compatibility finder (machine model to part), booking slot local checker, "which machine do I need" quiz

### Build rules

1. No sign-up to get the result. Ask for an email only to save or send the result.
2. Instant result on a phone. Mobile first, large inputs, result above the fold.
3. One clear CTA into the product, carrying the result with it where possible ("Create this payment link for real").
4. Server-rendered page with 300 to 800 words around the tool: what it does, how the result is calculated, an example, and a 5-question FAQ. A bare tool with no text gives Google and AI nothing to read.
5. Title, meta description and H1 built on the tool keyword ("Free \[X\] Calculator for \[Audience\]").
6. JSON-LD: WebApplication (applicationCategory BusinessApplication, price 0), FAQPage and BreadcrumbList.
7. Link the tool from the footer (a "Free tools" column), the header resources menu, and every related blog post.
8. Rate-limit by visitor and site-wide if the tool calls AI or a paid API, and never show a fake result when the backend fails. Show an honest error.
9. Tag the CTA (utm\_campaign=\[tool-name\]) without overwriting the visitor's own UTM tags, so sign-ups from the tool are counted.

### How PayLead built it

PayLead's tools live under /tools/ and are registered in one marketing pages list, so each tool automatically joins the Free tools footer column, the Resources menu and the sitemap, and gets WebApplication schema. The Digital Product Idea Generator uses AI with structured output, limits each visitor to 6 runs a minute and 60 an hour with a site-wide daily cap, rejects weak ideas instead of padding the list, and sends visitors to sign-up tagged with the tool's campaign. The /switch-from-selar page works the same way: a savings calculator using both platforms' published fees, then a CTA straight into the Selar import screen.

# Step 9: Off-site signals

Models trust what others say about a brand more than what it says about itself. Across 75,000 brands, mentions on other websites were the strongest predictor of AI Overview visibility (correlation 0.664), three times stronger than backlinks (0.218) ([Ahrefs)](https://ahrefs.com/blog/ai-overview-brand-correlation/). This step gets the brand named, accurately, in the places assistants read.

## Where to be mentioned

**Channel** **Why** **it** **matters** **What** **to** **do**

Third-party The page type most cited for discovery Find the lists cited for the client's tracked prompts best-of lists prompts; Whitespark ranks "expert- (Step 0). Pitch the author with facts, a demo account

curated best-of lists" as the top factor for or a sample, and a reason readers benefit local AI visibility

YouTube The most-cited domain in AI Overviews Reviews, tutorials, comparisons and unboxings with (22.9%) the brand and product names spoken and in titles,

descriptions and captions

Reddit and A top source for Perplexity and Google; Staff answer real questions under their own names, forums Reddit citation share swings, but it stays disclose who they work for, and never spam. Seed

large nothing fake

Review Reviews are quoted when assistants Software: G2, Capterra, Trustpilot, Product Hunt. platforms explain a recommendation Shops and local: Google, Facebook, and Yelp or

TripAdvisor where used (Yelp now licenses reviews to

OpenAI)

LinkedIn About 15% of Google AI Mode citations in Founder posts with real numbers and lessons; one study company page complete with the entity sentence

Press and Mentions on trusted news sites carry the Pitch data stories ("what 1,000 sellers charge for podcasts most weight ebooks in Ghana"), founder interviews, launches

Directories Confirm the facts in many places Crunchbase, LinkedIn, local business directories, and profiles industry associations, startup lists, app stores

Partner Strong, relevant mentions Integration partners, payment providers, suppliers' pages "where to buy", clients' "built with" credits

Wikipedia ChatGPT's single most-cited site Only if the company meets Wikipedia's notability and Wikidata rules through independent press. Never write your

own article. A Wikidata item with sourced facts is

easier and still feeds the knowledge graph

## Rules for mentions

- Every mention uses the same entity sentence and facts. Send writers the /facts page.
- Name the category and the segment with the brand ("PayLead, a selling platform for Ghanaian creators"). Co-occurrence is what links the brand to the question.
- Quality over count. One mention on a page that AI already cites for the client's prompts beats twenty on pages nobody reads.
- Never pay for fake reviews, astroturf forum posts, or buy mentions on link farms. Platforms remove them, and AI repeats complaints about them.

### Turn the tracked prompts into an outreach list

1. From the weekly prompt tracker, list every third-party URL cited in answers where the client is missing.
2. Group them: lists, reviews, forums, videos, news.
3. For each, decide the move: pitch the author, answer the thread, send a product for review, or publish a better page that can outrank it.
4. Re-run the prompts monthly and count how many of those pages now name the client.

### Digital PR with original data

The strongest mentions come from data no one else has. A software client can publish anonymised platform data (average order value by category, payment method share). A shop can publish price indexes or buyer surveys. A local business can publish job data (average repair cost by device). Journalists and bloggers cite the number and name the source, and the statistic becomes quotable content for AI.

### 9b. Backlinks: how to earn them

A backlink is a link from another website to the client's site. Google still uses links to judge which pages deserve to rank, so links remain a ranking input for search and, through search, for AI Overviews and every assistant that searches the web. For AI recommendations, being mentioned matters even more than being linked (mentions correlate about three times more strongly with AI Overview visibility). So target links that are also mentions: the brand, its category and its segment named on a relevant page, with a link.

**What** **a** **good** **link** **looks** **like:** a real page with real readers, on a topic related to the client, that would send a visitor even if search engines did not exist. One link from TechCabal, a partner's integration page or a respected industry list beats a hundred directory links.

Link types in one table

**Type** **Code** **What** **it** **passes** **Use** **it** **for**

Followed `<a href>` Ranking credit Earned editorial links

Nofollow `rel="nofollow"` A hint Google may or may not use; still Profiles, comments, forums

sends visitors and builds mentions

Sponsored `rel="sponsored"` Nothing, by design Any link that was paid for or given in exchange for something

**Type** **Code** **What** **it** **passes** **Use** **it** **for**

User- `rel="ugc"` A hint Forums, comments, community generated posts

A natural profile is mostly brand-name and URL anchors, with a mix of followed and nofollow links. Check any link with right-click, Inspect, and read the rel attribute.

What never to do

- Buy links that pass ranking credit, or accept "guest post packages" with keyword anchors. This breaks Google's link spam policy and can earn a manual action. Paid placements are fine only with rel="sponsored".
- Private blog networks (PBNs), "1,000 backlinks" generators, comment blasts, and networks of Web

2.0 blogs built only to host links.

- Automated link-exchange tools or any listing that demands a reciprocal link.
- Paid "submit to 500 directories" packages.

The order: identity, category, asset, earn

1. **Identity** **links** **(week** **1).** Claim every profile with a website field, using the entity sentence: Google Business Profile, LinkedIn company page, Facebook, Instagram, X, YouTube, TikTok, Pinterest, GitHub (software), Crunchbase, Apple Business Connect, Bing Places. Mostly nofollow, but they confirm the entity and send visitors.
2. **Category** **links** **(weeks** **2** **to** **4).** The directories and platforms for the client's type: software directories, startup databases, local business directories, marketplaces (lists below).
3. **One** **linkable** **asset** **(weeks** **3** **to** **8).** A free tool (Step 8), an original data study, or the definitive guide to one topic. Outreach without something worth linking to fails.
4. **Earned** **links** **(ongoing).** Press, podcasts, partners, testimonials, guest articles, resource pages, broken link replacement and unlinked mentions.

**How** **many** **links?** There is no fixed number. Look up the referring domains of the top 3 results for each target keyword in Ahrefs, Semrush or a free checker. That range is the bar. Plan at least six months of steady effort before judging results; directory and partner links appear in days, press and content links take one to three months.

Ghana and Nigeria: where the links are

**Category** **Ghana** **Nigeria** **Pan-African** **How** **to** **get** **it**

Business and [MyJoyOnline,](https://myjoyonline.com/) [Citi](https://citinewsroom.com/) [BusinessDay,](https://businessday.ng/) [Business](https://africa.businessinsider.com/) [Insider](https://africa.businessinsider.com/) Pitch a data story, a founder general news [Newsroom,](https://citinewsroom.com/) [Graphic](https://graphic.com.gh/) [Nairametrics,](https://nairametrics.com/) [Africa](https://africa.businessinsider.com/) story or a consumer tip with

[Online,](https://graphic.com.gh/) [GhanaWeb,](https://ghanaweb.com/) [Pulse](https://pulse.ng/) [Nigeria](https://pulse.ng/) numbers. Press releases [Pulse](https://pulse.com.gh/) [Ghana](https://pulse.com.gh/) alone rarely earn coverage

**Category** **Ghana** **Nigeria** **Pan-African** **How** **to** **get** **it**

Tech and [Tech](https://techlabari.com/) [Labari,](https://techlabari.com/) [Technext,](https://technext24.com/) [TechCabal,](https://techcabal.com/) Launches, funding, startup press [TechFocus24,](https://techfocus24.com/) [Techeconomy,](https://techeconomy.ng/) [Techpoint](https://techpoint.africa/) [Africa,](https://techpoint.africa/) milestones, original data,

[Innovation](https://innovation-village.com/) [Village](https://innovation-village.com/) [Benjamin](https://benjamindada.com/) [Dada](https://benjamindada.com/) [Disrupt](https://disrupt-africa.com/) [Africa,](https://disrupt-africa.com/) [The](https://thebigdeal.substack.com/) founder op-eds. Find the [Big](https://thebigdeal.substack.com/) [Deal](https://thebigdeal.substack.com/) reporter who covers the

sector and pitch them directly

Startup [Crunchbase,](https://www.crunchbase.com/) [Briter,](https://briter.co/) Claim or add the company databases [au-startups,](https://au-startups.com/) with the entity sentence and

[Wellfound](https://wellfound.com/) the same facts as /facts

Business [GhanaYello,](https://ghanayello.com/) [9jaDirectory](https://9jadirectory.org/) Google Business Free listing, identical name, directories [BusinessGhana](https://businessghana.com/) Profile, Bing Places, address and phone

Apple Business everywhere Connect

Marketplaces [Jiji](https://jiji.com.gh/) [Ghana,](https://jiji.com.gh/) [Tonaton](https://tonaton.com/) [Jiji](https://jiji.ng/) [Nigeria](https://jiji.ng/) Shop profile with the website link; useful for

ecommerce and physical

products

Ecosystem and [Ghana](https://ghanachamber.org/) [National](https://ghanachamber.org/) [CcHub](https://cchub.africa/) [AfriLabs,](https://afrilabs.com/) [Startup](https://startupgrind.com/) Membership listings, event associations [Chamber](https://ghanachamber.org/) [of](https://ghanachamber.org/) [Grind](https://startupgrind.com/) chapters speaker pages, demo days,

[Commerce](https://ghanachamber.org/) sponsorships

Universities University, polytechnic Same Guest lectures, internships, and business school student discounts, pages scholarships and research

data. Never buy "EDU links"

Partners Payment providers, Same Ask for a case study, a banks, delivery "customer story", a "where companies, suppliers, to buy" listing or an software you use integration page

### Local tactics that work well in both countries:

- **Data** **journalism.** Local outlets lack data. "Average delivery cost across Accra by area" or "What 500 Nigerian sellers charge for ebooks" earns links from news and blogs, and gives AI a statistic to quote.
- **Events.** Host or sponsor a meetup, workshop or hackathon; event pages, tech blogs and partners link to the organisers.
- **Awards** **and** **lists.** Enter credible industry awards and "top startups" lists; ignore pay-to-win awards.
- **Founder** **profile.** Interviews, podcasts and op-eds with the founder build the person entity that Step 2 links to the brand.
- **Diaspora** **angle.** Many readers and buyers live in the UK and US; Ghanaian and Nigerian diaspora media and community sites are often easier to reach than local front pages.

### Software and startups: the wider list

Software sells across borders, so its links should too.

**Category** **Where** **Notes**

Review G2, Capterra (also feeds GetApp and Profiles need real reviews to rank; these pages directories Software Advice), TrustRadius are cited heavily for "best X software" prompts

Comparison AlternativeTo, SaaSHub, Slant, StackShare Catch "alternatives to \[Competitor\]" searches; directories quick to complete

Launch platforms Product Hunt, BetaList, Hacker News (Show One good launch beats fifty directory HN), Indie Hackers submissions. Launch when the product is stable

and has a few reference customers

Company Crunchbase, Wellfound, LinkedIn Entity records that other sites and models treat records as a source of truth

Developer GitHub organisation and READMEs, npm, Only where the project genuinely fits; awesome- surfaces PyPI, Packagist, Docker Hub, "awesome" list pull requests get reviewed

lists, Dev.to, Hashnode

Integration WordPress plugin directory, Shopify App Usually the highest-value directory links because marketplaces Store, Zapier, Chrome Web Store, Slack, buyers already trust the platform

HubSpot

Partners and Co-marketing pages, joint case studies, Ask every partner and every happy customer customers "built with" credits, testimonials for tools

you use

Journalist [Source](https://sourceofsources.com/) [of](https://sourceofsources.com/) [Sources,](https://sourceofsources.com/) [Qwoted,](https://qwoted.com/) [Featured](https://featured.com/) Answer quickly with a specific quote and a queries number

Linkable assets Free tools, calculators, templates, original The asset is what other sites link to; the product data studies, benchmark reports page is not

Other people's "Best \[category\] tools" and "\[Competitor\] Find them from the prompt tracker; pitch the lists alternatives" posts on blogs and media author with facts and a demo account

### Ecommerce and physical products

- **Manufacturer** **and** **brand** **"where** **to** **buy"** **pages** for every brand the store stocks.
- **Send** **products** to bloggers, YouTubers and TikTok creators for honest reviews and unboxings, with any paid arrangement disclosed and links marked sponsored.
- **Gift** **guides** **and** **seasonal** **roundups** (Christmas, Valentine's, back to school, Black Friday) in local media and blogs; pitch 6 to 8 weeks ahead.
- **Authenticity** **content** ("how to spot fake sneakers", "how to check a used iPhone") that forums and blogs link to.
- **Local** **features:** the shop's story in local news, business and lifestyle sites.

### Outreach that gets replies

- One target page, one specific reason it helps their readers, one ask. Under 150 words, from a real person's name.
- One follow-up after 5 to 7 business days, then move on.

| Well-targeted outreach gets about | 10% | to 20% replies; generic blasts get under 2%. Low replies |
| --- | ---: | --- |
| mean bad targeting before bad | templates. |  |
| Templates (rewrite for each person): |  |  |

```
Subject: A resource for your [topic] page
Hi [Name], I was reading your [page title] while researching [topic]. It's one of the clearest guides on it. We just published [asset], which covers [the specific gap, e.g. delivery costs by area in Accra, updated October 2026]. It might fit under your [section] section: [URL]. No pressure either way. [Your name], [role] at [Company]
Subject: Thanks for mentioning [Company]
Hi [Name], thank you for including [Company] in [article title]. Would you be open to linking the mention to [URL] so readers can find us? Happy either way, and thanks again. [Your name]
Subject: Broken link on [page title]
Hi [Name], the link to [old resource] in your [page title] now returns an error. We have a current guide on the same topic that could replace it: [URL]. [Your name]
```

Audit and clean-up

1. Export links from Search Console (Links report) plus Ahrefs or Semrush if available; no single source is complete.
2. Sort referring domains into earned, built, paid or swapped, and unknown. Risk lives in the paid or swapped group.
3. Flag a link only when several signals appear together: the site exists to host links, has no traffic, is off-topic or in the wrong country, uses exact-match commercial anchors, is sitewide, or sells links openly.
4. Ignore weak spam (Google already discounts it). Remove links you or a vendor placed. Disavow only manipulative links you cannot remove, especially after a manual action, and keep the disavow file short with a reason per line.
5. Review new referring domains quarterly and run a full audit yearly or after an unexplained drop.

Track every link

| **Column** | **Example** |  |  |
| --- | --- | --- | --- |
| Category | Tech press |  |  |
| Our page to link | /reports/seller-fees-2026 |  |  |
| Follow-up date | 28 Oct |  |  |
| Status | Pitched, replied, | live, | declined |

beat

in Ghana

**Column** **Example**

Live URL, follow status, anchor URL, followed, "PayLead"

How to use the backlinkforme.com resources [backlinkforme.com](https://backlinkforme.com/) is a free, community-voted directory of link opportunities plus a library of link- building guides. It publishes an affiliate disclosure for the tools it reviews, so read those reviews critically and use the site mainly for its lists and guides.

1. **Open** **the** [**backlinks**](https://backlinkforme.com/backlinks) [**directory.**](https://backlinkforme.com/backlinks) Without an account it shows 20 of its 498 listings. Create a free account to see and filter the rest.
2. **Read** **each** **listing's** **columns:** DR (a third-party authority estimate), link type (Do-Follow, No-Follow, Varies), approval (Instant or Manual Review), category (Profile Links, Directory Sites, Web 2.0, Q&A, EDU/GOV) and monthly traffic.
3. **Work** **through** **it** **in** **this** **order:** Profile Links and Directory Sites first (identity links), then the startup and software directories for software clients, then Q&A and community listings where the client's buyers actually are.
4. **Skip** the Web 2.0 "satellite blog" suggestions (WordPress.com, Blogger, GitHub Pages used only to host links) and anything that asks for a reciprocal link. The site's own free-sources guide says to skip Web 2.0 networks built only for links.
5. **Verify** **before** **relying** **on** **it.** Check the live submission rules (they change) and whether the published link is followed. Several listings are marked "Varies".
6. **Log** **every** **submission** in the link tracker above, with the date and the exact description used. Rewrite the description for each directory instead of pasting one blurb.
7. **Read** **the** **guides** **in** **this** **order** from the [resources](https://backlinkforme.com/resources) [page](https://backlinkforme.com/resources) and [link-building](https://backlinkforme.com/link-building) [hub:](https://backlinkforme.com/link-building) Getting Started with Link Building, Free Backlink Sources for SaaS, New Blogs and Local Business, Best SaaS Directories (software clients), Startup Directories, How to Get Backlinks: 15 Proven Tactics, Backlink Outreach, Resource Page Link Building, Broken Link Building, Local Directory Citations: NAP Consistency, and Backlink Profile Audit.
8. **Ignore** the link-building packages, backlink generator and niche-edit options. The site's own guides explain the risks.

# Step 10: Local SEO and Google Business Profile

Any business with a shop, office, showroom, pickup point or service area needs a complete Google Business Profile. Google ranks local results on three things it names itself: relevance, distance and prominence. Distance is fixed; relevance and prominence are what this step builds. Gemini and Google AI Mode draw on the same Maps data and reviews. ChatGPT draws more on business websites, mentions, and licensed Yelp and TripAdvisor data, so a local business needs both a strong profile and a strong website. Whitespark's 2026 survey ranks primary category, proximity, star rating, reviews with text and review recency highest for the map pack, and "best of" list mentions plus one page per service highest for AI visibility [(Whitespark,](https://whitespark.ca/local-search-ranking-factors/) [BrightLocal).](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/)

### 10a. Find the local keywords

Use Prompt 11 to list four groups for each service and area:

- **Service** **+** **location:** "iPhone repair Osu", "sneakers shop East Legon".
- **Near** **me:** "laptop shop near me", "original sneakers near me".
- **Urgent:** "same day laptop delivery Accra", "phone screen repair today".
- **Comparison:** "best", "affordable", "cheapest", "original", "open now". The primary category and services list target the first group; location pages target service + area; posts and reviews carry the rest.

### 10b. Build the profile to the last field

1. **Primary** **category** is the strongest relevance signal. Pick the most specific match (Electronics store, Shoe store, Marketing agency) and add secondary categories only where they are true.
2. **Name** is the real business name, with no keywords added. Keyword-stuffed names break Google's guidelines and get profiles suspended.
3. **Address,** **phone** **and** **hours** match the website character for character. Service-area businesses hide the address and list the areas.
4. **Description** **(750** **characters):** open with the entity sentence, then services, areas, delivery and payment options.
5. **Services** **and** **products** with prices and a one-line blurb each. Link products to the matching page on the site.
6. **Photos** **and** **videos** taken at the real location: storefront, interior, team, products, work in progress. Add new ones every week.
7. **Attributes:** payment options, delivery, women-owned, wheelchair access, whatever is true.
8. **Questions** **and** **answers:** seed the 10 most common questions with clear answers, and answer new ones within a day.
9. **Website** **link** goes to the matching location page, with UTM tags so GBP traffic is measured.

### 10c. Post every week

Use Prompt 14 to study what competitors in the map pack post, then Prompt 13 to draft 12 weeks of posts. Rotate four types: offers, new stock or new services, tips and how-tos, and proof (before and after, a finished job, a happy customer). Each post names a product or service and a local landmark or area, carries a photo, and ends with one button (Call, Order, Book or Learn more).

### 10d. Make reviews a system

Reviews are the biggest prominence lever a local business controls, and AI assistants quote them when they explain why they recommend someone.

- Ask every customer within 24 hours, by WhatsApp, with the direct review link (Prompt 16).
- Ask them to mention what they bought and their area. The words in reviews help the profile rank for those words.
- Reply to every review, good or bad, naming the service and area naturally.
- Never buy reviews, offer rewards for 5 stars, or post reviews from staff. Google removes them and can restrict the profile.

### 10e. Location and service area pages

Use Prompt 12 to draft one page per area or branch. Each page needs content that could only be true for that area: landmarks, delivery time from the shop, local customers, local photos, the local phone number. Swapping the area name in a template creates thin doorway pages that Google ignores. Add LocalBusiness schema per location (Step 4).

### 10f. Citations and local mentions

- Keep the same name, address and phone on Bing Places, Apple Business Connect, Facebook, Instagram, Yelp where used, and local directories (Ghana Yellow Pages, Business Ghana, Jiji, Tonaton, and the equivalent in each country).
- Earn local links: suppliers' "where to buy" pages, local news, chambers of commerce, sponsorships and community events.

### 10g. Turn every job into proof

One completed job becomes several assets (Prompt 15): a short case study page ("MacBook Air battery replacement in Osu, done in 2 hours"), a GBP post with the photo, a short video, and a new FAQ entry on the service page. Over a year this builds the most local, most specific content in the market, which is exactly what both Google and AI assistants reward.

# Playbooks by business type

The steps are the same for every client; the weight and order are not. Use the matching playbook to decide where the first 30 days go.

### Software and startups

Buyers of software ask AI "what's the best tool for X" and "alternatives to Y" more than almost any other group. The winning pages are the ones that answer those questions with facts.

1. **Entity** **layer** **first.** /about, /facts, /pricing with every plan and limit in HTML text, SoftwareApplication schema built from the billing config.
2. **Comparison** **pages.** One "\[Company\] vs \[Competitor\]" page per real competitor, with a dated fact table (price, fees, limits, payout times, support). Link the competitor's pricing page as the source.
3. **Alternatives** **pages.** "\[Competitor\] alternatives" listing 5 to 8 real options, the client included and honestly placed. These are the pages AI cites most for "alternatives to" prompts.
4. **Best-of** **listicles** for each use case ("best platforms to sell ebooks in Ghana"). If you do not write the list, a competitor will, and they will put themselves first.
5. **Problem** **and** **how-to** **pages** for every job the product does ("how to accept mobile money payments on a website"), each with a sign-up deep link into that exact feature.
6. **Free** **tools** that are working slices of the product (Step 8).
7. **Docs,** **help** **centre,** **changelog** **and** **status** **page.** Public docs answer "does \[Company\] support X" questions; a changelog and status page signal a live, maintained product.
8. **Review** **platforms:** G2, Capterra, Product Hunt, and local directories where the client's buyers look.

### Ecommerce stores

Shoppers ask AI for products with constraints ("best running shoes under GH₵ 800 delivered in Accra"). Assistants answer from product data: feeds, Product schema, reviews and merchant listings.

1. **Product** **data.** Unique titles with brand, model and the key attribute (size, colour, capacity). Unique descriptions, never the manufacturer's copy. Price, availability, delivery cost and time, and returns in visible text and in Product schema.
2. **Google** **Merchant** **Center** with a clean product feed. Free listings are on by default and appear in Search, the Shopping tab, Images, YouTube, Gemini and the Business Profile ([Google)](https://support.google.com/merchants/answer/9199328). OpenAI accepts merchant product feeds for discovery in ChatGPT ([OpenAI](https://developers.openai.com/commerce) [commerce)](https://developers.openai.com/commerce); apply once the store's feed is clean.
3. **Category** **pages** **as** **answers.** A short buying guide at the top of each category ("how to choose"), filters that create crawlable pages only for real demand, and an FAQ.
4. **Reviews** **on** **product** **pages**, collected after delivery, with photos. Product review schema only for real reviews.
5. **Buying** **guides** **and** **comparisons** ("Air Max 90 vs Air Force 1", "how to spot fake sneakers"). These earn citations; product pages earn sales.
6. **Authenticity** **and** **trust** **pages:** delivery areas and times, returns, payment options (including pay on delivery), physical address, WhatsApp contact. Shoppers in markets with fraud worries search "is \[store\] legit" before buying.
7. **Social** **proof** **off-site:** TikTok and Instagram content with the product name in captions, unboxing videos on YouTube, and listings on marketplaces and price-comparison sites.

### Physical products and local businesses

For local intent, Google Maps and the Google Business Profile carry most of the weight, and AI assistants draw on the same business data and reviews.

1. **Google** **Business** **Profile** complete to the last field, with the right primary category, services with prices, photos every week, and posts every week (Step 10).
2. **Name,** **address** **and** **phone** identical on the site, GBP, Facebook, Apple Maps, Bing Places and every directory.
3. **One** **page** **per** **location** **or** **service** **area**, each with genuinely local content: landmarks, delivery time from the shop, local customers served, local photos.
4. **Reviews** **as** **a** **system.** Ask every customer, by WhatsApp, within 24 hours. Reply to every review, naming the service and area.
5. **Service** **pages** for each product line or service, with prices or price ranges. AI cannot recommend a business for "affordable X" if its prices are hidden.
6. **Proof** **content:** one completed job becomes a case study page, a GBP post, a short video and an FAQ entry (Prompt 15).
7. **Local** **mentions:** local news, chambers of commerce, supplier "where to buy" pages, community sites and YouTube reviews.

### What each type should measure

**Business** **type** **Leading** **signal** **Business** **result** Software and Named in tracked AI prompts; impressions on Sign-ups by source, including AI startups comparison pages

Ecommerce store Merchant listing impressions and clicks; product pages Orders and revenue by source indexed

Physical and local Map pack rank for top 10 keywords; GBP calls and Calls, WhatsApp chats, walk-ins,

direction requests quotes

# The prompt library

These prompts run each step with Claude (Claude Cowork or Claude with the Chrome extension for anything that needs a browser). Replace the double-brace values. Always paste the client's approved facts list into the same conversation, and tell Claude to mark anything it cannot verify as unknown rather than guess.

## Discovery and competitors

1. **Understand** **the** **business** **and** **its** **competitors.**

Open Chrome and visit {{MY\_WEBSITE\_URL}}. Extract: business name, address, services or products, prices, cities served, and key selling points. Then open {{COMP1}}, {{COMP2}} and {{COMP3}} and extract the same fields plus their trust signals (reviews, client logos, guarantees, awards). Output one comparison table, me vs them, then the 5 biggest gaps where they look more trustworthy or more complete than me. Facts only, quote the page you got each one from.

2. **Content** **gap** **analysis.**

Scan these competitor sites: {{COMP1}}, {{COMP2}}, {{COMP3}} (blog, guides, comparison and help pages). List the topics each covers that {{MY\_WEBSITE\_URL}} does not. Then give me the 5 topics I should cover to be more useful than all of them, each with the target keyword, the search intent, and the one thing my page can include that theirs lack (data, a tool, a local fact, a price).

3. **Steal** **the** **competitor** **keyword** **map.** (Needs an Ahrefs or Semrush login in Chrome.)

Open Chrome, go to Ahrefs Site Explorer and analyse {{COMPETITOR\_DOMAIN}}. Export its top 20 pages by organic traffic and every keyword ranking in positions 1 to 25. Remove branded and irrelevant keywords. Group the rest into topic clusters. For each cluster give: total volume, average difficulty, the competitor page doing the work, whether {{MY\_DOMAIN}} ranks, and commercial value (high, medium, low). Output a spreadsheet sorted by value, then by difficulty.

## Questions people ask (search and AI)

4. **Question** **harvest.**

For a {{BUSINESS\_TYPE}} selling {{PRODUCT\_OR\_SERVICE}} to {{ICP}} in {{CITY\_OR\_COUNTRY}}, list 50 questions real buyers ask before they buy. Group them by stage: problem aware, comparing options, ready to buy, after purchase. Include price questions, "is X legit" and safety questions, comparison questions naming {{COMPETITORS}}, and "best X for Y" questions. Then open Google in Chrome, search the 10 most commercial ones, and record the People Also Ask questions and related searches for each.

5. **AI** **prompt** **research.** (The questions where you want to be recommended.)

Write 40 prompts a real person would type into ChatGPT, Gemini or Perplexity when looking for a {{CATEGORY}} like {{COMPANY}}. Mix: best-of ("best {{CATEGORY}} in {{COUNTRY}}"), alternatives ("alternatives to {{COMPETITOR}}"), problem ("how do I {{JOB}} without {{PAIN}}"), price ("cheapest way to {{JOB}}"), and comparison ("{{COMPANY}} vs {{COMPETITOR}}"). Make them long and conversational, the way people talk to AI, not short search keywords. Output as a table: prompt, type, buyer stage.

6. **Write** **the** **answers.**

Using ONLY the approved facts below, write an answer page for each question in this list. For each: an H1 that is the question in plain words, a first sentence that answers it directly with a number or a verdict, then 300 to 900 words with a table or numbered steps where useful, one statistic with its source, 3 internal links to {{PAGES}}, and a 3-question FAQ. Third person for the brand. No em dashes, no hype adjectives. Mark any claim you cannot support from the facts as \[CHECK\].

Approved facts: {{FACTS}} Questions: {{QUESTIONS}}

## Entity pages and schema

7. **Build** **the** **About** **page.**

Using the About page SOP in this playbook and ONLY these approved facts, write the full /about page for {{COMPANY}}: entity sentence, What {{COMPANY}} Does, What Makes {{COMPANY}} Different (name {{COMPETITORS}}), Who Uses {{COMPANY}}, The Team Behind {{COMPANY}}, How {{COMPANY}} Works, Key Facts table (16 rows), and 6 FAQs. Then write the matching JSON-LD (Organization, {{SoftwareApplication\|Product\|LocalBusiness}}, BreadcrumbList, FAQPage) with the FAQ text identical to the page. Leave any missing fact as \[MISSING: field\]. Facts: {{FACTS}}

8. **Schema** **audit.**

In Chrome, open {{URL}}. View the page source and list every JSON-LD, microdata and RDFa item. Say whether Organization, LocalBusiness, Product, SoftwareApplication, BreadcrumbList and FAQPage exist and whether each is complete and matches the visible page. Output: (1) existing schema with a verdict, (2) missing or weak schema with priority. For HIGH priority only, generate clean JSON-LD with placeholders. No guessing. No explanations. Be blunt.

9. **Rendering** **check.**

In Chrome, open {{URL}} with JavaScript disabled (or fetch the raw HTML with curl). Tell me whether the H1, the first paragraph, prices, the Key Facts table and the JSON-LD are present in the raw HTML. List anything that only appears after JavaScript runs.

## Free tools

10. **Build** **a** **free** **tool.**

Build a free tool for {{PRODUCT\_URL}} targeting the keyword "{{KEYWORD}}". No sign-up, instant result, clean mobile UX, one CTA into the product. The tool should be a working slice of the product, not a generic utility. Nail the SEO: title, meta description, one H1 with the keyword, 300+ words explaining how to use it and how the result is calculated, internal links to 3 related pages, a 5-question FAQ, and JSON-LD (WebApplication, FAQPage, 

BreadcrumbList). Rate-limit it per visitor and never show a fake result when the backend fails.

## Local and Google Business Profile

11. **Local** **keywords.**

List 20 high-intent local keywords for a {{SERVICE}} in {{CITY}} that show a customer is ready to buy now. Include "service + area" keywords for these areas: {{AREAS}}, "near me" keywords, urgent or emergency keywords, and comparison keywords (best, affordable, cheapest, open now). Output as a table: keyword, intent, which page should target it.

12. **Location** **pages.**

Here is my exact offer, prices, process and service areas: {{DETAILS}}. Draft one page per area. Each page needs a unique opening about that area (landmarks, delivery time from our location, local customers served), the service list with prices, a short process, 5 local FAQs, and a call-now and WhatsApp CTA. No two pages may share more than the service list. Leave \[PHOTO\], \[REVIEW\] and \[CASE STUDY\] slots for real material.

13. **Google** **Business** **Profile** **copy.**

Write for my Google Business Profile ({{BUSINESS}}, {{CITY}}): a 750-character description that opens with our entity sentence, a services list with a 1-line blurb each, 20 FAQs with answers, and 12 weeks of weekly post ideas (offers, tips, before and after, new stock, events), each with a call-to-action button choice.

14. **Competitor** **GBP** **post** **analysis.**

Open Chrome and review the Google Business Profile posts of {{COMP1}}, {{COMP2}} and {{COMP3}}. Record post types, frequency, themes, offers, CTAs, photo and video use, and timing. Note which of them rank in the top 3 on Maps for {{KEYWORD}}. Then build a posting plan for my profile: post types, frequency, themes, and CTA style, with 10 ready-to-post drafts that mention real local landmarks. Make it directly actionable, nothing generic.

## Proof and reviews

15. **One** **job,** **ten** **pieces** **of** **content.**

Here is one completed job or customer result: {{DETAILS}}. Turn it into: a short case study page ("{{SERVICE}} in {{AREA}}: {{RESULT}} in {{TIME}}"), a Google Business Profile post, a 30-second Reel or TikTok script, an X or LinkedIn post, two new FAQ entries for the service page, and a one-line testimonial request to send the customer.

16. **Reviews.**

Write 3 short review request messages (WhatsApp, SMS and email) for {{BUSINESS}} that ask the customer to mention the product or service and their area in the review. Then write a reply template for 5-star, 3-star and 1-star reviews that names the service and the area naturally and never sounds copied.

## Measurement

17. **AI** **visibility** **check.**

Run each of these prompts in ChatGPT (search on), Gemini, Perplexity and Google AI Mode: {{PROMPTS}}. For each answer record: is {{COMPANY}} mentioned (yes or no), its position in any list, which competitors are named, and every URL cited. Output a table, then list the 10 most-cited third-party pages and whether {{COMPANY}} appears on them.

## Starting from scratch: audits first, then actions

Run the seven audits on day one, in order. Together they produce the fix list. Then run the action prompts in the order shown, which follows the 90-day rollout. Paste the approved facts list above every prompt.

## Audit prompts (day 1)

### A1. Entity and facts audit.

Open Chrome. Visit {{DOMAIN}} (home, /about, /pricing, contact page, footer), the Google Business Profile for {{BUSINESS\_NAME}}, and these profiles: {{LINKEDIN}}, {{INSTAGRAM}}, {{FACEBOOK}}, {{X}}, {{CRUNCHBASE\_OR\_DIRECTORIES}}. For each, record: business name exactly as written, one-line description, founding year, founder, address, phone, email, opening hours, prices, and website link. Output one table, one row per place, and highlight every cell that differs from the approved facts list below. Then list the fixes in priority order. Do not guess any value; write NOT FOUND.

Approved facts: {{FACTS}}

### A2. Crawl and rendering audit.

For {{DOMAIN}}, check and report pass or fail with evidence for each: (1) fetch the raw HTML of the homepage, /about, /pricing, the top 3 product or service pages and one blog post without running JavaScript, and say whether the H1, first paragraph, prices and JSON-LD are present; (2) open /robots.txt and list any rule that blocks Googlebot, Bingbot, OAI- SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot or Google-Extended, and whether a Sitemap line exists; (3) open /sitemap.xml and count URLs and the newest lastmod; (4) for each page, the status code, canonical URL, meta robots, title length and description length; (5) whether http, https, www and non-www all resolve to one version; (6) whether the brand name appears in plain letters (no styled Unicode). End with a fix list ordered by impact.

**A3.** **On-page** **and** **schema** **audit** **of** **the** **top** **10** **pages.**

For each URL in {{TOP\_10\_URLS}}: record the title, meta description, H1, H2s, first 100 words, word count, number of internal links in the body, number of images and how many lack alt text, the visible updated date, and every JSON-LD @type with whether its values match the visible page. Score each page against the on-page checklist in this playbook (pass or fail per line). Output a table, then the 10 biggest fixes across all pages.

### A4. Competitor content and keyword gap.

Competitors: {{COMP1}}, {{COMP2}}, {{COMP3}}. Open each site's sitemap.xml (or blog and resources pages) and list their pages by type: comparison, alternatives, best-of, pricing, how-to, use case, tool, location. Do the same for {{DOMAIN}}. Output a matrix of page types and topics showing who has what. Then list the 15 pages {{DOMAIN}} should build first, each with the target keyword, the competitor page to beat, and what our page can include that theirs lacks. If an Ahrefs or Semrush login is open in Chrome, add search volume and difficulty.

### A5. Backlink and mention audit.

Using Google Search Console's Links report export (attached) and, if available, Ahrefs or Semrush in Chrome: list the referring domains to {{DOMAIN}} with the linked page, anchor text and follow status. Group them as earned, built, paid or swapped, and unknown. Flag any domain that shows several spam signals (exists to host links, no traffic, off-topic, wrong country, exact-match commercial anchors, sitewide, sells links). Then pull the referring domains of {{COMP1}}, {{COMP2}} and {{COMP3}} and list the 30 domains that link to two or more competitors but not to us, with the page type and the most likely way to get a link (directory, press, partner, list, guest article). Also search the web for "{{BRAND}}" mentions without a link and list them.

**A6.** **Local** **and** **Google** **Business** **Profile** **audit** (skip for online-only software).

Open Google Maps in Chrome and search {{TOP\_3\_LOCAL\_KEYWORDS}} in {{CITY}}. For the top 3 results and for {{BUSINESS\_NAME}}, record: primary and secondary categories, review count, average rating, newest review date, reply rate, photo count, posts in the last 30 days, services listed with prices, Q&A count, and website link target. Output a comparison table and the 10 changes that would most close the gap, in order.

### A7. AI visibility baseline.

Run each prompt in {{PROMPT\_LIST}} in ChatGPT (search on), Gemini, Perplexity and Google AI Mode. For each answer record: whether {{BRAND}} is named, its position in any list, the competitors named, every URL cited, and any wrong fact said about {{BRAND}}. Output a table, the overall share of prompts where {{BRAND}} is named per engine, the 15 most-cited third- party URLs and whether {{BRAND}} appears on each, and every inaccuracy to correct.

## Action prompts (in rollout order)

**B1.** **Build** **the** **approved** **facts** **list** (before anything else).

Interview me to build the approved facts list for {{BUSINESS\_NAME}}. Ask one question at a time and wait for my answer: legal and brand name, the one-sentence definition (\[Company\] is a \[category\] that \[does what\] for \[whom\]), founding year and story, founder names and LinkedIn URLs, headquarters and areas served, every product or service with its price, payment methods, delivery or turnaround, refunds and guarantees, support channels and hours, customer numbers you can prove, notable clients you may name, competitors, and active social profiles. At the end, output the facts list as a two-column table and list anything still missing.

**B2.** **Fix** **the** **foundations** (from A1 and A2).

Here are the A1 and A2 audit results: {{RESULTS}}. Write the exact fixes: a corrected robots.txt, the redirect rules needed, the corrected title and meta description for each page that failed, the noindex or canonical changes, and a message to the developer explaining how to make the key pages render their content in raw HTML on our stack ({{STACK}}). Then write the corrected profile descriptions for each place in A1, all starting with the same entity sentence.

**B3.** **Build** **the** **About** **page:** use Prompt 7.

### B4. Build the Facts page.

Using ONLY the approved facts list, write the /facts page for {{BUSINESS\_NAME}} following Step 3 of this playbook for a {{software \| ecommerce store \| local business}}: plain H2 sections, one fact per bullet, an "Updated" date, a "Not offered" section, and contact details. Then write the Organization and BreadcrumbList JSON-LD for it. Mark anything not in the facts list as \[MISSING\].

**B5.** **Generate** **the** **schema** **for** **every** **page** **type.**

For {{DOMAIN}}, generate JSON-LD templates for these page types: {{PAGE\_TYPES}}, following the schema library in Step 4. Use the approved facts list for every fixed value and clear placeholders for per-page values. Then describe, for a developer on {{STACK}}, how to generate each template from the database so it always matches the visible page.

### B6. Build the content map: run Prompts 3, 4 and 5, then:

Combine the competitor clusters, the buyer questions and the AI prompts above into the content map from Step 5d. One row per page, one primary keyword per page, no overlaps. Score value, difficulty and priority 1 to 3, and sort so money pages come first.

### B7. Write the first comparison page.

Using ONLY the approved facts list and {{COMPETITOR}}'s current pricing page ({{URL}}, opened today), write "{{BRAND}} vs {{COMPETITOR}}". Answer in the first two sentences who should choose which. Include a dated fact table (price, fees, limits, payment methods, payout or delivery time, support), where {{COMPETITOR}} is better, where {{BRAND}} is better, how to switch, and 5 FAQs. Cite {{COMPETITOR}}'s pricing page. No disparaging language. Mark anything unverified as \[CHECK\].

**B8.** **Write** **the** **best-of** **list** **and** **the** **alternatives** **page.**

Write "{{N}} best {{CATEGORY}} in {{COUNTRY}} ({{YEAR}})" and "{{COMPETITOR}} alternatives". For each option: who it is for, price from its own site (linked, with today's date), payment methods, one strength, one weakness. Place {{BRAND}} where it genuinely fits and explain why. Where a fact cannot be verified, write "check their site". Add a comparison table, a "how we chose" paragraph and 5 FAQs.

**B9.** **Spec** **the** **first** **free** **tool:** use Prompt 10.

### B10. Build the backlink plan.

Using the A5 audit, the client type ({{TYPE}}), and its markets ({{COUNTRIES}}), build a 90- day link plan following Step 9b: identity profiles to claim in week 1, the category directories for this business type with the exact description to submit to each (rewritten per site), one linkable asset to build, and 30 earned-link targets (press, partners, lists, podcasts, resource pages) with the contact route and the angle for each. Output it as the link tracker table.

### B11. Write personalised pitches.

For each target in this list: {{TARGETS}}, open the target page in Chrome, read it, and write a pitch under 120 words using the matching template in Step 9b. Mention one specific thing from their page, the exact gap our asset fills, and one ask. Write one follow-up line for each, to send after 5 to 7 business days if there is no reply.

**B12.** **Build** **the** **Google** **Business** **Profile:** use Prompts 11 to 14 and 16.

### B13. Monthly report.

Here is this month's data: {{ANALYTICS\_EXPORT}}, {{SEARCH\_CONSOLE\_EXPORT}}, {{PROMPT\_TRACKER}}, {{LINK\_TRACKER}}, {{REVIEWS}}. Write the monthly report from Step 0: leads or sales by channel with AI separate, AI visibility score and trend, search clicks and impressions for money pages, links won, reviews, what worked, what did not, and the 5 priorities for next month. Plain language, one page, numbers first.

# Proof: what we built for PayLead

PayLead is the full implementation of this playbook. By October 2026 ChatGPT had become one of PayLead's biggest sources of new sign-ups, measured by the utm\_source=chatgpt.com tag on each sign-up, and both PayLead and MediaWura get enquiries from AI assistants and Google search. The work below is what we shipped, and it is all live on paylead.app.

## PayLead: what shipped

**Area** **What** **we** **built** **Step**

Measurement Every visit to the marketing site records its referrer, UTM tags and AI crawler user agent 0 (ChatGPT, Claude, Perplexity, Gemini, Copilot, Meta AI, DeepSeek, Grok)

Measurement A 180-day first-touch and last-touch cookie, saved on every sign-up, sorted into channels: AI, 0 search, social, ads, email and SMS, referral, direct

Measurement Sign-up survey asks which AI tool sent them and what they asked 0

Measurement Back-office AI search tracker: 40 fixed buyer questions checked weekly in ChatGPT, Claude, 0 Gemini and Perplexity, with 12-week trends

Technical Server-side rendering for every marketing, blog, help, docs, about and store page; the 1 logged-in app stays client-side

Technical robots.txt generated in code with the sitemap line; Cloudflare's managed robots.txt switched 1 off because it replaced ours

Technical Sitemap generated from published content, so new posts appear without manual edits 1

Technical IndexNow pings Bing and others whenever a post is published, renamed or deleted, plus a 1 daily sweep

Technical 200 priority URLs submitted to Bing Webmaster Tools by hand in two batches 1

Entity /about with founder, team, facts table, FAQ, and AboutPage, Organization, Person, 2 BreadcrumbList and FAQPage schema

Entity /facts: every fee, plan, limit and payment method on one page, built from the billing config 3 and plans table

Entity /llms.txt, /llms-full.txt and a Markdown copy of every page (.md) 3

Schema Organization and WebSite sitewide, SoftwareApplication with offers, BlogPosting, FAQPage 4 from any post's FAQ section, WebApplication on tools

Content 185 blog posts, 58 help guides, 17 developer docs, all edited in a back-office content studio 7

Content 9 "PayLead vs \[Competitor\]" pages with a dated fact table (Selar, Stan Store, Shopify, 7 ClickFunnels, Systeme.io, Gumroad, SamCart, Keppta, Skillspad)

Content 11 "best platforms in Ghana" listicles and 5 alternatives posts, written after Selar ranked 7 with its own "top platforms" list

Content 27 feature pages and 9 use-case pages, one per job the product does 7

**Area** **What** **we** **built** **Step**

Tools Free Digital Product Idea Generator; /switch-from-selar savings calculator with a CTA 8 straight into the import screen

Trust Public status page with 90-day history, public changelog, Paystack trust logos in checkout 9

Sharing 1200 x 630 share cards for every product, store and payment link, with "Buy X from Store" 6 titles and the price

Sellers Every seller store gets Product, Offer, AggregateRating (from real reviews), OnlineStore and 4 ItemList schema, plus its own sitemap and robots.txt

## Lessons that became rules in this playbook

- **Facts** **drift** **unless** **they** **come** **from** **one** **source.** PayLead's schema once said the free plan had 5 funnels when it had 1, and the help guide repeated it. The fix was to build /facts, llms.txt and the schema from the same billing data.
- **The** **CDN** **can** **silently** **replace** **your** **files.** Cloudflare served its own robots.txt with no sitemap line until the setting was switched off. Always check the live file, not the code.
- **Hidden** **errors** **kill** **previews.** A storage permission error made share cards fail, so WhatsApp showed the site icon instead of the product. Test previews on live URLs after every deploy.
- **Write** **the** **list** **before** **a** **competitor** **does.** Selar ranked for "top platforms to sell ebooks in Ghana" with its own list. PayLead answered with honest, dated lists for every use case.

## Audit of our own sites, 21 October 2026

We fetched each homepage the way an AI crawler does (raw HTML, no JavaScript).

**Site** **Words** **a** **JSON-LD** **Finding** **Fix** **crawler**

**sees**

| 4,348 | Organization, WebSite, | Strong foundation. /about opens | One entity |
| ---: | --- | --- | --- |
|  | SoftwareApplication, | with a slogan ("the easiest way to sell | sentence |
|  | FAQPage | anything online in Africa") instead of | everywhere; drop |
|  |  | the entity sentence, and the entity | "easiest"; one |
|  |  | definition is worded four different | answer on Nigeria |
|  |  | ways across /about, /facts, llms.txt |  |
|  |  | and schema. /about says PayLead |  |
|  |  | serves Nigeria; /facts says Nigeria is |  |
|  |  | planned. |  |
| 2,042 | Organization, Person, | /about follows the SOP: entity | Add competitors |
| (home), | FAQPage, | sentence in the first paragraph, | and quantified |
| 2,451 | BreadcrumbList | company facts table, 7 FAQs, | results to /about; |

[paylead.app](https://paylead.app/)

[mediawura.com](https://mediawura.com/)

(/about) founder named. add Service schema with offers

# The 90-day rollout and master checklist

Every client gets the same 90 days: two weeks to measure and fix, two weeks to build the entity layer, four weeks of money pages, then four weeks of demand and proof. Content written before the foundations pass is wasted, because crawlers cannot read it or nobody can tell whether it worked.

![](data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8KCwkMEQ8SEhEPERATFhwXExQaFRARGCEYGhwdHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAIIA+wDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD7LooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiuK1j4tfDTR9UudL1Txvodne2shjnglulV43HUEdjW54S8VeG/FtjLfeGdastWtYpPKkltZRIqvgHaSO+CKANmiiigAooooAKKrarfWul6ZdalfS+Ta2sLTTSbS21FBLHABJwAegql4P8SaL4u8O2viHw9e/bdMuwTBP5Tx7wCVPyuAw5B6igDWooqrpupadqcUkum39rexxyGKRreZZArjqpKk4IyOPegC1RXP+AvGfhrx3oP8AbnhTUv7R0/zmg87yJIfnXGRtkVT3HOMV0FABRRRQAUUVieNvFnh3wVoT654o1WHTNPRxGZpAzZY9FCqCSTg8AHpQBt0V59pnxp+GepabpWo2XiXzbXV9QOm2L/YbhfNuQFJTBjBX768tgc9a9BoAKKKq6hqOn6f5P2+/tbTz5BFD58yx+Y56KuTyx9BzQBaooqvqV9Z6bYTX+oXUNpaQIXlmmcIiKO5J4FAFiiuR8H/EzwD4w1GTTvDXivTNSvIwS0EUvzkDqQDjcPcZo8XfE3wB4S1SPS/EnizTNNvZMEQSy/OAehYDO0e5xQB11FQWF5a39lDe2NzDc206B4ponDo6noQRwRU9ABRWB4M8ZeG/GMeoSeHNS+3Lp121ndnyJIvLmX7y/Oozj1GR71v0AFFFFABRRXP6b408Nal401HwbZal5uu6bCs93a+RIvlo2MHeVCH7w4BJ5oA6CiiigAorg4/jF8NpPHieBovE8MviF7g2wtI7aZx5ozlDIE2AjB6t2rvKACiiigAooooAKKSR1jjaRzhVBJPoBWH4F8X+HfHHh6PxB4W1D+0NNld40m8mSLLKcMNsiq3B9qAN2iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAPiOwv9Ksvj18Vf7T+D1/8Rt+rr5f2XTRd/YsNLnPytt35HpnYfSvS9Z8Y32j+H/BfhD4Y+CoPh/4g8b3k7Pb3lgsJsI4WKvI8W0ZdlUMMj7o9xXoHwj+HWs+EPiZ8RvE+o3dhNaeKL6G4s47d3MkaoZSRICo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4Ao1uRkx4z83ritOf4bfEKL4VQ6VZ/EOVvF8V8uoNeunl2kzDObZ0Ucwc9wc4zjtVP4W/C3xbb/FiT4k+OJPDdnqEdgbG3s9AhaOKUMctLMSBubnA69BzwKAPbaKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKx7rxV4ZtbmS2ufEGlwzRMUkje6RWVh1BBPBrXVlZQykFSMgjuKAFooquL60OpNpouIzeLCJ2hz8wjLFQ2PTII/CgCxRRRQAUUU2KSOWMSRSLIh6MpyD+NADqKKKACiiigAoopsUkcsYkidXQ9GU5B/GgB1FFFABRRRQAUVXvb20shCbu4jhE0ywxbzjfIxwqj3NWKACiis7Sdd0bVri5t9M1K2vJLUgTCFw+wnIwSOOx/KgDRooooAKKKp3+qadYadLqN5ewQ2cP+smZxtXnHJ+vFAFyiiigDJ0jw1oOkaxqesabpdtbahqrq99cov7ycrnbuPtk1rUUUAFFFNlkjiUNLIiAkKCxwMnoKAHUUUMQoJJwByTQAUVX029tNSsIb+wuI7i1nUPFKhyrqe4NWKACiiigArJvfDWg3viSy8SXelW02r2MbRWt2y/vIkbOQD6HJ/OtamvIibd7qu47VycZPoPegB1FFFABRTVkRmZVdWZDhgDkqevNOoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDyrwfa6/NqeuNZ6J4durA+ILwPNdu3n4835sAIRx25p/wAUfEOsafPrMuiajqu7SLJZjFaW0It4G2s3795OWDDHypyB6kiumuvh14Sub25vJLK+Sa6maeYxapdRKzscs21ZABk+gqzf+B/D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8/56Q/8AfJo23n/PSH/vk1YooAr7bz/npD/3yaNt5/z0h/75NWKKAK+28/56Q/8AfJo23n/PSH/vk1YooAr7bz/npD/3yaNt5/z0h/75NWKKAK+28/56Q/8AfJo23n/PSH/vk1YooAr7bz/npD/3yaNt5/z0h/75NWKKAK+28/56Q/8AfJo23n/PSH/vk1YooAr7bz/npD/3yaNt5/z0h/75NWKKAK+28/56Q/8AfJo23n/PSH/vk1YooAr7bz/npD/3yaliEoX96VJz/CMU+igArJ0v/kYdX/7Y/wDoJrWrJ0v/AJGHV/8Atj/6CaT3QGtVXV/+QVef9cH/APQTVqqur/8AIKvP+uD/APoJpsBuif8AIHs/+uK/yq5VPRP+QPZ/9cV/lVyktgINt5/z0h/75NJtvP8AnpD/AN8mrFFMCvtvP+ekP/fJo23n/PSH/vk1YooAr7bz/npD/wB8mjbef89If++TViigCvtvP+ekP/fJo23n/PSH/vk1YooAr7bz/npD/wB8mjbef89If++TViigCvtvP+ekP/fJo23n/PSH/vk1YooAr7bz/npD/wB8mjbef89If++TViigCvtvP+ekP/fJo23n/PSH/vk1YooAr7bz/npD/wB8mjbef89If++TViigCvtvP+ekP/fJo23n/PSH/vk1YooAr7bz/npD/wB8mjbef89If++TViigCvtvP+ekP/fJqWESgHzWQnttGKfRQAVmWv8AyMd9/wBcIv5tWnWZa/8AIx33/XCL+bUmBp02b/Uv/umnU2b/AFL/AO6aYFHw3/yAbH/riv8AKtCs/wAN/wDIBsf+uK/yrQpLYCArd54khx/umk23n/PSH/vk1YopgV9t5/z0h/75NG28/wCekP8A3yasUUAV9t5/z0h/75NG28/56Q/98mrFFAFfbef89If++TRtvP8AnpD/AN8mrFFAFfbef89If++TRtvP+ekP/fJqxRQBX23n/PSH/vk0bbz/AJ6Q/wDfJqxRQBX23n/PSH/vk0bbz/npD/3yasUUAV9t5/z0h/75NG28/wCekP8A3yasUUAV9t5/z0h/75NG28/56Q/98mrFFAFfbef89If++TRtvP8AnpD/AN8mrFFAFfbef89If++TRtvP+ekP/fJqxRQBX23n/PSH/vk1JCJhnzWQ+m0YqSigArJj/wCRtk/68x/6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9uoZByMyF1P1B61s6JqDXkckVwqpdQkCVV6HPRh7GmmBo0UUUwCiiigAooooAKp64xTR7xlOCIW/lVyqWv8A/IFvP+uLfypPYDJsVCWUCKMARqB+VTVHaf8AHrD/ALi/yqSkgCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKr6pfWmmabc6jfzrb2lrE008rdERRkk/QCgCxRXEWHxa+Hd/cwW1n4otZpbh1SJVjk+cscDB245zXb0AFFFFABRRRQAUUUUAFFFFABRWXpviDStR1/VtCtJ2e/0gwi8jMbAJ5qb0wSMHK88dK1KACiiigAooooAKKh+2Wn277B9ph+1iPzfI3jfszjdt64zxmpqACiiigAorOj1rTpPEk3h1ZmOowWkd5JHsOBE7uind0+9G3HXitGgAoorK1TxBpWma7pOiXk7JfauZVsoxGxDmJdz5IGBgHv1oA1aKKKACiiigAooooAKKKgtry0uZriG3uoZpbZ9k6I4YxtjOGA6HBBwaAJ6KKKACiiigAorO17W9O0OOzfUpmiW9vIbKDCFt00rbUXjpknqeBWjQAUVzGl+PvC+pr4eazvpJB4iMo0zMDr5piRnfOR8uAjdcZxXT0AFFZmi69pmsXuqWdhO0k2l3P2W7UoV2SbQ2ASOeGHIrToAKKKKACis7xDrenaBZRXmqTNDDLcw2qMELZklcIgwPVmAz2rRoAKKwPGPjHQPCSWv9s3Myy3jMltb29tJcTTFRltscaliACMnGBketbltMlxbxTxhgkiB1DKVOCM8g8g+xoAfRRRQAUUUUAFFI7BEZ2OAoyay/CPiHSvFfh+217RLhriwuS4ikaNkJ2OyN8rAEfMpFAGrRRRQAUUUUAFFZereINK0vWtI0e9uGjvNYlkiskEbMJGjQyMCQMLhQTzitSgAooooAKKKyvDHiHSvElncXekXDTw213NZylo2TEsTFXGCBnBHXoaANWiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAqPTfl8Tccb7U7vfDVJUen/8AIyp/16t/6EKGB0NFFFUAUUUUAFFFFABVLX/+QLef9cW/lV2qWv8A/IFvP+uLfypPYDLtP+PWH/cX+VSVHaf8esP+4v8AKpKSAKKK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o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5RVP8AtD/px1D/AMB2o/tD/px1D/wHai6AuUVT/tD/AKcdQ/8AAdqP7Q/6cdQ/8B2ougLlFU/7Q/6cdQ/8B2o/tD/px1D/AMB2ougLlFU/7Q/6cdQ/8B2o/tD/AKcdQ/8AAdqLoC5UemfN4m+XnZa/N7Zbj+VQx3F3cHZa6bdFv70qeWo+pP8AStjRdP8AsMTvK4kuZjulcDg+gHsKNwL9FFFUAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf/2Q==)

90-day rollout · 4 phases, 3 gates

Google rankings for new pages usually move within 4 to 12 weeks. AI answers that use live search can change within days of a page being indexed; answers drawn from a model's training data change only when the model is retrained, which is why mentions on other sites matter (Step 9).

### Master checklist

**Weeks** **1** **to** **2:** **measure** **and** **fix**

☐ Google Search Console and Bing Webmaster Tools verified, sitemaps submitted

☐ Analytics records AI referrers and utm\_source=chatgpt.com as their own channel

☐ Sign-up, order or lead forms ask "How did you hear about us?" with ChatGPT, Gemini, Perplexity and Google as options

☐ 30 to 50 tracked prompts written and run once as the baseline

☐ robots.txt allows search and AI crawlers; Cloudflare's managed robots.txt is not overriding it

☐ Key pages show their facts in raw HTML (no JavaScript needed)

☐ Brand name is plain text everywhere (no styled Unicode letters)

**Weeks** **3** **to** **4:** **entity** **layer**

☐ /about built to the SOP and linked from every footer

☐ /facts page live with every price, fee, limit and policy

☐ Organization, WebSite, product or software, BreadcrumbList and FAQPage schema generated from real data

☐ One approved facts list; the entity sentence copied to GBP, social bios, LinkedIn, Crunchbase and directories

☐ Google Business Profile complete (local and ecommerce businesses with a pickup point)

**Weeks** **5** **to** **8:** **money** **pages**

☐ One comparison page per real competitor

☐ One alternatives page per major competitor

☐ Best-of list for each main use case

☐ Pricing page with every plan in HTML text

☐ First free tool live and linked from the footer

☐ Ecommerce: Merchant Center feed approved; product pages complete with shipping and returns

**Weeks** **9** **to** **12:** **demand** **and** **proof**

☐ Answer pages for the top 20 buyer questions

☐ Review requests sent after every sale or job; every review answered

☐ Client pitched to the third-party pages AI cites most for its prompts

☐ Money pages refreshed with new dates, prices and screenshots

☐ 90-day report: prompts won, rankings, AI and search sign-ups or orders, next quarter's plan

# Want MediaWura to do this for you?

Everything in this playbook can be done in-house. If you would rather hand it to a team that does it every week, book a free 30-minute discovery call. We look at your site the way an AI crawler does, run a few of your buyers' questions through ChatGPT and Google, and show you what we would fix first. There is no pitch deck and no obligation.

- **Book** **a** **free** **call:** [mediawura.com/contact](https://mediawura.com/contact?utm_source=search-playbook&utm_medium=pdf)
- **WhatsApp:** [+233](https://wa.me/233550314351) [55](https://wa.me/233550314351) [031](https://wa.me/233550314351) [4351](https://wa.me/233550314351)
- **Email:** [hello@mediawura.com](mailto:hello@mediawura.com)

Not ready for a call? Two free checks show where you stand:

- **Free** **AI** **visibility** **check:** we ask ChatGPT, Gemini and Google about your market and send you what they say. [mediawura.com/ai-visibility-check](https://mediawura.com/ai-visibility-check?utm_source=search-playbook&utm_medium=pdf)
- **Search** **and** **AI** **Visibility** **Scorecard:** 18 questions, about seven minutes. [mediawura.com/scorecards/ai-search](https://mediawura.com/scorecards/ai-search?utm_source=search-playbook&utm_medium=pdf)

MediaWura is a sales and marketing agency and AI video agency in Accra, Ghana, founded in 2025 by Nana Asiamah and part of Wura Group.

# Sources

Pages opened between 14 and 21 October 2026. Citation-share figures change month to month; recheck before quoting them to a client.

**Official** **documentation**

- [Google:](https://developers.google.com/search/docs/appearance/ai-features) [AI](https://developers.google.com/search/docs/appearance/ai-features) [features](https://developers.google.com/search/docs/appearance/ai-features) [and](https://developers.google.com/search/docs/appearance/ai-features) [your](https://developers.google.com/search/docs/appearance/ai-features) [website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google:](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) [common](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) [crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) [and](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) [Google-Extended](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)
- [Google:](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) [new](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) [controls](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) [for](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) [website](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) [owners](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) [(AI](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) [Overviews](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) [opt-out)](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/)
- [Google:](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [FAQPage](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [structured](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [data](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [(deprecated](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [May](https://developers.google.com/search/docs/appearance/structured-data/faqpage) [2026)](https://developers.google.com/search/docs/appearance/structured-data/faqpage)
- [Google:](https://developers.google.com/search/docs/appearance/structured-data/how-to) [HowTo](https://developers.google.com/search/docs/appearance/structured-data/how-to) [structured](https://developers.google.com/search/docs/appearance/structured-data/how-to) [data](https://developers.google.com/search/docs/appearance/structured-data/how-to) [(retired](https://developers.google.com/search/docs/appearance/structured-data/how-to) [2023)](https://developers.google.com/search/docs/appearance/structured-data/how-to)
- [Google:](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) [structured](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) [data](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) [search](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) [gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- [Google:](https://developers.google.com/search/docs/appearance/structured-data/organization) [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization) [structured](https://developers.google.com/search/docs/appearance/structured-data/organization) [data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Google:](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) [merchant](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) [listing](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) [structured](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) [data](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing)
- [Google](https://support.google.com/merchants/answer/9199328) [Merchant](https://support.google.com/merchants/answer/9199328) [Center:](https://support.google.com/merchants/answer/9199328) [free](https://support.google.com/merchants/answer/9199328) [listings](https://support.google.com/merchants/answer/9199328)
- [Google](https://support.google.com/analytics/answer/9756891) [Analytics:](https://support.google.com/analytics/answer/9756891) [default](https://support.google.com/analytics/answer/9756891) [channel](https://support.google.com/analytics/answer/9756891) [group](https://support.google.com/analytics/answer/9756891) [(AI](https://support.google.com/analytics/answer/9756891) [Assistant)](https://support.google.com/analytics/answer/9756891)
- [OpenAI:](https://developers.openai.com/api/docs/bots) [crawlers](https://developers.openai.com/api/docs/bots)
- [OpenAI:](https://developers.openai.com/commerce) [commerce](https://developers.openai.com/commerce) [and](https://developers.openai.com/commerce) [product](https://developers.openai.com/commerce) [feeds](https://developers.openai.com/commerce)
- [Anthropic:](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) [crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) [and](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) [how](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) [to](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) [block](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) [them](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)
- [Perplexity:](https://docs.perplexity.ai/guides/bots) [crawlers](https://docs.perplexity.ai/guides/bots)
- [IndexNow](https://www.indexnow.org/faq) [FAQ](https://www.indexnow.org/faq)
- [Cloudflare:](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) [AI](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) [crawlers](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) [blocked](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) [by](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) [default](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/) [(2025)](https://blog.cloudflare.com/content-independence-day-no-ai-crawl-without-compensation/)

**Research** **and** **studies**

- [Aggarwal](https://arxiv.org/html/2311.09735v3) [et](https://arxiv.org/html/2311.09735v3) [al.,](https://arxiv.org/html/2311.09735v3) [GEO:](https://arxiv.org/html/2311.09735v3) [Generative](https://arxiv.org/html/2311.09735v3) [Engine](https://arxiv.org/html/2311.09735v3) [Optimization](https://arxiv.org/html/2311.09735v3) [(KDD](https://arxiv.org/html/2311.09735v3) [2024)](https://arxiv.org/html/2311.09735v3)
- [Ahrefs:](https://ahrefs.com/blog/ai-overview-brand-correlation/) [brand](https://ahrefs.com/blog/ai-overview-brand-correlation/) [mentions](https://ahrefs.com/blog/ai-overview-brand-correlation/) [and](https://ahrefs.com/blog/ai-overview-brand-correlation/) [AI](https://ahrefs.com/blog/ai-overview-brand-correlation/) [Overview](https://ahrefs.com/blog/ai-overview-brand-correlation/) [visibility](https://ahrefs.com/blog/ai-overview-brand-correlation/) [(75k](https://ahrefs.com/blog/ai-overview-brand-correlation/) [brands)](https://ahrefs.com/blog/ai-overview-brand-correlation/)
- [Ahrefs:](https://ahrefs.com/blog/most-cited-domains-ai-overviews/) [most-cited](https://ahrefs.com/blog/most-cited-domains-ai-overviews/) [domains](https://ahrefs.com/blog/most-cited-domains-ai-overviews/) [in](https://ahrefs.com/blog/most-cited-domains-ai-overviews/) [AI](https://ahrefs.com/blog/most-cited-domains-ai-overviews/) [Overviews](https://ahrefs.com/blog/most-cited-domains-ai-overviews/)
- [Ahrefs:](https://ahrefs.com/blog/best-lists-research/) [best-of](https://ahrefs.com/blog/best-lists-research/) [lists](https://ahrefs.com/blog/best-lists-research/) [in](https://ahrefs.com/blog/best-lists-research/) [AI](https://ahrefs.com/blog/best-lists-research/) [answers](https://ahrefs.com/blog/best-lists-research/)
- [Ahrefs:](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) [AI](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) [assistants](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) [prefer](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) [fresh](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) [content](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/)
- [Ahrefs:](https://ahrefs.com/blog/schema-ai-citations/) [does](https://ahrefs.com/blog/schema-ai-citations/) [schema](https://ahrefs.com/blog/schema-ai-citations/) [increase](https://ahrefs.com/blog/schema-ai-citations/) [AI](https://ahrefs.com/blog/schema-ai-citations/) [citations?](https://ahrefs.com/blog/schema-ai-citations/)
- [Ahrefs:](https://ahrefs.com/blog/llmstxt-study/) [llms.txt](https://ahrefs.com/blog/llmstxt-study/) [study](https://ahrefs.com/blog/llmstxt-study/) [(137k](https://ahrefs.com/blog/llmstxt-study/) [domains)](https://ahrefs.com/blog/llmstxt-study/)
- [Semrush:](https://www.semrush.com/blog/most-cited-domains-ai/) [most-cited](https://www.semrush.com/blog/most-cited-domains-ai/) [domains](https://www.semrush.com/blog/most-cited-domains-ai/) [in](https://www.semrush.com/blog/most-cited-domains-ai/) [AI](https://www.semrush.com/blog/most-cited-domains-ai/)
- [Profound:](https://www.tryprofound.com/blog/ai-platform-citation-patterns) [AI](https://www.tryprofound.com/blog/ai-platform-citation-patterns) [platform](https://www.tryprofound.com/blog/ai-platform-citation-patterns) [citation](https://www.tryprofound.com/blog/ai-platform-citation-patterns) [patterns](https://www.tryprofound.com/blog/ai-platform-citation-patterns)
- [Search](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [Engine](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [Journal:](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [the](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [science](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [of](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [how](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [AI](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [pays](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [attention](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [(Kevin](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/) [Indig)](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/)
- [Search](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [Engine](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [Journal:](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [AI](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [Overview](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [citations](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [from](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [top-ranking](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [pages](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/) [drop](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/)
- [Search](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/) [Engine](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/) [Journal:](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/) [Mueller](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/) [on](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/) [llms.txt](https://www.searchenginejournal.com/google-says-llms-txt-comparable-to-keywords-meta-tag/544804/)
- [Seer](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update) [Interactive:](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update) [AI](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update) [Overview](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update) [impact](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update) [on](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update) [CTR](https://www.seerinteractive.com/insights/aio-impact-on-google-ctr-september-2025-update)
- [Vercel:](https://vercel.com/blog/the-rise-of-the-ai-crawler) [the](https://vercel.com/blog/the-rise-of-the-ai-crawler) [rise](https://vercel.com/blog/the-rise-of-the-ai-crawler) [of](https://vercel.com/blog/the-rise-of-the-ai-crawler) [the](https://vercel.com/blog/the-rise-of-the-ai-crawler) [AI](https://vercel.com/blog/the-rise-of-the-ai-crawler) [crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler)
- [Peec](https://docs.peec.ai/research/chatgpt-search-result-providers) [AI:](https://docs.peec.ai/research/chatgpt-search-result-providers) [ChatGPT](https://docs.peec.ai/research/chatgpt-search-result-providers) [search](https://docs.peec.ai/research/chatgpt-search-result-providers) [result](https://docs.peec.ai/research/chatgpt-search-result-providers) [providers](https://docs.peec.ai/research/chatgpt-search-result-providers)
- [Simon](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [Willison:](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [Anthropic](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [uses](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [Brave](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [for](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [Claude](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) [search](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/)
- [Whitespark:](https://whitespark.ca/local-search-ranking-factors/) [Local](https://whitespark.ca/local-search-ranking-factors/) [Search](https://whitespark.ca/local-search-ranking-factors/) [Ranking](https://whitespark.ca/local-search-ranking-factors/) [Factors](https://whitespark.ca/local-search-ranking-factors/) [2026](https://whitespark.ca/local-search-ranking-factors/)
- [BrightLocal:](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) [ChatGPT](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) [search](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) [sources](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) [for](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) [local](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) [businesses](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/)

**Industry** **news**

- [The](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [Decoder:](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [Cloudflare's](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [Search,](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [Agent](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [and](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [Training](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/) [controls](https://the-decoder.com/cloudflare-replaces-its-blanket-ai-bot-block-with-granular-controls-for-search-training-and-agent-crawlers/)
- [Search](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html) [Engine](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html) [Roundtable:](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html) [Search](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html) [Console](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html) [generative](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html) [AI](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html) [report](https://www.seroundtable.com/google-search-console-generative-ai-tools-live-41984.html)
- [PPC](https://ppc.land/bing-gives-publishers-first-look-at-how-ai-systems-cite-their-content/) [Land:](https://ppc.land/bing-gives-publishers-first-look-at-how-ai-systems-cite-their-content/) [Bing](https://ppc.land/bing-gives-publishers-first-look-at-how-ai-systems-cite-their-content/) [AI](https://ppc.land/bing-gives-publishers-first-look-at-how-ai-systems-cite-their-content/) [Performance](https://ppc.land/bing-gives-publishers-first-look-at-how-ai-systems-cite-their-content/) [report](https://ppc.land/bing-gives-publishers-first-look-at-how-ai-systems-cite-their-content/)

**Backlinks**

- [backlinkforme.com:](https://backlinkforme.com/backlinks) [backlinks](https://backlinkforme.com/backlinks) [directory](https://backlinkforme.com/backlinks)
- [backlinkforme.com:](https://backlinkforme.com/link-building) [link-building](https://backlinkforme.com/link-building) [hub](https://backlinkforme.com/link-building)
- [backlinkforme.com:](https://backlinkforme.com/resources) [resources](https://backlinkforme.com/resources)
- [backlinkforme.com:](https://backlinkforme.com/link-building/free-backlink-sources) [free](https://backlinkforme.com/link-building/free-backlink-sources) [backlink](https://backlinkforme.com/link-building/free-backlink-sources) [sources](https://backlinkforme.com/link-building/free-backlink-sources) [by](https://backlinkforme.com/link-building/free-backlink-sources) [business](https://backlinkforme.com/link-building/free-backlink-sources) [type](https://backlinkforme.com/link-building/free-backlink-sources)
- [backlinkforme.com:](https://backlinkforme.com/link-building-for-saas) [SaaS](https://backlinkforme.com/link-building-for-saas) [link](https://backlinkforme.com/link-building-for-saas) [building](https://backlinkforme.com/link-building-for-saas)
- [backlinkforme.com:](https://backlinkforme.com/directories/best-saas-directories) [best](https://backlinkforme.com/directories/best-saas-directories) [SaaS](https://backlinkforme.com/directories/best-saas-directories) [directories](https://backlinkforme.com/directories/best-saas-directories)
- [backlinkforme.com:](https://backlinkforme.com/how-to-get-backlinks) [how](https://backlinkforme.com/how-to-get-backlinks) [to](https://backlinkforme.com/how-to-get-backlinks) [get](https://backlinkforme.com/how-to-get-backlinks) [backlinks](https://backlinkforme.com/how-to-get-backlinks)
- [backlinkforme.com:](https://backlinkforme.com/backlink-outreach) [backlink](https://backlinkforme.com/backlink-outreach) [outreach](https://backlinkforme.com/backlink-outreach)
- [backlinkforme.com:](https://backlinkforme.com/link-building/backlink-audit-toxic-links) [backlink](https://backlinkforme.com/link-building/backlink-audit-toxic-links) [audit](https://backlinkforme.com/link-building/backlink-audit-toxic-links) [and](https://backlinkforme.com/link-building/backlink-audit-toxic-links) [toxic](https://backlinkforme.com/link-building/backlink-audit-toxic-links) [links](https://backlinkforme.com/link-building/backlink-audit-toxic-links)

**Frameworks** **adapted** **in** **this** **playbook**

- The About page SOP in Step 2 is adapted from an About page process published by Contact.so, extended with business-type variants and the evidence above.
- The on-page checklist, competitor keyword method and Claude prompts are adapted from public practitioner posts, then checked against the sources above.
- Implementation examples come from PayLead's codebase and live site, and from our own sites, audited on 21 October 2026.
