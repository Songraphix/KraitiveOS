---
name: new-client
description: Use when Joseph signs or starts a new brand strategy client. Creates the client folder, records the offer and key dates, and builds a checklist of the KraitiveSon templates to prepare.
---

# New client workflow

**Trigger:** Joseph says a new client has signed or asks to set up a client (for example "set up a new client", "onboard [name]").

1. Read `CLAUDE.md`, `memory.md` and `Authority Brand/system/README.md` (template codes, vocabulary and status).
2. Confirm these details with Joseph. Ask for anything missing. Never guess.
   - Client name and brand name
   - Offer: Brand Clarity Session, Expert Brand Strategy, Knowledge to Offer Sprint, Authority Brand Playbook, Brand Growth Support, or a visual branding offer (Identity Essentials, Full Brand Identity, Identity plus Launch Kit)
   - Start date and agreed end date
   - Main contact channel (WhatsApp or email) and the person who decides
   - Price and payment terms, only if Joseph gives them
3. Check `03-projects/client-work/` for an existing folder with the same client. If one exists, stop and ask Joseph whether to update it.
4. Create `03-projects/client-work/<client-slug>/` (lowercase, hyphenated) with:
   - `index.md`: frontmatter `name` and `description`, like the other client folders.
   - `overview.md`: sections "Purpose & context", "Current state" and "Ways of working", filled only with facts Joseph confirmed.
   - `checklist.md`: the templates for the chosen offer (table below), grouped by stage, each with its code, name, Figma page and an empty checkbox. Add the key dates at the top.
5. Do not send messages, create Figma copies, create Google Forms or share files. List them as next steps for Joseph instead.
6. Completion check: all three files exist, the checklist matches the offer row below, and no field contains invented facts. If a check fails, fix it once. If it still fails, stop and report the problem.
7. Run report: the folder path, the files created, the number of templates on the checklist, and any open questions.

## Templates by offer

Read `Authority Brand/system/authority-brand-process.md` for the phases, the two sign-offs and what happens at each step. Group the checklist by its phases: Win, Discover, Strategy, Deliver, Continue.

| Offer | Templates |
|---|---|
| Brand Clarity Session | S7, S2, S3, S6, O1, O2, W1 (45 min), one focus canvas (C1 or C8), C19, G2 |
| Expert Brand Strategy | S7, S2, S4, S5, S6, O1, O2, W1 (90 min), W2, W3, W4, C1 to C13, D0, C19, C20, D1, D2, G2 |
| Knowledge to Offer Sprint | S7, S2, S3, S6, O1, O2, W1 (45 min), C5, C8, C18, D4, G2 |
| Authority Brand Playbook | S7, S2, S4, S5, S6, O1, O2, O3 (used live), W1 (90 min), W2, W3, W4, C1 to C20, D0, D1 to D4, G2, G3 |
| Brand Growth Support | S3 (renewal), S6 (monthly), G1 (monthly), D3 pages 7 and 8 (monthly plan, weekly calendar), C11, G2, G3 |

Key dates to record at the top of the checklist: fit call, proposal call, deposit paid, discovery session, direction check (D0), presentation, handover.

### Visual branding offers

Read `Visual Branding/visual-branding-process.md` for the stages and gates. Group the checklist by its 7 phases: Win, Discover, Strategy, Creative Direction, Design, Deliver, Showcase and Continue.

| Offer | Templates |
|---|---|
| Identity Essentials | VB01 to VB08, VB11, VB12, VB13, VB14, VB16, VB17, VB18, VB19, VB20 (VB03 one-page proposal) |
| Full Brand Identity | VB01 to VB20 (VB04 extended proposal) |
| Identity plus Launch Kit | VB01 to VB20 (VB04 extended proposal), plus the agreed launch pieces as separate checklist items |

Visual branding templates live in the Figma file `FxrNAs42NOB9CZ3r6TCSaB` ("Visual Branding"), one page per phase plus "VB Component Library".

## Where templates live

Figma file key `1Tjt8yYc4KlOgPNEki387W` (currently named "Untitled"; Joseph may rename it). Pages: 01 Sell (S1 to S7), 02 Onboard, 03 Discover, 04 Canvases, 05 Deliver (D0 to D4), 06 Continue, O3 Brand Strategy Questionnaire. Master text: `Authority Brand/system/`.

## Rules

- Prices stay blank unless Joseph provides them.
- Never share a client's name, story, results or work without their written permission (see G2).
- Use the KraitiveSon vocabulary from the system README.
