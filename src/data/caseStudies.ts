import { cts, flova, tender, type FeaturedProject } from './projects';

export interface Decision { title: string; why: string; instead: string; cost: string }

/**
 * Every project page is built from this one shape, so no project gets more
 * room than another. Keep each text to one or two sentences.
 */
export interface CaseStudy {
  project: FeaturedProject;
  liveLabel: string;
  intro: string;
  facts: [label: string, value: string][];
  problem: string;
  flow: { name: string; detail: string; key?: boolean }[];
  whenItFails: string;
  decisions: [Decision, Decision, Decision];
  bug: { title: string; input: string; before: string; after: string; cause: string; fix: string };
  tested: string;
  limit: string;
  people: [name: string, work: string][];
  next: FeaturedProject;
}

export const flovaStudy: CaseStudy = {
  project: flova,
  liveLabel: 'Open FLOVA',
  intro: 'Tells people with irregular income what is safe to spend today. They just speak.',
  facts: [
    ['My role', 'Team lead, backend and AI'],
    ['Team', 'Four people'],
    ['Proof', '16 releases in the first month'],
    ['Stack', 'React, TypeScript, Supabase, Groq, Capacitor'],
  ],
  problem: 'A mechanic earns ₹1,500 one day and nothing the next, and some of the cash he holds belongs to customers. Monthly budgets don’t fit him. One wrong number can cost him the rent, so AI can’t be trusted with the maths.',
  flow: [
    { name: 'Speak', detail: 'or a bill photo' },
    { name: 'Whisper', detail: 'speech to text' },
    { name: 'Extract', detail: 'model returns a JSON draft' },
    { name: 'You confirm', detail: 'nothing saved before this', key: true },
    { name: 'Postgres', detail: 'row-level security' },
    { name: 'Money engine', detail: 'today’s safe limit' },
  ],
  whenItFails: 'If a model is down or retired, the server tries the next one. If none answers, FLOVA replies from the stored facts without AI.',
  decisions: [
    {
      title: 'The model never calculates',
      why: 'It only returns a draft. Balances come from a plain TypeScript engine that counts in whole paise, so the same entries always give the same answer.',
      instead: 'Asking the model “how much is left?”',
      cost: 'Every new kind of money question needs its own code and tests.',
    },
    {
      title: 'Five read-only agents, one writer',
      why: 'A router picks the agents. They return labelled facts, and one model turns those into a sentence. A rupee amount that isn’t in the facts rejects the answer.',
      instead: 'One big prompt holding all the user’s data',
      cost: 'The router uses keywords, so an unusual question gets a general overview.',
    },
    {
      title: 'Privacy lives in the database',
      why: 'Postgres checks the owner of every row. Each entry also carries its own ID, so a retry on a bad network can’t save it twice.',
      instead: 'Checking the user in app code',
      cost: 'Every table needs its own policies and tests.',
    },
  ],
  bug: {
    title: 'It saved ₹2,000 that nobody said',
    input: '“I spent all the borrowed money” (said in Hindi)',
    before: 'Saved a ₹2,000 expense',
    after: 'Asks “How much?”',
    cause: 'The model filled in a missing amount, and the app trusted it.',
    fix: 'The app now reads the amounts from the spoken words itself, including Hindi ones like “dedh sau” (150), and drops any amount the person didn’t say.',
  },
  tested: '990 automated checks run on every push. 269 of them test the database rules.',
  limit: 'Speech accuracy isn’t measured for each language yet.',
  people: [
    ['Atharva G Joshi', 'First money engine, forecast and AI data rules'],
    ['Supriya B', 'Landing page and the first seven app screens'],
    ['Uday M Nalbhalwar', 'First voice screen and WISH savings goals'],
    ['Syed Imadulla', 'Idea, backend, agents, voice flow and Android releases'],
  ],
  next: cts,
};

