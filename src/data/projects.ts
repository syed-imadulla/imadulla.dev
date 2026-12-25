export type Kind = 'App' | 'Plugin' | 'Learning';
export type Status = 'Live' | 'In progress' | 'Code only';

export interface ProjectInfo {
  name: string;
  /** The question the project answers. It is also the link into the page from the project before it. */
  question: string;
  page: string;
  /** Leave out when there is no public site. */
  live?: string;
  code: string;
  image: string;
  imageAlt: string;
}

/** A project that also gets a large card on the home page. */
export interface FeaturedProject extends ProjectInfo {
  live: string;
  summary: string;
  facts: [label: string, value: string][];
}

export interface Project {
  name: string;
  summary: string;
  kind: Kind;
  status: Status;
  info: ProjectInfo;
  /** Extra words the search box should match. */
  tech: string;
}

export interface Plugin {
  name: string;
  version: string;
  summary: string;
  install: string;
  worksIn: string;
  logo: string;
  page: string;
}

const GH = 'https://github.com/syed-imadulla';

export const flova: FeaturedProject = {
  name: 'FLOVA',
  question: 'Can I spend today and still pay rent?',
  summary: 'A voice money app for people whose income changes every day.',
  page: '/projects/flova/',
  live: 'https://myflova.vercel.app',
  code: `${GH}/FLOVA`,
  image: '/projects/flova.webp',
  imageAlt: 'FLOVA listening to someone say what they earned and spent',
  facts: [
    ['My part', 'Team lead, backend and AI agents'],
    ['Proof', '16 releases in its first month'],
  ],
};

export const cts: FeaturedProject = {
  name: 'Chaos to Solution',
  question: 'Why did the AI keep repeating itself?',
  summary: 'Gives every hackathon team its own problem, restriction and resource.',
  page: '/projects/chaos-to-solution/',
  live: 'https://cts-beta.vercel.app',
  code: 'https://github.com/safiya-18/Chaos_To_Solution',
  image: '/projects/cts.webp',
  imageAlt: 'Chaos to Solution asking a team to select one of eight themes',
  facts: [
    ['My part', 'The idea, the AI layer and the backend, with Safiya'],
    ['Proof', 'About 63 teams used it at a live event'],
  ],
};

export const tender: FeaturedProject = {
  name: 'Tender Saathi',
  question: 'Which standard does this tender need?',
  summary: 'Finds the Indian Standard that fits a government tender, with evidence.',
  page: '/projects/tender-saathi/',
  live: 'https://tendersaathi.vercel.app',
  code: `${GH}/Tender-saathi`,
  image: '/projects/tender-saathi.webp',
  imageAlt: 'Tender Saathi asking what tender to check',
  facts: [
    ['My part', 'The search, the safety rules and the evaluation'],
    ['Proof', 'Searches 23,510 standards'],
  ],
};

export const praroha: ProjectInfo = {
  name: 'Praroha',
  question: 'Which parts of this story did AI write?',
  page: '/projects/praroha/',
  live: 'https://praroha-ai.vercel.app',
  code: `${GH}/Praroha`,
  image: '/projects/praroha.webp',
  imageAlt: 'A Praroha story world with three parts locked by the writer',
};

export const humanTouch: ProjectInfo = {
  name: 'Human Touch',
  question: 'Did the AI edit change what I meant?',
  page: '/projects/human-touch/',
  live: 'https://myhumantouch.vercel.app/',
  code: `${GH}/Human-Touch`,
  image: '/projects/human-touch-site.webp',
  imageAlt: 'The Human Touch website marking up a draft',
};

export const hackKit: ProjectInfo = {
  name: 'Hack Kit',
  question: 'Will this idea survive the judges?',
  page: '/projects/hack-kit/',
  live: 'https://syed-imadulla.github.io/hack-kit/',
  code: `${GH}/hack-kit`,
  image: '/projects/hack-kit-site.webp',
  imageAlt: 'The Hack Kit website with its install commands',
};

export const gitsync: ProjectInfo = {
  name: 'GitSync',
  question: 'Is the server running what Git says?',
  page: '/projects/gitsync/',
  code: `${GH}/GitSync`,
  image: '/projects/gitsync.webp',
  imageAlt: 'GitSync showing that the running app matches Git',
};

