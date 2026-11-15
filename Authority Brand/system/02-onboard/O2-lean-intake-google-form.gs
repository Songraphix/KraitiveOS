/**
 * KraitiveSon · O2 Lean Intake · Google Form builder
 *
 * Creates the 12-question Lean Intake as a Google Form in your Google Drive,
 * plus a Google Sheet that collects the answers.
 *
 * How to use: see O2-lean-intake-google-form.md (same folder).
 * Run createLeanIntakeForm() once. Each run creates a NEW form, so run it again
 * only when you want a fresh copy (for example, after editing the questions below).
 */

const INTAKE = {
  title: 'Lean Intake · KraitiveSon',
  description:
    'Twelve questions. Thirty minutes. A clearer brand.\n\n' +
    'Answer in your own words. Short and honest beats long and polished. ' +
    "If a question stumps you, write what you can and we'll work through it together in our session.",
  confirmation:
    "Thank you. Your answers are with Joseph now. He'll read them closely and bring his first questions to your discovery session.",
  parts: [
    {
      title: 'About you',
      help: 'So we know who is answering.',
      questions: [
        { type: 'short', title: 'Your name', required: true },
        { type: 'short', title: 'Brand or business name', required: true },
        { type: 'short', title: 'Best way to reach you (WhatsApp number or email)', required: true },
      ],
    },
    {
      title: 'Part 1 · What makes you special',
      questions: [
        {
          type: 'paragraph', number: '01', title: 'Your mission',
          help: 'What change do you want to see in your field or community? Finish the sentence: "Things would be better if…"',
          required: true,
        },
        {
          type: 'short', number: '02a', title: 'What people get from you: the result',
          help: 'When someone works with you, what result do they walk away with?',
          required: true,
        },
        {
          type: 'short', number: '02b', title: 'What people get from you: the feeling',
          help: 'And how do they feel after working with you?',
          required: true,
        },
      ],
    },
    {
      title: 'Part 2 · Who you serve',
      questions: [
        { type: 'short', number: '03', title: 'Who hires you', help: 'Who is the one person who decides to choose you and pays for the work?', required: true },
        { type: 'paragraph', number: '04', title: 'Before they find you', help: 'What worries or frustrates that person most? What are they struggling to get done?', required: true },
        { type: 'short', number: '05', title: 'In their words', help: 'If they were complaining to a friend or typing into Google, what exact sentence would they use?', required: false },
      ],
    },
    {
      title: 'Part 3 · Where you stand',
      questions: [
        { type: 'paragraph', number: '06', title: 'The alternatives', help: 'Who else could they choose instead of you? Where do those options leave people disappointed?', required: true },
        { type: 'paragraph', number: '07', title: 'Your sweet spot', help: 'What do you do better than anyone else that your clients really want?', required: true },
        { type: 'paragraph', number: '08', title: 'What you push against', help: 'Which habit, cliché or common practice in your field do you refuse to follow?', required: false },
      ],
    },
    {
      title: 'Part 4 · How you sound and what changes',
      questions: [
        {
          type: 'short', number: '09', title: 'Your brand as a person',
          help: 'If your brand were a person, who would it be like? A wise teacher, a bold rebel, a warm friend, a confident leader? Name a character type or a public figure.',
          required: true,
        },
        { type: 'short', number: '10a', title: 'Your words: always', help: '2 words or styles your brand loves to use.', required: true },
        { type: 'short', number: '10b', title: 'Your words: never', help: '2 words or styles your brand would never use.', required: true },
        { type: 'paragraph', number: '11', title: 'Your signature moment', help: 'Which moment with a client could you make so good that they tell others about it?', required: false },
        { type: 'paragraph', number: '12', title: 'Life after working with you', help: "What has changed for a client once you're done? What can they do now that they couldn't before?", required: true },
        { type: 'paragraph', title: 'Anything else I should know?', required: false },
      ],
    },
  ],
};

function createLeanIntakeForm() {
  const form = FormApp.create(INTAKE.title);
  form.setDescription(INTAKE.description)
    .setConfirmationMessage(INTAKE.confirmation)
    .setProgressBar(true)
    .setAllowResponseEdits(true)
    .setShowLinkToRespondAgain(false);

  INTAKE.parts.forEach((part, i) => {
    if (i > 0) form.addPageBreakItem().setTitle(part.title).setHelpText(part.help || '');
    else form.addSectionHeaderItem().setTitle(part.title).setHelpText(part.help || '');
    part.questions.forEach(q => {
      const title = q.number ? `${q.number} · ${q.title}` : q.title;
      const item = q.type === 'paragraph' ? form.addParagraphTextItem() : form.addTextItem();
      item.setTitle(title).setRequired(!!q.required);
      if (q.help) item.setHelpText(q.help);
    });
  });

  const sheet = SpreadsheetApp.create(`${INTAKE.title} · Responses`);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('Form created.');
  Logger.log('Edit link:  ' + form.getEditUrl());
  Logger.log('Share link: ' + form.getPublishedUrl());
  Logger.log('Responses:  ' + sheet.getUrl());
}
