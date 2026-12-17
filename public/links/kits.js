// Everything on the page lives here. To add a Reel: copy one block, change it, and put it first.
// words: what people type (big or small letters both work). live: false hides the card, but the word still opens the kit.
// Send one kit directly with #word at the end of the page address, for example /links#human
const KITS = [
  {
    words: ['graph', 'graphify'], live: false, pic: '',
    title: 'Graphify', line: 'Maps your project so AI reads less',
    steps: ['Install it by following the GitHub page', 'Open your project folder in your AI app and type <code>/graphify</code>', 'Ask your bug question from the map'],
    note: 'Code is mapped on your laptop with zero AI. Docs, PDFs and images use your AI once.',
    links: [['Open on GitHub', 'https://github.com/Graphify-Labs/graphify']],
  },
  {
    words: ['human', 'humantouch', 'human touch'], live: true, pic: 'img/human-logo.webp',
    title: 'Human Touch', line: 'Makes AI text sound like you',
    steps: ['Open the website and go to “Pick your assistant”', 'Choose your app and follow the steps', 'Paste one paragraph and ask: <code>Use Human Touch to tighten this</code>'],
    note: 'Try one paragraph first, and read the changes before you use them.',
    links: [['Open the website', 'https://myhumantouch.vercel.app/'], ['See it on GitHub', 'https://github.com/syed-imadulla/Human-Touch']],
  },
  {
    words: ['skills', 'skill', 'antigravity'], live: true, pic: 'img/skills-logo.webp',
    title: '7 Antigravity skills', line: '4 built in, 3 free to add',
    steps: ['Start with <code>/grill-me</code> on your next project', 'Use <code>/goal</code> for one feature at a time', 'End with <code>/learn</code> so it remembers your corrections'],
    note: 'The guide has the exact command for all seven.',
    links: [['Open the full guide (PDF)', 'antigravity-skills-guide.pdf'], ['Graphify', 'https://github.com/Graphify-Labs/graphify'], ['GSD Core', 'https://github.com/open-gsd/gsd-core'], ['Ponytail', 'https://github.com/DietrichGebert/ponytail']],
  },
  {
    words: ['jellykit', 'jelly'], live: true, pic: 'img/jellykit-logo.webp',
    title: 'Jellykit', line: '552 free tools in one website',
    steps: ['Open the website. There is no sign-up', 'Drop any file on the page', 'Pick one of the tools it suggests'],
    note: 'Made by Abhinav Jha. Files are handled inside your browser.',
    links: [['Open Jellykit', 'https://jellykit.site/']],
  },
  {
    words: ['flova'], live: true, pic: 'img/flova-logo.webp',
    title: 'FLOVA', line: 'Say it, and it keeps count',
    steps: ['Open the website', 'Say what you earned or spent today', 'Check the numbers, then save'],
    note: 'I built this one for gig workers.',
    links: [['Open FLOVA', 'https://myflova.vercel.app'], ['See it on GitHub', 'https://github.com/syed-imadulla/FLOVA']],
  },
  {
    words: ['portal', 'browsermcp'], live: false, pic: '',
    title: 'Browser MCP', line: 'Lets your AI use your own Chrome',
    steps: ['Add the Browser MCP extension to Chrome', 'Add its server to your AI app, like Claude Code or Cursor', 'Give it a task. Check that the six-digit codes match, then click Allow'],
    note: 'You only allow it once per computer.',
    links: [['Open on GitHub', 'https://github.com/BrowserMCP/mcp']],
  },
];