export const saveit: ProjectInfo = {
  name: 'SAVEit',
  question: 'Where was that reel about Docker?',
  page: '/projects/saveit/',
  code: `${GH}/SAVEit`,
  image: '/projects/saveit.webp',
  imageAlt: 'The SAVEit library with sample videos',
};

export const studyflow: ProjectInfo = {
  name: 'StudyFlow AI',
  question: 'What should I study first today?',
  page: '/projects/studyflow-ai/',
  code: `${GH}/StudyFlow-Ai`,
  image: '/projects/studyflow.webp',
  imageAlt: 'The StudyFlow AI dashboard with sample goals',
};

export const pebloTv: ProjectInfo = {
  name: 'Peblo TV',
  question: 'What if publishing crashes halfway?',
  page: '/projects/peblo-tv/',
  code: `${GH}/Content-Management-System`,
  image: '/projects/peblo-tv.webp',
  imageAlt: 'A show page in Peblo TV with placeholder artwork',
};

export const cheatsheets: ProjectInfo = {
  name: 'CheatsheetsHub',
  question: 'How do I write a pointer in C again?',
  page: '/projects/cheatsheetshub/',
  live: 'https://cheatsheetshub.netlify.app/',
  code: `${GH}/CheetsheetsHub`,
  image: '/projects/cheatsheetshub.webp',
  imageAlt: 'CheatsheetsHub with sticky notes for C, C++, Python and JavaScript',
};

/** Each number can be checked at its link. */
export const highlights: { number: string; text: string; href: string }[] = [
  { number: '~63', text: 'teams used my app at a live event', href: '/projects/chaos-to-solution/' },
  { number: '16', text: 'FLOVA releases in one month', href: 'https://github.com/syed-imadulla/FLOVA/releases' },
  { number: '10', text: 'open source pull requests merged', href: '/#experience' },
  { number: '9.40', text: 'CGPA out of 10', href: '/#experience' },
];

const GSSOC_PRS = 'https://github.com/search?q=is%3Apr+author%3Asyed-imadulla+is%3Amerged+label%3Agssoc25&type=pullrequests';

export const experience: { when: string; title: string; text: string; href?: string }[] = [
  { when: 'Nov 2026 to now', title: 'FLOVA', text: 'Led four people at The Big Hack 2.0, a 24-hour hackathon, then took it to a released Android app.', href: flova.page },
  { when: 'Oct to Nov 2026', title: 'IEEE Computer Society student branch', text: 'Built the challenge app for a live college event.', href: cts.page },
  { when: 'Sep to Oct 2026', title: 'Smart India Hackathon', text: 'Built Tender Saathi for problem SIH26108.', href: tender.page },
  { when: 'Jul to Oct 2025', title: 'GirlScript Summer of Code and Hacktoberfest', text: '10 pull requests merged in GSSoC. Super Contributor in Hacktoberfest.', href: GSSOC_PRS },
  { when: '2024 to 2028', title: 'B.E. in Computer Science, SJCIT', text: 'CGPA 9.40 out of 10.' },
];

