export type Kind = 'App' | 'Plugin';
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
  proof: string;
}

export interface Project {
  name: string;
  summary: string;
  kind: Kind;
  status: Status;
  info: ProjectInfo;
  /** The one thing worth remembering. Every number is also on the project page. */
  result: string;
  /** Extra words the search box should match. */
  tech: string;
}

export interface Plugin {
  name: string;
  version: string;
  summary: string;
  install: string;
  worksIn: string;
  icon: 'pen' | 'seal';
  page: string;
  code: string;
}

const GH = 'https://github.com/syed-imadulla';

export const flova: FeaturedProject = {
  name: 'FLOVA',
  question: 'Can I spend today and still pay rent?',
  summary: 'Tell it what you earned and spent. It tells you what’s safe to spend today.',
  page: '/projects/flova/',
  live: 'https://myflova.vercel.app',
  code: `${GH}/FLOVA`,
  image: '/projects/flova.webp',
  imageAlt: 'FLOVA listening to someone say what they earned and spent',
  proof: '16 releases in its first month',
};

export const cts: FeaturedProject = {
  name: 'Chaos to Solution',
  question: 'Why did the AI keep repeating itself?',
  summary: 'Gives every hackathon team its own problem, with one restriction and one resource.',
  page: '/projects/chaos-to-solution/',
  live: 'https://cts-beta.vercel.app',
  code: 'https://github.com/safiya-18/Chaos_To_Solution',
  image: '/projects/cts.webp',
  imageAlt: 'Chaos to Solution asking a team to select one of eight themes',
  proof: 'About 63 teams used it at an event',
};

