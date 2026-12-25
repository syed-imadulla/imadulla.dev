import { cheatsheets, cts, flova, gitsync, hackKit, humanTouch, minis, pebloTv, praroha, saveit, studyflow, tender, type ProjectInfo } from './projects';

export interface Decision { title: string; why: string; instead: string; cost: string }

/**
 * Every project page is built from this one shape, so no project gets more
 * room than another. Keep each text to one or two sentences.
 */
export interface CaseStudy {
  project: ProjectInfo;
  /** Needed only when the project has a live link. */
  liveLabel?: string;
  intro: string;
  facts: [label: string, value: string][];
  problem: string;
  flow: { name: string; detail: string; key?: boolean }[];
  whenItFails: string;
  decisions: [Decision, Decision, Decision];
  /** A real bug from the Git history. Small learning projects use wouldChange instead. */
  bug?: { title: string; input: string; before: string; after: string; cause: string; fix: string };
  wouldChange?: [title: string, detail: string][];
  tested: string;
  limit: string;
  people: [name: string, work: string][];
  next: ProjectInfo;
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
  next: praroha,
};

export const prarohaStudy: CaseStudy = {
  project: praroha,
  liveLabel: 'Open Praroha',
  intro: 'Grows one idea into a story world, and shows where every part of it came from.',
  facts: [
    ['My role', 'Architecture and code'],
    ['Team', 'Team Supreme, four people'],
    ['Built for', 'Vedanta Makeathon'],
    ['Stack', 'React, FastAPI, Postgres, Gemini'],
  ],
  problem: 'AI can write a whole world in one go. But then the writer can’t tell which parts are theirs, and changing one idea means starting again.',
  flow: [
    { name: 'Seed', detail: 'one idea' },
    { name: 'Seed DNA', detail: 'what the idea contains' },
    { name: 'Three worlds', detail: 'very different versions' },
    { name: 'You choose', detail: 'and say why', key: true },
    { name: 'Unfold', detail: 'rules, people and scenes' },
    { name: 'Trace', detail: 'where each part came from' },
  ],
  whenItFails: 'If an AI service fails, the app shows the error and a retry button. It never shows a sample result as if it were real.',
  decisions: [
    {
      title: 'Nothing grows before a choice',
      why: 'The app offers three worlds and waits. The choice and the reason are saved, and everything after builds on them.',
      instead: 'Generating the full world at once',
      cost: 'One more step before the exciting part.',
    },
    {
      title: 'Every part keeps its origin',
      why: 'Characters, places and scenes are nodes in a graph. Each one is marked as from your idea, your choice, or added by AI.',
      instead: 'Saving one long block of text',
      cost: 'Every new feature has to record its links too.',
    },
    {
      title: 'Locked parts stay locked',
      why: 'A writer can lock the theme or the main conflict. Regenerating a locked part is blocked until the writer unlocks it.',
      instead: 'Only asking the AI not to change it',
      cost: 'More checks before every regeneration.',
    },
  ],
  bug: {
    title: 'It generated the worlds twice',
    input: 'Open the “3 Worlds” step',
    before: 'Two sets requested at the same time',
    after: 'One set',
    cause: 'The page could run its start-up code again before the “generating” flag was set.',
    fix: 'The page now remembers that it has started, and the store refuses a second request while one is running.',
  },
  tested: 'More than 360 backend tests, plus browser tests of the full journey.',
  limit: 'Images and voices come from outside services, so their speed and limits are not in our control.',
  people: [
    ['Sandhya C', 'Ideation, engineering decisions and bug fixes. Co-author on GitHub'],
    ['Thriveni S A', 'Ideation, engineering decisions and bug fixes. Co-author on GitHub'],
    ['Teja J', 'Ideation, engineering decisions and bug fixes. Co-author on GitHub'],
    ['Syed Imadulla', 'Architecture, backend, web app and deployment'],
  ],
  next: humanTouch,
};

