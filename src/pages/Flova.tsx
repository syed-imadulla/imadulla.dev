import { Facts, NextProblem, ProjectTop, Step, Workflow } from '../components/ProjectPage';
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
          ['Team then', 'Four of us'],
          ['Since then', 'I rebuilt it and keep developing it'],
          ['Now', 'Released Android app, in five languages'],
        ]} />
      </div>

      <h2 className="built">How it was built</h2>

      <Step title="The problem">
        <p>Ravi is a mechanic. At 9 pm he has ₹2,400 in his pocket. Some of it is a customer’s advance for parts, rent is due on the 12th and the bike EMI on the 15th.</p>
        <p>He has one question: <strong>can I spend this today and still pay what I owe?</strong> Budget apps can’t answer it, because they expect a monthly salary. Ravi is an example person we designed for, not a real user.</p>
      </Step>

      <Step title="Our approach">
        <p>We replaced the monthly budget with one number for today. The hard part is trust. A wrong number means a missed rent, and AI makes mistakes.</p>
        <p>So we split the work: <strong>AI only listens and suggests. The person decides. Plain code does the maths.</strong></p>
      </Step>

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

      <Step title="What went wrong">
        <h4>It saved ₹2,000 that nobody said</h4>
        <p>Someone said in Hindi that they had spent all their borrowed money. They never said an amount, but the app saved ₹2,000. For a money app, that is the worst kind of mistake.</p>
        <p><strong>The fix:</strong> voice can only use an amount the person really said. If there isn’t one, it asks.</p>
        <h4>The daily number made no sense</h4>
        <p>Spending ₹65 lowered “You can spend today” by only ₹35. The app was working the limit out again from whatever was left, so nobody could tell why it moved.</p>
        <p><strong>The fix:</strong> today’s limit is now set from the money you had before today’s spending. Every rupee you spend comes straight off it.</p>
      </Step>

      <Step title="Who did what">
        <p>We built the first version together in 24 hours. I’d say that was about 20% of what FLOVA is today.</p>
        <dl className="rows people">
          <div><dt>Me</dt><dd>The idea and the plan, choosing the problem, and the backend. After the hackathon I reworked the whole flow, rebuilt the front end and took it to an Android release.</dd></div>
          <div><dt>Uday M Nalbhalwar</dt><dd>The AI integration during the hackathon</dd></div>
          <div><dt>Supriya B</dt><dd>The first front end</dd></div>
          <div><dt>Atharva G Joshi</dt><dd>The first pieces of the money engine, merging pull requests safely and fixing what broke</dd></div>
        </dl>
      </Step>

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
