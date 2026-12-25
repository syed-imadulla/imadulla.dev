import { Facts, MyWork, NextProblem, ProjectTop, Step, Systems, Workflow } from '../components/ProjectPage';
import { flova, tender } from '../data/projects';

export function TenderSaathi() {
  return (
    <div className="wrap project-page">
      <ProjectTop project={tender} liveLabel="Try it" intro="Reads a government tender, finds the Indian Standard that fits, and shows how strong the evidence is." />

      <div className="project-media">
        <img className="shot" src={tender.image} alt={tender.imageAlt} width={1280} height={800} />
        <Facts items={[
          ['Built for', 'Smart India Hackathon problem SIH26108'],
          ['Catalogue', '35,208 Indian Standards records'],
          ['Searches', '23,510 not marked withdrawn or replaced'],
          ['Works offline', 'Yes, with a local database'],
        ]} />
      </div>

      <MyWork role="I built the system from reading the document to the final report, and wrote down honestly where it stops." items={[
        { what: 'Built the search', how: 'I combined exact-word search with search by meaning, because tenders and standards describe the same thing differently.', result: 'Searches 23,510 records' },
        { what: 'Taught it to say no', how: 'I added safety rules that reject impossible matches and leave payment terms alone, instead of forcing an answer.', result: 'It asks when details are missing' },
        { what: 'Made the evidence visible', how: 'Each suggestion is labelled by how strong its proof is, so an officer knows what still needs checking.', result: 'Three clear evidence levels' },
        { what: 'Mapped related standards', how: 'I built an interactive graph from a standard to its test methods and installation guides.', result: '197 verified links' },
        { what: 'Tested it hard', how: 'I kept software tests separate from accuracy, and published the limits of both.', result: '831 automated tests' },
      ]} />

      <h2 className="built">How it was built</h2>

      <Step title="The problem">
        <p>A tender for a water pipeline can hold dozens of technical requirements, mixed with payment terms. An officer must name the right Indian Standard for each one.</p>
        <p>Finding a possible number is easy. <strong>Proving that it fits, and is still valid, is the hard part.</strong></p>
      </Step>

      <Step title="The approach">
        <p>A normal chatbot answers from memory, so it can invent a standard that doesn’t exist. Tender Saathi only suggests standards from a real catalogue, and it says how sure it is.</p>
      </Step>

      <section className="step step-wide">
        <h3>What happens to a tender</h3>
        <Workflow items={[
          { title: 'It reads the document', text: 'A PDF, a photo or pasted text.', sample: <p>“CPVC pipes for hot and cold water, 1.0 MPa at 82 °C”</p> },
          { title: 'It separates the payment terms', text: 'Deposits and guarantees don’t need a technical standard, so they are left out.', sample: <p>Deposit of ₹1,50,000: <b>skipped</b></p> },
          { title: 'It searches two ways', text: 'By exact words and by meaning, because tenders and standards describe the same thing differently.', sample: <p>Best match: <b>IS 15778</b></p> },
          { title: 'It checks if the match makes sense', text: 'Is the standard still valid? Can this material handle that heat and pressure?', sample: <p>Status: <mark>active</mark></p> },
          { title: 'It labels the evidence', text: 'Clause found, only the title found, or not enough to answer.', sample: <p><mark>Clause found</mark></p> },
          { title: 'A person decides', text: 'The officer accepts, edits or rejects it, then downloads a report.', sample: <p>Accept, edit or reject</p> },
        ]} />
      </section>

      <Step title="When it isn’t sure">
        <p>It says so. If a tender asks for “pipes” with no size or pressure, it asks for the missing details. If only the title matches, it tells the officer to read the official document first.</p>
      </Step>

      <section className="step step-wide">
        <h3>The systems behind it, and why</h3>
        <Systems items={[
          { job: 'Read any tender', how: 'Takes the text from a PDF, or reads a photo of the page.', name: 'PDF reader and OCR' },
          { job: 'Find by exact words', how: 'Catches standard numbers and technical terms.', name: 'Keyword search' },
          { job: 'Find by meaning', how: 'Catches the same thing described in different words.', name: 'Embeddings' },
          { job: 'Block impossible matches', how: 'Rejects, for example, PVC pipes for steam at 220 °C.', name: 'Safety rules, not AI' },
          { job: 'Show related standards', how: 'Links a standard to its test methods and installation guides.', name: 'Standards graph' },
          { job: 'Work without internet', how: 'The catalogue and the search both run locally.', name: 'Local database' },
        ]} />
      </section>

      <Step title="How it was tested">
        <p>On a small set of 20 tender cases, the right standard came first 90% of the time. I don’t treat that as real-world accuracy. The set is small, and no outside expert has checked its answers yet.</p>
      </Step>

      <Step title="Not done yet">
        <p>The full clause text is loaded for only 13 standards. For the rest, it can find the standard but can’t quote the clause.</p>
      </Step>

      <NextProblem project={flova} />
    </div>
  );
}