export const humanTouchStudy: CaseStudy = {
  project: humanTouch,
  liveLabel: 'Try the scanner',
  intro: 'Edits a draft without changing what it claims, then checks its own work.',
  facts: [
    ['My role', 'Solo'],
    ['Type', 'Plugin for AI assistants'],
    ['Proof', 'Tested against plain AI on 15 drafts'],
    ['Stack', 'Python, no dependencies'],
  ],
  problem: 'Ask AI to polish a paper and “may improve” becomes “significantly improves”. The sentence sounds better, but the claim is now false, and the author may not notice.',
  flow: [
    { name: 'Scan', detail: 'find filler and stock phrases' },
    { name: 'Protect', detail: 'numbers, citations, doubts' },
    { name: 'Ask', detail: 'if a detail is missing' },
    { name: 'Edit', detail: 'in the author’s voice' },
    { name: 'Compare', detail: 'old and new, by code', key: true },
    { name: 'Report', detail: 'every change and why' },
  ],
  whenItFails: 'If a fact is missing, it asks the author. It never fills the gap itself.',
  decisions: [
    {
      title: 'Code checks the AI',
      why: 'A Python script compares both versions for changed numbers, lost doubts, swapped names and different units.',
      instead: 'Asking the same AI if its edit was good',
      cost: 'A clean report lowers the risk, but doesn’t prove nothing changed.',
    },
    {
      title: 'Tested on human writing too',
      why: 'I ran the scanner on 1,430 research abstracts from before ChatGPT. It flagged 19% at first. I tuned it down to 10.8%.',
      instead: 'Testing only on AI text',
      cost: 'I tuned it on those same abstracts, so the real rate may be higher.',
    },
    {
      title: 'No promises about AI detectors',
      why: 'It is an editor, not a disguise. It never adds fake mistakes, and it writes an AI-use statement for the author.',
      instead: 'Selling a “0% AI” score',
      cost: 'People looking for that will go elsewhere.',
    },
  ],
  bug: {
    title: 'It wrote notes inside the text',
    input: 'A draft with a missing detail',
    before: '“[N benchmarks, named]” left in the paragraph',
    after: 'A question, kept outside the text',
    cause: 'My own examples in the instructions showed notes inside the text, and the AI copied them.',
    fix: 'I rewrote the examples and made the checker flag any note left in the text.',
  },
  tested: '122 automated tests. Blind AI judges preferred it over plain AI in 22 of 30 comparisons.',
  limit: '15 drafts is a small test, and the later fixes haven’t been measured again.',
  people: [['Syed Imadulla', 'Everything: rules, checker, benchmark, website and releases']],
  next: hackKit,
};

