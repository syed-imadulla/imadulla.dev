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
  summary: 'A money app for people whose income changes every day. They speak, it keeps count, and nothing is saved until they say yes.',
  page: '/projects/flova/',
  live: 'https://myflova.vercel.app',
  code: `${GH}/FLOVA`,
  image: '/projects/flova.webp',
  imageAlt: 'FLOVA listening to someone say what they earned and spent',
  facts: [
    ['Team', 'Atharva, Supriya, Uday and me'],
    ['My part', 'Team lead. Built the backend and AI agents, and shipped 16 releases'],
    ['Status', 'From a 24-hour hackathon to an Android app'],
  ],
};

export const cts: FeaturedProject = {
  name: 'Chaos to Solution',
  question: 'Why did the AI keep repeating itself?',
  summary: 'Gives every hackathon team a different challenge of the same level: one problem, one restriction, one resource.',
  page: '/projects/chaos-to-solution/',
  live: 'https://cts-beta.vercel.app',
  code: 'https://github.com/safiya-18/Chaos_To_Solution',
  image: '/projects/cts.webp',
  imageAlt: 'Chaos to Solution asking a team to select one of eight themes',
  facts: [
    ['Team', 'Safiya and me'],
    ['My part', 'The idea, and the AI system that keeps every challenge different'],
    ['Used by', 'About 63 teams at a college event'],
  ],
};

export const tender: FeaturedProject = {
  name: 'Tender Saathi',
  question: 'Which standard does this tender need?',
  summary: 'Reads a government tender, finds the Indian Standard that fits, and shows how strong the evidence is.',
  page: '/projects/tender-saathi/',
  live: 'https://tendersaathi.vercel.app',
  code: `${GH}/Tender-saathi`,
  image: '/projects/tender-saathi.webp',
  imageAlt: 'Tender Saathi asking what tender to check',
  facts: [
    ['Built for', 'Smart India Hackathon problem SIH26108'],
    ['My part', 'The search, the safety rules and the evidence checks'],
    ['Scale', 'Searches 23,510 Indian Standards records'],
  ],
};

/** Each number can be checked at its link. */
export const highlights: { number: string; text: string; href: string }[] = [
  { number: '~63', text: 'teams used my hackathon app at one live event', href: '/projects/chaos-to-solution/' },
  { number: '16', text: 'releases of FLOVA in its first month', href: 'https://github.com/syed-imadulla/FLOVA/releases' },
  { number: '10', text: 'pull requests merged into open source projects in GSSoC 2025', href: 'https://github.com/search?q=is%3Apr+author%3Asyed-imadulla+is%3Amerged+label%3Agssoc25&type=pullrequests' },
  { number: '9.40', text: 'CGPA in Computer Science, SJCIT', href: '/#experience' },
];

export const experience: { when: string; title: string; text: string; href?: string }[] = [
  { when: 'Nov 2026 to now', title: 'Lead developer, FLOVA', text: 'Led a team of four at The Big Hack 2.0, a 24-hour hackathon, then took the project to a released Android app.', href: '/projects/flova/' },
  { when: 'Oct to Nov 2026', title: 'Chaos to Solution, IEEE Computer Society student branch', text: 'Built the challenge generator for a college event with one teammate. About 63 teams used it live.', href: '/projects/chaos-to-solution/' },
  { when: 'Sep to Oct 2026', title: 'Tender Saathi, Smart India Hackathon', text: 'Built an evidence-first search over Indian Standards for problem SIH26108.', href: '/projects/tender-saathi/' },
  { when: '2026', title: 'TCS TechBytes', text: 'Represented SJCIT at the statewide engineering IT quiz.' },
  { when: 'Oct 2025', title: 'Hacktoberfest', text: 'Earned Super Contributor for open source pull requests.' },
  { when: 'Jul to Oct 2025', title: 'GirlScript Summer of Code', text: 'Had 10 pull requests merged across two community projects, fixing navigation, forms and layout.', href: 'https://github.com/search?q=is%3Apr+author%3Asyed-imadulla+is%3Amerged+label%3Agssoc25&type=pullrequests' },
  { when: '2024 to 2028', title: 'B.E. in Computer Science, SJCIT', text: 'SJC Institute of Technology, Karnataka. CGPA 9.40 out of 10.' },
];

export const abilities: { title: string; text: string }[] = [
  { title: 'Take a product from idea to release', text: 'Database, server, screens, a signed app and the fixes that follow.' },
  { title: 'Build AI people can trust', text: 'Agents, voice, search over real documents, and checks that catch the AI’s mistakes.' },
  { title: 'Lead a small team', text: 'Pick the problem, split the work, and keep everyone’s code fitting together.' },
];

/** Engineering habits that show up in every featured project. */
export const habits: { title: string; text: string; proof: [project: string, example: string][] }[] = [
  {
    title: 'AI suggests, something else decides',
    text: 'I don’t let a model have the last word on anything that matters.',
    proof: [['FLOVA', 'the person says yes before it saves'], ['CTS', 'rules check every challenge'], ['Tender Saathi', 'an officer accepts or rejects']],
  },
  {
    title: 'Split the job into small specialists',
    text: 'One part per job is easier to test, fix and trust.',
    proof: [['FLOVA', 'a router and five agents'], ['CTS', 'one part writes, others check'], ['Tender Saathi', 'six separate stages']],
  },
  {
    title: 'Answers come from real data',
    text: 'If the facts don’t support it, it doesn’t get shown as fact.',
    proof: [['FLOVA', 'every number is checked'], ['CTS', 'every resource is looked up'], ['Tender Saathi', 'only standards in the catalogue']],
  },
  {
    title: 'Always have a next step',
    text: 'AI services fail, so the app has to keep working without them.',
    proof: [['FLOVA', 'other models, then a plain answer'], ['CTS', 'Groq, Gemini, then saved questions'], ['Tender Saathi', 'runs without internet']],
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
