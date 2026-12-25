import { AgentMap } from '../components/AgentMap';
import { Facts, MyWork, NextProblem, ProjectTop, Step, Systems, Team, Workflow } from '../components/ProjectPage';
import { cts, flova } from '../data/projects';

const SCREENS = [
  ['/projects/flova-screen-1.webp', 'FLOVA home screen showing how much is safe to spend today'],
  ['/projects/flova-screen-2.webp', 'FLOVA listening while someone speaks'],
  ['/projects/flova-screen-3.webp', 'FLOVA asking “Is this right?” before saving three entries'],
];

export function Flova() {
  return (
    <div className="wrap project-page">
      <ProjectTop project={flova} liveLabel="Open FLOVA" intro="A money companion for people whose income changes every day. They speak, and it says what is safe to spend." />

      <div className="project-media">
        <div className="screens">
          {SCREENS.map(([src, alt]) => <img key={src} src={src} alt={alt} width={640} height={1138} />)}
        </div>
        <Facts items={[
          ['Where it started', 'The Big Hack 2.0, a 24-hour hackathon'],
          ['Team', 'Atharva, Supriya, Uday and me'],
          ['Now', 'Released Android app, in five languages'],
          ['AI design', 'Five specialist agents and a number checker'],
        ]} />
      </div>

      <MyWork role="I led the team, built the backend, and have developed FLOVA from a hackathon project into a released app." items={[
        { what: 'Built the backend and its safety rules', how: 'I put the privacy rules inside the database, so each record opens only for its owner. Saving the same entry twice can’t create a copy.', result: '269 checks guard the database' },
        { what: 'Designed the AI agents', how: 'I split one big AI job into a router, five specialists and a number checker, instead of trusting one model with everything.', result: 'Answers with made-up numbers are thrown out' },
        { what: 'Made voice work for real speech', how: 'People mix languages and leave things out. I made it ask one question at a time and use only what was said.', result: 'Works in five languages' },
        { what: 'Rethought the daily number', how: 'I changed “what is left” into a clear limit for the day, and made bills save up a little every day instead of all at once.', result: 'Every rupee in the number can be explained' },
        { what: 'Redesigned the app', how: 'I reworked the screens around one question, “what can I spend today?”, and made them fit small phones.', result: 'More than 20 screens' },
        { what: 'Shipped it, then kept shipping', how: 'I took it from a website to a signed Android app with reminders and home screen widgets. Every change is tested before release.', result: '16 releases in the first month' },
      ]} />

      <h2 className="built">How it was built</h2>

      <Step title="The problem">
        <p>Ravi is a mechanic. At 9 pm he has ₹2,400 in his pocket. Some of it is a customer’s advance for parts, rent is due on the 12th and the bike EMI on the 15th.</p>
        <p>He has one question: <strong>can I spend this today and still pay what I owe?</strong> Budget apps can’t answer it, because they expect a monthly salary. Ravi is an example person we designed for, not a real user.</p>
      </Step>

      <Step title="How we chose it">
        <p>We had 24 hours and nine problem statements. We compared the evidence behind each one, tested the three strongest with <a href="https://github.com/syed-imadulla/hack-kit">Hack Kit</a>, and picked irregular income. It had the clearest proof that people really struggle with it.</p>
      </Step>

      <Step title="Our approach">
        <p>We replaced the monthly budget with one number for today. The hard part is trust. A wrong number means a missed rent, and AI makes mistakes.</p>
        <p>So we split the work: <strong>AI listens and suggests. The person decides. Plain code does the maths.</strong></p>
        <p>Atharva wrote that down as a rule for the whole team during the hackathon, and Uday built the first voice screen that followed it. FLOVA still works that way.</p>
      </Step>

      <section className="step step-wide">
        <h3>Built by four of us</h3>
        <Team people={[
          { name: 'Atharva G Joshi', role: 'Money engine', work: 'Wrote the first money engine: the balance, the day-by-day forecast, and keeping customer money separate. He also set the rules for what AI is allowed to pass on, and kept our work merging safely. His code still runs at the centre of the app.' },
          { name: 'Supriya B', role: 'Front end', work: 'Gave FLOVA its first face. She built the landing page and turned seven bare screens into an app people could use, all inside the hackathon.' },
          { name: 'Uday M Nalbhalwar', role: 'Voice and AI', work: 'Built the first version of what FLOVA is known for: speak, check the entry, then save. He also built WISH, the savings goals, which is still in the app.' },
          { name: 'Syed Imadulla', role: 'Lead and backend', work: 'Led the idea and the plan, and built the backend and database. Since the hackathon I’ve kept developing it, from the voice flow and the screens to the Android release.' },
        ]} />
      </section>

      <section className="step step-wide">
        <h3>What happens after you speak</h3>
        <Workflow items={[
          { title: 'You speak, type or take a photo', text: 'In English, Hindi, Kannada, Tamil or Telugu. A bill or a UPI screenshot works too.', sample: <p>“Earned 1500 from a repair job, parts 400, lunch 80”</p> },
          { title: 'AI turns it into entries', text: 'Whisper writes down the words. A second model splits them into amount, category, date and whose money it is.', sample: <ul><li><span>Repair job</span><b>+₹1,500</b></li><li><span>Parts, for work</span><b>−₹400</b></li><li><span>Lunch</span><b>−₹80</b></li></ul> },
          { title: 'It asks about what is missing', text: 'If you didn’t say an amount, it stays empty. The AI is not allowed to guess one.', sample: <p>“How much was it?”</p> },
          { title: 'You check it', text: 'Nothing is saved before you say yes. Saying yes twice does not save it twice.', sample: <p>Is this right? <mark>Yes, save all 3</mark></p> },
          { title: 'Plain code does the maths', text: 'On the phone, in whole paise, with no AI. That avoids the small rounding errors decimals cause.', sample: <ul><li><span>Money in</span><b>₹1,500</b></li><li><span>Money out</span><b>₹480</b></li></ul> },
          { title: 'It keeps aside what isn’t yours to spend', text: 'Customer money, bills, what you owe, and a cushion for slow weeks.', sample: <p>Rent of ₹3,000 in 30 days keeps <b>₹100 a day</b></p> },
          { title: 'You get one number for today', text: 'It also looks 30 days ahead and warns you before money runs short.', sample: <p><mark>You can spend today</mark> and “Why this amount?”</p> },
        ]} />
      </section>

      <section className="step step-wide">
        <h3>The agents behind “Ask FLOVA”</h3>
        <p className="wide-text">You can also ask it a question. One AI model trying to do everything is hard to trust, so the job is split between small specialists. They can only read your data, never change it.</p>
        <AgentMap />
        <p className="wide-text">The five specialists are plain code, not five chatbots. They look up facts and pass them on. <strong>AI is used once, to turn those facts into a sentence.</strong> If that sentence contains a number the facts don’t have, FLOVA throws it away and gives a simple answer without AI.</p>
      </section>

      <Step title="What went wrong">
        <h4>It saved ₹2,000 that nobody said</h4>
        <p>Someone said in Hindi that they had spent all their borrowed money. They never said an amount, but the app saved ₹2,000. For a money app, that is the worst kind of mistake.</p>
        <p><strong>The fix:</strong> voice can only use an amount the person really said. If there isn’t one, it asks.</p>
        <h4>The daily number made no sense</h4>
        <p>Spending ₹65 lowered “You can spend today” by only ₹35. The app was working the limit out again from whatever was left, so nobody could tell why it moved.</p>
        <p><strong>The fix:</strong> today’s limit is now set from the money you had before today’s spending. Every rupee you spend comes straight off it.</p>
      </Step>

      <section className="step step-wide">
        <h3>The systems we used, and why</h3>
        <Systems items={[
          { job: 'Hear people', how: 'Turns speech into text, even when Hindi and English are mixed.', name: 'Whisper, on Groq' },
          { job: 'Understand them', how: 'If one AI model is down or retired, it tries the next one.', name: 'Several language models, on Groq' },
          { job: 'Read bills', how: 'Reads a photo, then checks that the items add up to the total.', name: 'A vision model and our own checks' },
          { job: 'Reply out loud', how: 'Speaks back in Indian languages.', name: 'Sarvam' },
          { job: 'Decide on money', how: 'Runs on the phone and never asks AI.', name: 'Our own engine' },
          { job: 'Keep data private', how: 'The database itself stops one person from reading another’s records.', name: 'Postgres on Supabase' },
          { job: 'Control cost and misuse', how: 'Limits how often each person can call the AI, and keeps the keys off the phone.', name: 'Server functions' },
        ]} />
      </section>

      <Step title="How I used AI">
        <p>I code with Claude as an assistant, and those commits are marked in the repository. The project has 990 automated checks, covering the app, the database rules and the voice service, so a change that breaks the money maths shows up.</p>
      </Step>

      <Step title="Not done yet">
        <p>FLOVA is Android only, and it isn’t on Google Play yet. You install it from the website.</p>
      </Step>

      <NextProblem project={cts} />
    </div>
  );
}