export const hackKitStudy: CaseStudy = {
  project: hackKit,
  liveLabel: 'Open Hack Kit',
  intro: 'Takes a hackathon team from problem statement to pitch, and puts the idea on trial first.',
  facts: [
    ['My role', 'Solo'],
    ['Type', 'Plugin for AI assistants'],
    ['Proof', 'Every release tried on a full mock project'],
    ['Stack', 'Python, Markdown, agents'],
  ],
  problem: 'Teams often build the first idea they like. Ask AI about it and it usually agrees, so the weak spot shows up in front of the judges.',
  flow: [
    { name: 'Decode', detail: 'the real problem and user' },
    { name: 'Ideas', detail: 'several directions' },
    { name: 'Evidence', detail: 'each claim gets a label' },
    { name: 'Two lawyers', detail: 'for and against' },
    { name: 'Jury', detail: 'separate AI runs vote', key: true },
    { name: 'Verdict', detail: 'counted by a script' },
  ],
  whenItFails: 'If too few jurors give a valid vote, or too many lack evidence, the verdict is “inconclusive”. It never guesses a pass.',
  decisions: [
    {
      title: 'Jurors can’t see each other',
      why: 'Each juror is a separate AI run with its own role, like the user or the sceptic. They read only the case file.',
      instead: 'One AI playing the whole jury',
      cost: 'A full trial takes about 15 AI runs, so it asks before starting.',
    },
    {
      title: 'A script counts the votes',
      why: 'A pass needs 75% of all votes. If a make-or-break guess is still untested, a pass becomes “revise”.',
      instead: 'Letting the AI write the verdict',
      cost: 'Fixed rules can be too strict for an unusual idea.',
    },
    {
      title: 'Guesses are marked as guesses',
      why: 'Each claim is labelled checked, from the team, AI’s guess or unknown. A confident AI answer never counts as proof.',
      instead: 'Treating all text as fact',
      cost: 'Teams have to go and check things.',
    },
  ],
  bug: {
    title: 'A fake jury agreed with everything',
    input: 'The same project, judged two ways',
    before: 'Passed 12 to 0',
    after: 'Failed 0 to 7',
    cause: 'In that example one AI had written all twelve votes in one go, so nobody really disagreed.',
    fix: 'I ran the prototype and used separate jurors. They found real bugs, including a card that could be used 20 times a month.',
  },
  tested: '151 automated tests, and mock hackathon runs with every juror as a separate AI run.',
  limit: 'Jurors are simulated. They show what to test next, but don’t replace talking to real people.',
  people: [['Syed Imadulla', 'Everything: the flow, the trial rules, scripts, website and releases']],
  next: gitsync,
};

export const gitsyncStudy: CaseStudy = {
  project: gitsync,
  intro: 'Keeps a running app the same as its Git repository, and repairs it when it isn’t.',
  facts: [
    ['My role', 'Solo'],
    ['Type', 'College project'],
    ['Proof', 'Rolls back real Docker containers'],
    ['Stack', 'TypeScript, Express, React, Docker'],
  ],
  problem: 'Someone changes a server by hand and nobody writes it down. Now Git says one thing and the server runs another. Large tools solve this, but they hide how it works.',
  flow: [
    { name: 'Git commit', detail: 'the wanted version' },
    { name: 'Validate', detail: 'only allowed settings' },
    { name: 'Compare', detail: 'wanted and running' },
    { name: 'Deploy', detail: 'Docker Compose' },
    { name: 'Verify', detail: 'ask the app its version', key: true },
    { name: 'Watch', detail: 'repair if it drifts' },
  ],
  whenItFails: 'It tries to repair the app twice, then stops and shows the error, so a broken version can’t restart forever.',
  decisions: [
    {
      title: 'Running isn’t enough',
      why: 'A deployment succeeds only when the container is healthy and the app itself reports the right version.',
      instead: 'Trusting that the command finished',
      cost: 'The app must have a version address.',
    },
    {
      title: 'Roll back by pinning a commit',
      why: 'It pins the older commit and deploys that. Git history stays the same, and no write access is needed.',
      instead: 'Pushing a revert to the repository',
      cost: 'Someone must unpin it to get new updates.',
    },
    {
      title: 'Demo mode never pretends',
      why: 'Simulation and real mode are separate. If Docker is missing, real mode shows an error.',
      instead: 'Quietly switching to the simulator',
      cost: 'Real mode needs more setup.',
    },
  ],
  bug: {
    title: 'Rollback only changed the screen',
    input: 'Roll back in real mode',
    before: 'The simulator handled it',
    after: 'The container went from 2.0.0 to 1.0.0',
    cause: 'The rollback route always called the simulator, whichever mode was on.',
    fix: 'The route now checks the mode, and real rollback finishes only after Docker is verified.',
  },
  tested: '29 automated tests, and a real rollback checked on a running container.',
  limit: 'It manages one app with one user, and hasn’t been tested with a repository hosted on GitHub.',
  people: [['Syed Imadulla', 'Everything: controller, Docker and Git services, dashboard']],
  next: saveit,
};