export const tender: FeaturedProject = {
  name: 'Tender Saathi',
  question: 'Which standard does this tender need?',
  summary: 'Finds the Indian Standard a government tender needs, and shows the evidence for it.',
  page: '/projects/tender-saathi/',
  live: 'https://tendersaathi.vercel.app',
  code: `${GH}/Tender-saathi`,
  image: '/projects/tender-saathi.webp',
  imageAlt: 'Tender Saathi asking what tender to check',
  proof: 'Searches 23,510 standards',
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

const GSSOC_PRS = 'https://github.com/search?q=is%3Apr+author%3Asyed-imadulla+is%3Amerged+label%3Agssoc25&type=pullrequests';

/** Newest first. Each result can be checked at its link. */
export const experience: { event: string; role: string; when: string; text: string; result: string; href: string }[] = [
  { event: 'The Big Hack 2.0', role: 'Team lead', when: 'Nov 2026 to now', text: 'Led our team of four for 24 hours to build FLOVA. I kept working on it after the event.', result: '16 releases in a month', href: flova.page },
  { event: 'IEEE Computer Society', role: 'Idea and backend', when: 'Oct to Nov 2026', text: 'Built the app that gave each team its challenge at our student branch’s event.', result: 'Used by ~63 teams', href: cts.page },
  { event: 'Smart India Hackathon', role: 'Search and testing', when: 'Sep to Oct 2026', text: 'Built Tender Saathi, which finds the right standard for a tender.', result: '23,510 standards searchable', href: tender.page },
  { event: 'GirlScript Summer of Code', role: 'Contributor', when: 'Jul to Oct 2025', text: 'Fixed the UI in two projects. I was also a Super Contributor in Hacktoberfest.', result: '10 pull requests merged', href: GSSOC_PRS },
];

/** Only tools that a project on this site really uses. The label is what fits on the disk. */
export const stack: { name: string; job: string; label: [string, string]; tools: { name: string; usedIn: ProjectInfo[] }[] }[] = [
  {
    name: 'Interface',
    job: 'What people see and touch.',
    label: ['React, TypeScript', 'Tailwind CSS'],
    tools: [
      { name: 'React', usedIn: [flova, cts] },
      { name: 'TypeScript', usedIn: [flova, tender] },
      { name: 'Tailwind CSS', usedIn: [flova, cts] },
    ],
  },
  {
    name: 'AI',
    job: 'It suggests. My code has the last word.',
    label: ['Groq, Gemini', 'Whisper, agents'],
    tools: [
      { name: 'Groq', usedIn: [flova, cts] },
      { name: 'Gemini', usedIn: [cts, praroha] },
      { name: 'Whisper', usedIn: [flova, saveit] },
      { name: 'Embeddings', usedIn: [tender] },
      { name: 'AI agents', usedIn: [flova, hackKit] },
    ],
  },
  {
    name: 'Backend',
    job: 'The rules and checks you don’t see.',
    label: ['Node.js, Express', 'Python, FastAPI'],
    tools: [
      { name: 'Node.js', usedIn: [cts, saveit] },
      { name: 'Express', usedIn: [cts, saveit] },
      { name: 'Python', usedIn: [tender, praroha] },
      { name: 'FastAPI', usedIn: [praroha, pebloTv] },
      { name: 'Edge Functions', usedIn: [flova] },
    ],
  },
  {
    name: 'Data',
    job: 'Where everything is saved.',
    label: ['PostgreSQL', 'MongoDB, SQLite'],
    tools: [
      { name: 'PostgreSQL', usedIn: [flova, praroha] },
      { name: 'Supabase', usedIn: [flova, praroha] },
      { name: 'MongoDB', usedIn: [cts, saveit] },
      { name: 'SQLite', usedIn: [tender] },
    ],
  },
  {
    name: 'Shipping',
    job: 'How it gets from my laptop to you.',
    label: ['Docker, Vercel', 'GitHub Actions'],
    tools: [
      { name: 'Docker', usedIn: [tender, praroha] },
      { name: 'GitHub Actions', usedIn: [flova, cts] },
      { name: 'Vercel', usedIn: [flova, cts] },
      { name: 'Azure', usedIn: [praroha] },
      { name: 'Android', usedIn: [flova] },
    ],
  },
];

export const plugins: Plugin[] = [
  {
    name: 'Human Touch',
    version: '2.4.0',
    summary: 'Cleans up drafts and keeps your facts. AI judges preferred it to plain AI in 22 of 30 blind tests.',
    install: 'npx skills add syed-imadulla/Human-Touch',
    worksIn: 'Works in Claude, ChatGPT, Antigravity and Codex',
    icon: 'pen',
    page: humanTouch.page,
    code: humanTouch.code,
  },
  {
    name: 'Hack Kit',
    version: '1.7.0',
    summary: 'Finds the weak spots in your hackathon idea before the judges do. It caught real bugs in a mock project.',
    install: 'npx github:syed-imadulla/hack-kit',
    worksIn: 'Works in Claude, ChatGPT and Antigravity',
    icon: 'seal',
    page: hackKit.page,
    code: hackKit.code,
  },
];

export const allProjects: Project[] = [
  { name: 'FLOVA', summary: 'Tells you what’s safe to spend today', kind: 'App', status: 'Live', info: flova, result: '16 releases in its first month', tech: 'typescript react capacitor supabase postgres voice ai android team' },
  { name: 'Chaos to Solution', summary: 'A different challenge for every hackathon team', kind: 'App', status: 'Live', info: cts, result: 'About 63 teams used it', tech: 'react node express mongodb groq gemini ai team cts' },
  { name: 'Tender Saathi', summary: 'Finds the right standard for a tender', kind: 'App', status: 'Live', info: tender, result: '23,510 standards searchable', tech: 'python flask react typescript sqlite search ai' },
  { name: 'Praroha', summary: 'Grows one idea into a story world, by Team Supreme', kind: 'App', status: 'Live', info: praroha, result: '360+ backend tests', tech: 'python ai gemini storytelling team' },
  { name: 'Human Touch', summary: 'Cleans up writing and keeps your voice', kind: 'Plugin', status: 'Live', info: humanTouch, result: 'Preferred to plain AI, 22 of 30', tech: 'python agent skill claude chatgpt writing' },
  { name: 'Hack Kit', summary: 'Tests your hackathon idea before the judges', kind: 'Plugin', status: 'Live', info: hackKit, result: 'Found real bugs in a mock project', tech: 'python agent skill claude chatgpt' },
  { name: 'GitSync', summary: 'Keeps a server the same as its Git repository', kind: 'App', status: 'Code only', info: gitsync, result: 'Real rollback, 2.0.0 to 1.0.0', tech: 'typescript gitops docker devops' },
  { name: 'SAVEit', summary: 'Turns saved reels into searchable notes', kind: 'App', status: 'In progress', info: saveit, result: '175 automated tests', tech: 'typescript ai' },
  { name: 'StudyFlow AI', summary: 'Shows students what to study next', kind: 'App', status: 'Code only', info: studyflow, result: '200+ automated tests', tech: 'javascript node express mongodb ai' },
  { name: 'Peblo TV', summary: 'A small streaming site with its own editor', kind: 'App', status: 'Code only', info: pebloTv, result: '82 records published, 3 blocked', tech: 'react fastapi postgresql python cms' },
];
