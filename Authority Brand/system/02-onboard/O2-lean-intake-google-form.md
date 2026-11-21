# O2 · Lean Intake as a Google Form

The 12-question Lean Intake, set up as a Google Form with a linked Google Sheet for answers. The questions match `O2-lean-intake.md` and the Figma version on the "02 Onboard" page.

Files:
- `O2-lean-intake-google-form.gs`: the script that builds the form.
- Figma frame "O2 · Form header (1600 x 400)" on the "02 Onboard" page: the header image.

## Set it up (about 5 minutes, once)

1. Open [script.google.com](https://script.google.com) signed in to the Google account that should own the form. Click **New project**.
2. Delete the sample code. Paste everything from `O2-lean-intake-google-form.gs`. Name the project "KraitiveSon Lean Intake".
3. Choose `createLeanIntakeForm` in the function menu and click **Run**.
4. Google asks for permission the first time. It needs access to create a form and a spreadsheet in your Drive. Review it and allow it.
5. Open **Execution log**. It shows three links: the edit link, the share link for clients, and the responses sheet.

Each run makes a new form. Run it again only when you want a fresh copy.

## Make it look like KraitiveSon

The script can't set the look, so do this once in the form:

1. In Figma, select the frame "O2 · Form header (1600 x 400)" on "02 Onboard" and export it as PNG.
2. In the form, click the palette icon (**Customize theme**). Under **Header**, upload the PNG.
3. Set the theme colour to KraitiveSon blue **#0176FD** and the background to the lightest option.
4. Choose fonts from Google Forms' own list. Alan Sans and Instrument Serif may not be offered, so pick a clean sans-serif.

## Using it with a client

- Send the share link with the welcome pack (O1), at least 3 days before the discovery session.
- Answers land in the responses sheet, one row per client.
- Use a copy of the form per client only if you want separate sheets. Otherwise one form works for everyone, since the first section asks for their name and brand.

## What's in the form

| Section | Questions |
|---|---|
| About you | Name · Brand or business name · Best way to reach you |
| Part 1 · What makes you special | 01 Your mission · 02 What people get from you (the result, the feeling) |
| Part 2 · Who you serve | 03 Who hires you · 04 Before they find you · 05 In their words |
| Part 3 · Where you stand | 06 The alternatives · 07 Your sweet spot · 08 What you push against |
| Part 4 · How you sound and what changes | 09 Your brand as a person · 10 Your words (always, never) · 11 Your signature moment · 12 Life after working with you · Anything else |

Optional questions: 05, 08, 11 and "Anything else". Everything else is required. To change a question, edit the `INTAKE` list at the top of the script and run it again.