export const saveitStudy: CaseStudy = {
  project: saveit,
  intro: 'Turns saved reels and shorts into notes you can search.',
  facts: [
    ['My role', 'Solo'],
    ['Stage', '5 of 7 phases done'],
    ['Proof', '8 links tested before building'],
    ['Stack', 'React, Express, MongoDB, Whisper, Gemini'],
  ],
  problem: 'We save useful videos and never find them again. The platforms also block a lot of their content, so an app that claims to “analyse” every video is probably making some of it up.',
  flow: [
    { name: 'Paste link', detail: 'checked and cleaned' },
    { name: 'Save first', detail: 'before any AI', key: true },
    { name: 'Collect', detail: 'title, captions' },
    { name: 'Listen and read', detail: 'speech and screen text' },
    { name: 'Notes', detail: 'points linked to evidence' },
    { name: 'Search', detail: 'words, tags, tools' },
  ],
  whenItFails: 'The link is already saved, so nothing is lost. The note says what could be read and why the rest couldn’t.',
  decisions: [
    {
      title: 'Seven honest labels',
      why: 'A note can say “full”, “partial” or “title only”. The reader always knows how much was really analysed.',
      instead: 'Just “done” or “failed”',
      cost: 'Every step has to report exactly what it got.',
    },
    {
      title: 'Points link to evidence',
      why: 'Each point is matched to the speech or screen text it came from, with the time. No match means no link.',
      instead: 'Trusting the AI summary',
      cost: 'It matches words, so a heavily reworded point may lose its link.',
    },
    {
      title: 'Links are treated as unsafe',
      why: 'Only YouTube and Instagram are allowed. Addresses that point inside the server’s own network are blocked.',
      instead: 'Opening any link a user pastes',
      cost: 'Other platforms need to be added one by one.',
    },
  ],
  bug: {
    title: 'Captions existed but arrived empty',
    input: 'A Short with 18 caption tracks',
    before: 'Success reply, zero bytes of text',
    after: 'Saved as “title only”, with the reason',
    cause: 'YouTube’s caption links need a signed browser session, but the server still answers “OK”.',
    fix: 'The app checks the text, not only the reply code. It doesn’t try to get around the platform.',
  },
  tested: '175 automated tests, and a check of 8 real and blocked links before I wrote the main code.',
  limit: 'Instagram hides reels behind a login, so many are saved with only the link.',
  people: [['Syed Imadulla', 'Everything: server, analysis steps, search and web app']],
  next: studyflow,
};

export const studyflowStudy: CaseStudy = {
  project: studyflow,
  intro: 'Connects goals, a planner and a focus timer, so a student sees what to do next.',
  facts: [
    ['My role', 'Solo'],
    ['Built', 'June to August 2026'],
    ['Proof', 'Over 200 automated tests'],
    ['Stack', 'Node.js, Express, MongoDB, JavaScript'],
  ],
  problem: 'Students keep goals in one app and a timetable in another. Finish something in one and the other still says it’s due, so neither can be trusted.',
  flow: [
    { name: 'Goal', detail: 'with small steps' },
    { name: 'Planner', detail: 'a step gets a time' },
    { name: 'Sync service', detail: 'updates both together', key: true },
    { name: 'Focus', detail: 'timer for that step' },
    { name: 'Deadline rules', detail: 'overdue, today, later' },
    { name: 'Next goal', detail: 'one suggestion' },
  ],
  whenItFails: 'If the goal can’t be updated, the planner change is undone, so the two never disagree.',
  decisions: [
    {
      title: 'Store facts, work out the rest',
      why: 'The database keeps the deadline and finish time. “Overdue” or “due today” is worked out on every request, so it can’t go stale there.',
      instead: 'Saving “overdue” as a field',
      cost: 'A little more work on each request.',
    },
    {
      title: 'One place decides what’s next',
      why: 'The server picks the most urgent goal in one pass. Every screen shows the same answer.',
      instead: 'Each screen sorting goals itself',
      cost: 'Screens can’t decide anything while offline.',
    },
    {
      title: 'One service crosses the border',
      why: 'The planner never edits a goal directly. Every change goes through one sync service with clear rules.',
      instead: 'Letting each part edit the other',
      cost: 'Undo steps are written by hand, not by the database.',
    },
  ],
  bug: {
    title: 'Yesterday’s deadline stayed on screen',
    input: 'Leave the tab open overnight',
    before: 'Still shows “tomorrow”',
    after: 'Shows “today”',
    cause: 'The page kept the answer it received the day before.',
    fix: 'When the tab opens again, it asks the server for new data if the day changed or 15 minutes passed.',
  },
  tested: 'Over 200 tests, including undo steps and two changes made at the same moment.',
  limit: 'There is no live demo, and the AI coach needs a separate service that isn’t in this repository.',
  people: [['Syed Imadulla', 'Everything: API, sync rules, tests and interface']],
  next: pebloTv,
};

