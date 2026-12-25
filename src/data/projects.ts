export type Kind = 'App' | 'Plugin' | 'Experiment' | 'Learning';
export type Status = 'Live' | 'In progress' | 'Code only';

export interface FeaturedProject {
  name: string;
  /** The question the project answers. It is also the link into the page from the project before it. */
  question: string;
  summary: string;
  page: string;
  live: string;
  code: string;
  image: string;
  imageAlt: string;
  facts: [label: string, value: string][];
}

export interface Project {
  name: string;
  summary: string;
  kind: Kind;
  status: Status;
  href: string;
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
  href: string;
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
    ['My part', 'Team lead. Backend, AI agents and 16 releases'],
    ['Hard part', 'Stopping the AI from inventing amounts'],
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
    ['Hard part', 'About 63 teams, no two with the same challenge'],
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
    ['Hard part', 'Refusing wrong matches, not only finding right ones'],
  ],
};

/** Each number can be checked at its link. */
export const highlights: { number: string; text: string; href: string }[] = [
  { number: '~63', text: 'teams used my hackathon app at one live event', href: '/projects/chaos-to-solution/' },
  { number: '16', text: 'releases of FLOVA in its first month', href: 'https://github.com/syed-imadulla/FLOVA/releases' },
  { number: '10', text: 'pull requests merged into open source projects in GSSoC 2025', href: '/#experience' },
  { number: '9.40', text: 'CGPA in Computer Science, SJCIT', href: '/#experience' },
];

const GSSOC_PRS = 'https://github.com/search?q=is%3Apr+author%3Asyed-imadulla+is%3Amerged+label%3Agssoc25&type=pullrequests';

export const experience: { when: string; title: string; text: string; href?: string }[] = [
  { when: 'Nov 2026 to now', title: 'FLOVA', text: 'Led four people at The Big Hack 2.0, a 24-hour hackathon, then took it to a released Android app.', href: flova.page },
  { when: 'Oct to Nov 2026', title: 'IEEE Computer Society student branch', text: 'Built the challenge app for a live college event.', href: cts.page },
  { when: 'Sep to Oct 2026', title: 'Smart India Hackathon', text: 'Built Tender Saathi for problem SIH26108.', href: tender.page },
  { when: 'Jul to Oct 2025', title: 'GirlScript Summer of Code and Hacktoberfest', text: '10 pull requests merged in GSSoC. Super Contributor in Hacktoberfest.', href: GSSOC_PRS },
  { when: '2024 to 2028', title: 'B.E. in Computer Science, SJCIT', text: 'CGPA 9.40 out of 10.' },
];

export const plugins: Plugin[] = [
  {
    name: 'Human Touch',
    version: '2.4.0',
    summary: 'Cuts filler from AI-sounding drafts and keeps your facts and your voice.',
    install: 'npx skills add syed-imadulla/Human-Touch',
    worksIn: 'Works in Claude, ChatGPT, Antigravity and Codex',
    logo: '/projects/human-touch.webp',
    href: `${GH}/Human-Touch`,
  },
  {
    name: 'Hack Kit',
    version: '1.7.0',
    summary: 'A hackathon teammate that puts your idea on trial before the judges do.',
    install: 'npx github:syed-imadulla/hack-kit',
    worksIn: 'Works in Claude, ChatGPT and Antigravity',
    logo: '/projects/hack-kit.webp',
    href: `${GH}/hack-kit`,
  },
];

export const allProjects: Project[] = [
  { name: 'FLOVA', summary: 'Voice-first money companion', kind: 'App', status: 'Live', href: flova.page, tech: 'typescript react capacitor supabase postgres voice ai android team' },
  { name: 'Chaos to Solution', summary: 'A different challenge for every hackathon team', kind: 'App', status: 'Live', href: cts.page, tech: 'react node express mongodb groq gemini ai team cts' },
  { name: 'Tender Saathi', summary: 'Indian Standards for tenders', kind: 'App', status: 'Live', href: tender.page, tech: 'python flask react typescript sqlite search ai' },
  { name: 'Praroha', summary: 'Grows one idea into a story world, by Team Supreme', kind: 'App', status: 'Live', href: 'https://praroha-ai.vercel.app', tech: 'python ai gemini storytelling team' },
  { name: 'Human Touch', summary: 'Clear writing in your own voice', kind: 'Plugin', status: 'Live', href: 'https://myhumantouch.vercel.app/', tech: 'python agent skill claude chatgpt writing' },
  { name: 'Hack Kit', summary: 'A teammate for hackathons', kind: 'Plugin', status: 'Live', href: 'https://syed-imadulla.github.io/hack-kit/', tech: 'python agent skill claude chatgpt' },
  { name: 'GitSync', summary: 'Deployments driven by a Git repository', kind: 'App', status: 'In progress', href: `${GH}/GitSync`, tech: 'typescript gitops docker devops' },
  { name: 'SAVEit', summary: 'Turns saved reels into searchable notes', kind: 'App', status: 'In progress', href: `${GH}/SAVEit`, tech: 'typescript ai' },
  { name: 'StudyFlow AI', summary: 'Study planner for students', kind: 'App', status: 'Code only', href: `${GH}/StudyFlow-Ai`, tech: 'javascript node express mongodb ai' },
  { name: 'Peblo TV', summary: 'Streaming site with its own content manager', kind: 'App', status: 'Code only', href: `${GH}/Content-Management-System`, tech: 'react fastapi postgresql python cms' },
  { name: 'Minis', summary: 'Small, playful web experiments', kind: 'Experiment', status: 'Live', href: 'https://minisx.netlify.app/', tech: 'html css javascript' },
  { name: 'CheatsheetsHub', summary: 'Programming cheat sheets in one place', kind: 'Learning', status: 'Live', href: 'https://cheatsheetshub.netlify.app/', tech: 'html css javascript' },
];