/** Only tools that a project on this site really uses. Checked against each repository. */
export const stack: { name: string; job: string; tools: { name: string; usedIn: ProjectInfo[] }[] }[] = [
  {
    name: 'Interface',
    job: 'What people see and touch',
    tools: [
      { name: 'React', usedIn: [flova, cts, tender, praroha, saveit, gitsync, pebloTv] },
      { name: 'TypeScript', usedIn: [flova, tender, praroha, saveit, gitsync] },
      { name: 'Tailwind CSS', usedIn: [flova, cts, praroha, saveit, gitsync, studyflow] },
    ],
  },
  {
    name: 'Backend',
    job: 'Rules, APIs and checks',
    tools: [
      { name: 'Node.js', usedIn: [cts, saveit, gitsync, studyflow] },
      { name: 'Express', usedIn: [cts, saveit, gitsync, studyflow] },
      { name: 'Edge Functions', usedIn: [flova] },
      { name: 'Python', usedIn: [tender, praroha, pebloTv, humanTouch, hackKit] },
      { name: 'FastAPI', usedIn: [praroha, pebloTv] },
      { name: 'Flask', usedIn: [tender] },
    ],
  },
  {
    name: 'Data',
    job: 'Where the truth is kept',
    tools: [
      { name: 'PostgreSQL', usedIn: [flova, praroha, pebloTv] },
      { name: 'Supabase', usedIn: [flova, praroha] },
      { name: 'MongoDB', usedIn: [cts, saveit, studyflow] },
      { name: 'SQLite', usedIn: [tender] },
    ],
  },
  {
    name: 'AI',
    job: 'Suggests, never decides alone',
    tools: [
      { name: 'Groq', usedIn: [flova, cts, saveit] },
      { name: 'Gemini', usedIn: [cts, praroha, saveit] },
      { name: 'Whisper', usedIn: [flova, saveit] },
      { name: 'Embeddings', usedIn: [tender] },
      { name: 'AI agents', usedIn: [flova, hackKit] },
    ],
  },
  {
    name: 'Shipping',
    job: 'From my laptop to real users',
    tools: [
      { name: 'Docker', usedIn: [tender, praroha, gitsync, pebloTv] },
      { name: 'GitHub Actions', usedIn: [flova, cts, pebloTv, humanTouch, hackKit] },
      { name: 'Vercel', usedIn: [flova, cts, tender, praroha, humanTouch] },
      { name: 'Azure', usedIn: [praroha] },
      { name: 'Android', usedIn: [flova] },
    ],
  },
];

export const plugins: Plugin[] = [
  {
    name: 'Human Touch',
    version: '2.4.0',
    summary: 'Cuts filler from AI-sounding drafts and keeps your facts and your voice.',
    install: 'npx skills add syed-imadulla/Human-Touch',
    worksIn: 'Works in Claude, ChatGPT, Antigravity and Codex',
    logo: '/projects/human-touch.webp',
    page: humanTouch.page,
  },
  {
    name: 'Hack Kit',
    version: '1.7.0',
    summary: 'A hackathon teammate that puts your idea on trial before the judges do.',
    install: 'npx github:syed-imadulla/hack-kit',
    worksIn: 'Works in Claude, ChatGPT and Antigravity',
    logo: '/projects/hack-kit.webp',
    page: hackKit.page,
  },
];

export const allProjects: Project[] = [
  { name: 'FLOVA', summary: 'Voice-first money companion', kind: 'App', status: 'Live', info: flova, tech: 'typescript react capacitor supabase postgres voice ai android team' },
  { name: 'Chaos to Solution', summary: 'A different challenge for every hackathon team', kind: 'App', status: 'Live', info: cts, tech: 'react node express mongodb groq gemini ai team cts' },
  { name: 'Tender Saathi', summary: 'Indian Standards for tenders', kind: 'App', status: 'Live', info: tender, tech: 'python flask react typescript sqlite search ai' },
  { name: 'Praroha', summary: 'Grows one idea into a story world, by Team Supreme', kind: 'App', status: 'Live', info: praroha, tech: 'python ai gemini storytelling team' },
  { name: 'Human Touch', summary: 'Clear writing in your own voice', kind: 'Plugin', status: 'Live', info: humanTouch, tech: 'python agent skill claude chatgpt writing' },
  { name: 'Hack Kit', summary: 'A teammate for hackathons', kind: 'Plugin', status: 'Live', info: hackKit, tech: 'python agent skill claude chatgpt' },
  { name: 'GitSync', summary: 'Keeps a server matching its Git repository', kind: 'App', status: 'Code only', info: gitsync, tech: 'typescript gitops docker devops' },
  { name: 'SAVEit', summary: 'Turns saved reels into searchable notes', kind: 'App', status: 'In progress', info: saveit, tech: 'typescript ai' },
  { name: 'StudyFlow AI', summary: 'Study planner for students', kind: 'App', status: 'Code only', info: studyflow, tech: 'javascript node express mongodb ai' },
  { name: 'Peblo TV', summary: 'Streaming site with its own content manager', kind: 'App', status: 'Code only', info: pebloTv, tech: 'react fastapi postgresql python cms' },
  { name: 'CheatsheetsHub', summary: 'Programming cheat sheets in one place', kind: 'Learning', status: 'Live', info: cheatsheets, tech: 'html css javascript' },
];