export const pebloTvStudy: CaseStudy = {
  project: pebloTv,
  intro: 'A small streaming site with its own editor, built so viewers never see a half-published catalogue.',
  facts: [
    ['My role', 'Solo'],
    ['Built for', 'Peblo platform engineer challenge'],
    ['Proof', '82 records published, 3 bad ones blocked'],
    ['Stack', 'FastAPI, PostgreSQL, React, Docker, Nginx'],
  ],
  problem: 'Editors change shows all day while people are watching. One missing image or a crash during publishing shouldn’t break the site for everyone.',
  flow: [
    { name: 'Editor', detail: 'adds shows and episodes' },
    { name: 'PostgreSQL', detail: 'drafts and roles' },
    { name: 'Check', detail: 'artwork, length, section' },
    { name: 'Build', detail: 'whole catalogue in memory' },
    { name: 'Swap', detail: 'rename one file', key: true },
    { name: 'Viewer', detail: 'reads only that file' },
  ],
  whenItFails: 'If publishing stops halfway, only a temporary file is left behind. Viewers keep the last good catalogue.',
  decisions: [
    {
      title: 'Swap the file in one move',
      why: 'The new catalogue is written to a temporary file, then renamed. Viewers get the old one or the new one, never half of each.',
      instead: 'Writing over the live file',
      cost: 'The rename trick needs a different version for cloud storage.',
    },
    {
      title: 'Viewers never touch the database',
      why: 'The viewer reads one prepared file, so a crowd of viewers can’t slow down the editors.',
      instead: 'A database query for every visit',
      cost: 'Changes appear only after someone publishes.',
    },
    {
      title: 'One bad episode doesn’t stop the rest',
      why: 'Each record is checked alone. Bad ones are left out and listed with a reason the editor can act on.',
      instead: 'Cancelling the whole publish',
      cost: 'An episode can be missing until someone reads the report.',
    },
  ],
  bug: {
    title: 'The site’s own files went to the wrong place',
    input: '/assets/ in the Docker version',
    before: 'Every request sent to the API',
    after: 'Site files first, then the API',
    cause: 'The site’s scripts and the show artwork shared the same address, and Nginx sent both to the API.',
    fix: 'Nginx now looks for the file locally, and asks the API only when it isn’t there.',
  },
  tested: '28 backend and 8 viewer tests. One of them publishes twice and expects identical files.',
  limit: 'It isn’t hosted online, and search reads the whole file, so it suits about 1,000 shows.',
  people: [['Syed Imadulla', 'Everything: API, editor, viewer and Docker setup']],
  next: minis,
};