export const ctsStudy: CaseStudy = {
  project: cts,
  liveLabel: 'Open the app',
  intro: 'Gave about 63 hackathon teams a different challenge each, during a live event.',
  facts: [
    ['My role', 'Idea, AI layer and backend'],
    ['Team', 'Two people'],
    ['Proof', 'Used live by about 63 teams'],
    ['Stack', 'React, Node.js, MongoDB, Groq, Gemini'],
  ],
  problem: 'Every team needed its own problem, restriction and resource. They had to be about equally hard and never repeat, and a hall full of students couldn’t wait for a slow or broken AI.',
  flow: [
    { name: 'Team', detail: 'name and theme' },
    { name: 'Context', detail: 'examples and past titles' },
    { name: 'AI writes', detail: 'Groq, then Gemini' },
    { name: 'Checks', detail: 'format, rules and links' },
    { name: 'Similarity', detail: 'too close, try again', key: true },
    { name: 'MongoDB', detail: 'one copy per event' },
  ],
  whenItFails: 'If Groq fails, Gemini takes over. If both fail, the team gets a challenge already stored on the server.',
  decisions: [
    {
      title: 'Score similarity, then retry',
      why: 'Each challenge is compared with earlier ones: half on the problem, a quarter on the restriction, a quarter on the resource. If it is too close, the AI writes another, up to three more times.',
      instead: 'Only telling the AI to “be different”',
      cost: 'It compares wording, so the same idea in new words can slip through.',
    },
    {
      title: 'The database settles races',
      why: 'Two teams can submit in the same second. A unique index on event and challenge rejects the second copy, and the server makes a new one.',
      instead: 'Checking first, then saving',
      cost: 'A clash costs one more AI call.',
    },
    {
      title: 'The last fallback needs no AI',
      why: 'After two providers, the app uses challenges stored on the server. An outage lowers variety, but it doesn’t stop the event.',
      instead: 'Retrying one provider until it answers',
      cost: 'Someone has to prepare those challenges before the event.',
    },
  ],
  bug: {
    title: 'The checker blocked good challenges',
    input: '“No backend servers, database connections, or paid APIs are permitted”',
    before: 'Rejected for “paid APIs”',
    after: 'Accepted',
    cause: 'It searched for banned phrases without reading the words around them, so only stored challenges came through.',
    fix: 'It now reads 120 characters before the phrase and 80 after, and understands words like “no”, “without” and “prohibited”.',
  },
  tested: '299 backend and 74 front-end tests passed on that fix. About 63 teams used the app at the event.',
  limit: '“Same level” comes from shared rules. We didn’t measure how hard each team found its challenge.',
  people: [
    ['Safiya', 'First backend and AI generation, front end and event guide'],
    ['Syed Imadulla', 'Idea and format, similarity and link checks, teams and timer'],
  ],
  next: tender,
};

export const tenderStudy: CaseStudy = {
  project: tender,
  liveLabel: 'Try it',
  intro: 'Finds the Indian Standard a government tender needs, and shows how strong the evidence is.',
  facts: [
    ['My role', 'Search, safety rules and evaluation'],
    ['Built for', 'Smart India Hackathon, SIH26108'],
    ['Proof', 'Searches 23,510 standards'],
    ['Stack', 'Python, Flask, SQLite, embeddings, React'],
  ],
  problem: 'An officer has to name the right standard for every item in a tender. A wrong or withdrawn one can end up in a real contract, and a chatbot can invent a number that doesn’t exist.',
  flow: [
    { name: 'Tender', detail: 'PDF, photo or text' },
    { name: 'Split', detail: 'technical or payment terms' },
    { name: 'Search', detail: 'exact words and meaning' },
    { name: 'Safety rules', detail: 'heat, pressure, status', key: true },
    { name: 'Evidence', detail: 'clause, title or none' },
    { name: 'Officer', detail: 'accepts, edits or rejects' },
  ],
  whenItFails: 'If details are missing, it asks for them. If only the title matches, it marks the result for human review.',
  decisions: [
    {
      title: 'It picks, it never invents',
      why: 'Every suggestion comes from a local catalogue of 35,208 real records, not from a model’s memory. It also runs without internet.',
      instead: 'Asking a chatbot for the standard',
      cost: 'If a standard isn’t in the catalogue, it can’t be found.',
    },
    {
      title: 'Rules can overrule the search',
      why: 'Fixed checks compare material, heat, pressure and status. PVC pipe for steam at 220 °C is rejected, even when the words match.',
      instead: 'Trusting the top search result',
      cost: 'It is over-careful. Only 1 of its 7 “unclear” flags in testing was right.',
    },
    {
      title: 'I measured five search setups',
      why: 'On 20 cases, keyword search alone matched the full pipeline at about 90%, in 236 ms instead of 806. I kept search by meaning for tenders that use different words.',
      instead: 'Assuming more AI is better',
      cost: 'Slower answers, for a gain that 20 cases can’t prove.',
    },
  ],
  bug: {
    title: 'It mixed up two parts of one standard',
    input: 'IS 1239 Part 1',
    before: 'Matched Part 2, a different document',
    after: 'Matches Part 1',
    cause: 'The lookup searched for “1239” anywhere in the number and took the first row it found.',
    fix: 'It now splits the number into standard and part, and matches both.',
  },
  tested: '831 automated tests, 20 tender cases and 5 trick cases. None of the 5 got a wrong recommendation.',
  limit: 'No outside expert has checked the test answers, and full clause text covers only 13 standards.',
  people: [
    ['Syed Imadulla', 'Document reading, search, safety rules, evaluation and the web app'],
  ],
  next: flova,
};
