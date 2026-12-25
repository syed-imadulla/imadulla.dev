import { Facts, Flow, MyWork, NextProblem, ProjectTop, Step, Systems, Team, Workflow } from '../components/ProjectPage';
import { cts, tender } from '../data/projects';

export function Cts() {
  return (
    <div className="wrap project-page">
      <ProjectTop project={cts} liveLabel="Open the app" intro="About 63 teams needed different challenges of the same level. We built an app that made one for each." />

      <div className="project-media">
        <img className="shot" src={cts.image} alt={cts.imageAlt} width={1280} height={800} />
        <Facts items={[
          ['Used by', 'About 63 teams at a real event'],
          ['Made for', 'IEEE Computer Society student branch, SJCIT'],
          ['Team', 'Safiya and me'],
          ['Status', 'Completed'],
        ]} />
      </div>

      <MyWork role="I came up with the format and built the parts that make every challenge different, fair and safe to use live." items={[
        { what: 'Came up with the format', how: 'One problem, one restriction and one resource. Changing any one of them changes the whole challenge.', result: 'Used by about 63 teams' },
        { what: 'Stopped the AI repeating itself', how: 'I compared the kind of problem and the method, not only the words, and made the AI try again when two were too close.', result: 'No two teams can get an exact copy' },
        { what: 'Found why good challenges were blocked', how: 'I traced it to the checker, which missed the word “no” in front of a banned phrase, and made it read the whole context.', result: 'AI challenges came through again' },
        { what: 'Made it safe to run live', how: 'I added a guarded check for every link, a shared event timer and team records that survive a restart.', result: 'One 4-hour clock for the whole hall' },
        { what: 'Put it online with automatic tests', how: 'I set up the live version and made the tests run on every change.', result: '373 tests passed on the last big fix' },
      ]} />

      <h2 className="built">How it was built</h2>

      <Step title="The problem">
        <p>Every team at the event had to get its own challenge. If two teams got the same one, or one was much easier, it wouldn’t be fair.</p>
      </Step>

      <Step title="My idea">
        <p>Each team picks a theme. The app gives them three things, and they combine them into one solution in the time given.</p>
        <Flow joiner="plus" items={[
          { title: 'One problem', text: 'What to solve' },
          { title: 'One restriction', text: 'What they can’t do' },
          { title: 'One resource', text: 'What they must use' },
        ]} />
      </Step>

      <section className="step step-wide">
        <h3>Built by two of us</h3>
        <Team people={[
          { name: 'Safiya', role: 'First build and front end', work: 'Got the project off the ground. She worked on the front end, set up the first backend and AI generation, and wrote the guide we used to run the event.' },
          { name: 'Syed Imadulla', role: 'Idea, AI layer and backend', work: 'Came up with the format, then built the system that keeps challenges different, the resource checks, and the team and timer features.' },
        ]} />
      </section>

      <section className="step step-wide">
        <h3>What happens when a team asks</h3>
        <Workflow items={[
          { title: 'The app prepares the AI', text: 'It shows the AI good examples for that theme, and the ideas other teams already got.', sample: <p>Theme: <b>FinTech</b></p> },
          { title: 'The AI writes a challenge', text: 'Every team gets the same rules on size and time, so the level stays close.', sample: <p>Problem + restriction + resource</p> },
          { title: 'The app checks it', text: 'Does it follow the event rules? Is the resource real, and does its page open?', sample: <p>Rules <mark>pass</mark> Resource <mark>pass</mark></p> },
          { title: 'It compares it with the others', text: 'If it is too close to another challenge, the AI has to try again.', sample: <p>Too similar? <b>Try again</b></p> },
          { title: 'The team gets it', text: 'The database refuses an exact copy inside the same event.', sample: <p><mark>One team, one challenge</mark></p> },
        ]} />
      </section>

      <Step title="What went wrong">
        <h4>The AI kept repeating itself</h4>
        <p>Challenges sounded different but asked for the same thing, mostly in FinTech. Comparing words was not enough.</p>
        <p><strong>The fix:</strong> I compared the kind of problem and the method behind it, not only the wording.</p>
        <h4>Then our checker blocked good challenges</h4>
        <div className="before-after">
          <p><mark>No</mark> backend servers, database connections, or <em>paid APIs</em> are permitted</p>
          <p>Before: rejected</p>
          <p>After: <mark>accepted</mark></p>
        </div>
        <p>It saw a banned phrase like “paid APIs” and missed the “no” at the start of the sentence. So teams would only have got our saved questions.</p>
        <p><strong>The fix:</strong> the checker now reads the words around a banned phrase before it decides.</p>
      </Step>

      <Step title="If the AI fails">
        <p>An event can’t stop because an API is down, so there is always a next step.</p>
        <Flow items={[
          { title: 'Groq', text: 'Tries first', tone: 'dark' },
          { title: 'Gemini', text: 'Second try' },
          { title: 'Saved questions', text: 'Always ready', tone: 'yellow' },
        ]} />
      </Step>

      <section className="step step-wide">
        <h3>The systems we used, and why</h3>
        <Systems items={[
          { job: 'Write challenges', how: 'A fast model first, a second provider if it fails.', name: 'Groq, then Gemini' },
          { job: 'Stay on topic', how: 'Real example challenges are put in front of the AI before it writes.', name: '76 reference challenges' },
          { job: 'Avoid repeats', how: 'Compares the wording, the kind of problem and the method.', name: 'Our own similarity checks' },
          { job: 'Check links safely', how: 'Opens each resource, but never lets a link reach private systems.', name: 'A guarded fetcher' },
          { job: 'Never give two teams the same one', how: 'The rule sits in the database, so two requests at the same moment can’t break it.', name: 'MongoDB unique index' },
        ]} />
      </section>

      <Step title="How we tested it">
        <p>The last big fix passed 299 backend and 74 front-end tests. The real test was the event itself.</p>
      </Step>

      <NextProblem project={tender} />
    </div>
  );
}