export const minisStudy: CaseStudy = {
  project: minis,
  liveLabel: 'Open Minis',
  intro: 'A counter, a calculator and a to-do board, made with plain JavaScript to learn how pages work.',
  facts: [
    ['My role', 'Solo'],
    ['Type', 'Learning project'],
    ['Built', 'April to August 2026'],
    ['Stack', 'HTML, CSS, JavaScript, jQuery UI'],
  ],
  problem: 'A framework hides how clicks, dragging and timers really work. These small apps handle them directly, so nothing is hidden.',
  flow: [
    { name: 'Add a task', detail: 'name, priority, deadline' },
    { name: 'Timer', detail: 'one for each deadline' },
    { name: 'Drag', detail: 'between columns' },
    { name: 'Rules', detail: 'done or overdue', key: true },
    { name: 'Clean up', detail: 'stop its timer' },
    { name: 'Counts', detail: 'update the numbers' },
  ],
  whenItFails: 'If the confetti library doesn’t load, the task still completes.',
  decisions: [
    {
      title: 'Every timer is tracked',
      why: 'Each task’s timer is stored by its ID and stopped when the task is finished, deleted or overdue.',
      instead: 'Starting timers and forgetting them',
      cost: 'Each way a task can end needs its own clean-up.',
    },
    {
      title: 'Finished means finished',
      why: 'A completed task can’t be dragged again, so it can’t be counted twice.',
      instead: 'Letting any card move anywhere',
      cost: 'You can’t undo a task dropped by mistake.',
    },
    {
      title: 'Built for touch as well',
      why: 'Dragging works on phones too, through a small add-on for jQuery UI.',
      instead: 'Mouse only',
      cost: 'Three extra libraries for one page.',
    },
  ],
  wouldChange: [
    ['Save the tasks', 'They live only on the page, so a refresh clears the board.'],
    ['Replace eval', 'The calculator runs its text as code. A small parser would be safer.'],
  ],
  tested: 'By hand. There are no automated tests yet.',
  limit: 'The Notes app on the home page isn’t built yet.',
  people: [['Syed Imadulla', 'Design and code']],
  next: cheatsheets,
};

export const cheatsheetsStudy: CaseStudy = {
  project: cheatsheets,
  liveLabel: 'Open CheatsheetsHub',
  intro: 'Short notes for C, C++ and Git, laid out like sticky notes. One of my first websites.',
  facts: [
    ['My role', 'Solo'],
    ['Type', 'Learning project'],
    ['Built', 'August to November 2025'],
    ['Stack', 'HTML, CSS, JavaScript, Firebase'],
  ],
  problem: 'Syntax for C, C++ and Git is easy to forget and slow to search for. Here each topic is one small note that is quick to find and easy to print.',
  flow: [
    { name: 'Home', detail: 'pick a language' },
    { name: 'Sheet', detail: 'one page for each', key: true },
    { name: 'Notes', detail: 'one topic, one example' },
    { name: 'Print', detail: 'its own page layout' },
    { name: 'Sign in', detail: 'optional' },
  ],
  whenItFails: 'The sheets are plain pages, so they still open if the sign-in service is down.',
  decisions: [
    {
      title: 'Plain pages, no build step',
      why: 'Each sheet is one HTML file. It opens fast and was easy to publish while I was learning.',
      instead: 'Starting with a framework',
      cost: 'The menu is copied into every page.',
    },
    {
      title: 'Designed for paper too',
      why: 'Print rules remove the tilt and set the layout for portrait and landscape.',
      instead: 'Printing the screen as it is',
      cost: 'Two layouts to keep working.',
    },
    {
      title: 'Firebase handles passwords',
      why: 'Google runs the sign-in, so I never store a password myself.',
      instead: 'Writing my own login',
      cost: 'Sign-in depends on an outside service.',
    },
  ],
  wouldChange: [
    ['Fix the phone view first', 'The pages are missing the tag that fits them to a phone screen.'],
    ['Keep notes as data', 'One template could then build every sheet, and the menu would live in one place.'],
  ],
  tested: 'By hand. There are no automated tests yet.',
  limit: 'The Python and JavaScript links have no sheet yet.',
  people: [['Syed Imadulla', 'Content, design and code']],
  next: flova,
};
