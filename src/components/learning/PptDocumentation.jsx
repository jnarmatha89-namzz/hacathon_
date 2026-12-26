import { motion } from 'framer-motion';
import './PptDocumentation.css';

const pptSlides = [
  {
    number: '01',
    title: 'Title Slide',
    purpose: 'Introduce your project with its name, team name, team members and institution.',
    include: ['Project title and a short tagline', 'Team name and member names', 'College / organization name'],
    tanglish: 'First slide-la project name, team name, members names and college details neat-ah show pannanum.',
    example: 'Smart College Bus Tracking System',
  },
  {
    number: '02',
    title: 'Problem Statement',
    purpose: 'Explain the real problem your project is trying to solve.',
    include: ['What is the problem?', 'Who is affected?', 'Why does it matter?'],
    tanglish: 'Enna problem, yaar affect aaguranga, yen indha problem important-nu short-ah explain pannanum.',
    example: 'Students do not know the expected arrival time of their college buses.',
  },
  {
    number: '03',
    title: 'Existing System & Its Limitations',
    purpose: 'Show how people currently handle the problem and what is missing.',
    include: ['Current methods or systems', 'Their limitations', 'The gap your project addresses'],
    tanglish: 'Already enna method use panranga, adhula enna drawbacks irukku, namma project enna gap fill pannuthu-nu sollanum.',
    example: 'Printed timetables show fixed timings but do not provide live delay updates.',
  },
  {
    number: '04',
    title: 'Proposed Solution',
    purpose: 'Introduce your idea and explain how it addresses the problem.',
    include: ['Your proposed solution', 'How it works at a high level', 'Main objective'],
    tanglish: 'Namma propose panra solution enna, adhu problem-ah epdi solve pannum-nu simple-ah explain pannanum.',
    example: 'A platform that displays available bus location and estimated arrival information.',
  },
  {
    number: '05',
    title: 'Objectives & Key Features',
    purpose: 'List the main goals and the important features of your project.',
    include: ['Three to five clear objectives', 'Core features or modules', 'Who will use each feature'],
    tanglish: 'Project-oda main goals and important features-ah point-wise mention pannanum. Too many features list panna vendam.',
    example: 'View routes, check bus updates and receive delay notifications.',
  },
  {
    number: '06',
    title: 'Workflow / Architecture',
    purpose: 'Use a simple diagram to show how the components work together.',
    include: ['Input or data source', 'Main process or components', 'Output shown to the user'],
    tanglish: 'System epdi work aaguthu-nu boxes and arrows use panni clear-ah show pannanum.',
    example: 'GPS device → Server → Database → Student dashboard.',
  },
  {
    number: '07',
    title: 'Technology / Methodology',
    purpose: 'Mention only the tools, technologies, materials or methods actually used or planned.',
    include: ['Tools and technologies', 'Why they were selected', 'Method or development approach'],
    tanglish: 'Actually use panna technologies or materials mattum mention pannanum. Use pannadha tools-ah PPT-la claim panna koodadhu.',
    example: 'Show the real map service, location source and application tools used in your prototype.',
  },
  {
    number: '08',
    title: 'Implementation / Prototype',
    purpose: 'Show what your team has built so far.',
    include: ['Screenshots, photos or model images', 'Important modules completed', 'A short explanation of the working process'],
    tanglish: 'Namma build pannina actual screens, hardware model or prototype photos show panni explain pannanum.',
    example: 'Show the student dashboard and a sample route view from the working prototype.',
  },
  {
    number: '09',
    title: 'Testing & Results',
    purpose: 'Explain how you checked the project and what you observed.',
    include: ['What was tested', 'Test method or sample inputs', 'Actual results and limitations'],
    tanglish: 'Enna test pannom, epdi test pannom, actual-ah enna result vandhuchu-nu honest-ah explain pannanum.',
    example: 'Test whether the displayed bus location updates when valid location data is received.',
  },
  {
    number: '10',
    title: 'Benefits & Impact',
    purpose: 'Describe the value your solution can provide to users or society.',
    include: ['Benefits to target users', 'Expected social or practical impact', 'Evidence for any measured claim'],
    tanglish: 'Indha project use pannina users-ku enna benefit, society-ku enna impact irukkum-nu explain pannanum.',
    example: 'Can help students plan their travel better when reliable location updates are available.',
  },
  {
    number: '11',
    title: 'Future Scope & Conclusion',
    purpose: 'Mention realistic next improvements and finish with the main message.',
    include: ['Possible future improvements', 'Current project summary', 'A clear closing statement'],
    tanglish: 'Future-la enna improve pannalam, ippo project enna achieve pannirukku-nu short-ah conclude pannanum.',
    example: 'Future version could include route alerts and support for more buses.',
  },
  {
    number: '12',
    title: 'Thank You / Q&A',
    purpose: 'End the presentation and invite questions from the judges.',
    include: ['Thank-you message', 'Team contact or project link if appropriate', 'Be ready for questions'],
    tanglish: 'Last slide simple-ah Thank You nu irukkattum. Judges questions kekka ready-ah irukkanum.',
    example: 'Thank you. We are happy to answer your questions.',
  },
];

const documentSections = [
  ['Cover Page', 'Project title, team members, institution and submission details.'],
  ['Abstract', 'A short summary of the problem, proposed solution, approach and outcome.'],
  ['Introduction', 'Background information and why the project is needed.'],
  ['Problem Statement & Objectives', 'The problem being addressed and the goals of the project.'],
  ['Existing System / Related Work', 'Current approaches and their limitations.'],
  ['Proposed Solution & Methodology', 'How your solution works and the steps followed to develop it.'],
  ['System Design', 'Architecture, workflow, diagrams, modules and data flow where relevant.'],
  ['Implementation', 'Tools, materials, technologies and the work completed by the team.'],
  ['Testing & Results', 'Test cases, observations, screenshots and actual results.'],
  ['Conclusion & Future Scope', 'What was achieved, current limitations and possible improvements.'],
  ['References', 'Websites, papers, datasets, APIs and other sources used.'],
  ['Appendix (if needed)', 'Extra screenshots, survey questions, sample data or supporting details.'],
];

const diagramTypes = [
  ['Flowchart', 'Shows the sequence of steps in a process.'],
  ['System Architecture', 'Shows the major components and how they connect.'],
  ['Use Case Diagram', 'Shows the users and the actions they can perform.'],
  ['ER Diagram', 'Shows database entities and their relationships, when a database is used.'],
  ['Prototype Screenshots / Model Photos', 'Shows the actual interface, physical model or prototype.'],
];

const presentationTips = [
  'Start with the problem, not with a long introduction about technology.',
  'Use short bullet points instead of full paragraphs.',
  'Use readable fonts, consistent colors and clear headings.',
  'Use diagrams, screenshots and photos that explain your actual project.',
  'Keep slide content aligned and leave enough empty space.',
  'Rehearse as a team and divide speaking responsibilities.',
  'Keep a backup copy of the PPT, demo video and important files.',
];

const avoidMistakes = [
  'Copying large paragraphs directly into slides.',
  'Using tiny text, too many colors or distracting animations.',
  'Adding screenshots that are blurry or impossible to read.',
  'Showing features that are not implemented as if they are complete.',
  'Claiming results or accuracy without testing evidence.',
  'Reading every word from the slide instead of explaining.',
  'Adding references only at the last minute or leaving them out.',
];

export default function PptDocumentation({ onBack }) {
  return (
    <motion.main
      className="pptdoc-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.3 }}
    >
      <div className="pptdoc-shell">
        <button className="pptdoc-back" onClick={onBack} type="button">
          <span>←</span> Back to Learning
        </button>

        <header className="pptdoc-hero">
          <span className="pptdoc-kicker">HACKATHON LEARNING · TOPIC 06</span>
          <div className="pptdoc-hero-icon">📊</div>
          <h1>PPT &amp; Documentation</h1>
          <p>
            Learn how to explain your project clearly through a professional
            presentation and organized project documentation.
          </p>
          <p className="pptdoc-tanglish">
            Project build pannradhu mattum podhadhu nanba. Namma enna problem
            solve panrom, epdi build pannom, enna result vandhuchu-nu
            PPT and documentation-la clear-ah explain pannanum.
          </p>
          <div className="pptdoc-tags">
            <span>Plan Slides</span><span>Explain Clearly</span><span>Document</span><span>Practice</span>
          </div>
        </header>

        <section className="pptdoc-section">
          <div className="pptdoc-section-heading">
            <span className="pptdoc-kicker">PART 01 · PRESENTATION</span>
            <h2>How to Prepare a Hackathon PPT</h2>
            <p>
              This is a flexible slide structure. Follow the event's official
              template, slide limit and time limit whenever they are provided.
            </p>
          </div>

          <div className="pptdoc-important-note">
            <span>💡</span>
            <p>
              <strong>Important:</strong> Every hackathon may have different
              PPT requirements. The slide order below is a guide, not a fixed
              rule. Always check the organizer's instructions first.
              <br />
              <em>Tanglish: Competition rules-la slide count or template
              kuduthirundha adha follow pannanum.</em>
            </p>
          </div>

          <div className="pptdoc-slide-list">
            {pptSlides.map((slide, index) => (
              <motion.article
                className="pptdoc-slide-card"
                key={slide.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.3, delay: index % 3 * 0.04 }}
              >
                <div className="pptdoc-slide-number">{slide.number}</div>
                <div className="pptdoc-slide-content">
                  <div className="pptdoc-slide-title-row">
                    <h3>{slide.title}</h3>
                    <span>SLIDE {slide.number}</span>
                  </div>
                  <p>{slide.purpose}</p>
                  <div className="pptdoc-include">
                    <strong>What to include</strong>
                    <ul>
                      {slide.include.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="pptdoc-tanglish-line"><strong>Tanglish:</strong> {slide.tanglish}</div>
                  <div className="pptdoc-slide-example"><strong>Example:</strong> {slide.example}</div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="pptdoc-sample-download">
            <div className="pptdoc-sample-copy">
              <span className="pptdoc-sample-label">PRACTICAL EXAMPLE · 12 SLIDES</span>
              <h3>Download a Sample Hackathon PPT</h3>
              <p>
                Smart College Bus Tracking System example. Use this editable
                presentation to understand how the 12-slide structure is applied
                to a real project idea.
              </p>
              <p className="pptdoc-sample-tanglish">
                Indha sample PPT-ah download panni, unga project-ku epdi
                content arrange pannanum-nu reference-ah use pannunga.
              </p>
            </div>
            <a
              className="pptdoc-download-button"
              href="/Smart_College_Bus_Tracking_Hackathon_PPT.pptx"
              download="Smart_College_Bus_Tracking_Hackathon_PPT.pptx"
            >
              <span aria-hidden="true">⬇</span>
              Download Sample PPT
            </a>
          </div>
        </section>

        <section className="pptdoc-section">
          <div className="pptdoc-section-heading">
            <span className="pptdoc-kicker">PART 02 · DOCUMENTATION</span>
            <h2>Project Documentation Structure</h2>
            <p>
              Documentation gives a detailed written record of your project,
              from the problem definition to the final result.
            </p>
          </div>

          <div className="pptdoc-language-grid">
            <article className="pptdoc-language-card">
              <span>🇬🇧 ENGLISH</span>
              <p>
                Project documentation is a structured report that explains
                the project's background, objectives, design, development,
                testing, results and references.
              </p>
            </article>
            <article className="pptdoc-language-card">
              <span>💬 TANGLISH</span>
              <p>
                Project documentation na project pathina complete written
                report. Problem enna, objectives enna, design epdi pannom,
                develop and test epdi pannom, result enna-nu detail-ah
                document panradhu.
              </p>
            </article>
          </div>

          <div className="pptdoc-document-list">
            {documentSections.map(([title, description], index) => (
              <article className="pptdoc-document-row" key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="pptdoc-section">
          <div className="pptdoc-section-heading">
            <span className="pptdoc-kicker">PART 03 · VISUAL EXPLANATION</span>
            <h2>Diagrams &amp; Visuals You Can Use</h2>
            <p>Choose diagrams based on your project's actual structure and domain.</p>
          </div>
          <div className="pptdoc-diagram-grid">
            {diagramTypes.map(([title, description], index) => (
              <article className="pptdoc-diagram-card" key={title}>
                <span className="pptdoc-diagram-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="pptdoc-important-note pptdoc-visual-note">
            <span>🧩</span>
            <p>
              Use only diagrams that match your project. For example, don't
              add an ER diagram if your project does not use a database.
              <br />
              <em>Tanglish: Project-ku relevant-ah irukkura diagrams mattum
              add pannunga; just pages fill panna add panna vendam.</em>
            </p>
          </div>
        </section>

        <section className="pptdoc-section">
          <div className="pptdoc-section-heading">
            <span className="pptdoc-kicker">PART 04 · PRESENTATION SKILLS</span>
            <h2>Tips for a Clear &amp; Professional PPT</h2>
          </div>
          <div className="pptdoc-tips-grid">
            {presentationTips.map((tip, index) => (
              <div className="pptdoc-tip" key={tip}>
                <span>✓</span><p>{tip}</p>
              </div>
            ))}
          </div>
          <h3 className="pptdoc-subheading">Common Mistakes to Avoid</h3>
          <div className="pptdoc-mistakes">
            {avoidMistakes.map((mistake) => (
              <div className="pptdoc-mistake" key={mistake}>
                <span>!</span><p>{mistake}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pptdoc-section">
          <div className="pptdoc-section-heading">
            <span className="pptdoc-kicker">PART 05 · QUICK CHECK</span>
            <h2>Before You Submit or Present</h2>
            <p>Use this checklist with your team before the final submission.</p>
          </div>
          <div className="pptdoc-checklist">
            {[
              'Followed the official PPT template and slide limit.',
              'Project title, team details and problem statement are clear.',
              'Solution, workflow and important features are explained.',
              'Screenshots and diagrams are readable and accurate.',
              'Technologies and materials mentioned match the actual project.',
              'Testing results and limitations are presented honestly.',
              'References and source credits are included.',
              'Spelling, alignment and slide order have been checked.',
              'Every team member has practised their speaking part.',
              'PPT, report and demo backup files are ready.',
            ].map((item, index) => (
              <div className="pptdoc-check-item" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pptdoc-section">
          <div className="pptdoc-section-heading">
            <span className="pptdoc-kicker">YOUR TURN TO PRACTICE</span>
            <h2>Practice Questions</h2>
            <p>Try explaining these points without reading directly from the slide.</p>
          </div>
          <div className="pptdoc-questions">
            {[
              'What information should be included in the title slide?',
              'How will you explain the problem statement?',
              'What is the difference between a PPT and project documentation?',
              'Why do we use workflow and architecture diagrams?',
              'How will you present your testing results?',
              'Why should you include references?',
              'How will you divide the presentation among team members?',
            ].map((question, index) => (
              <div className="pptdoc-question" key={question}>
                <span>{String(index + 1).padStart(2, '0')}</span><p>{question}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="pptdoc-finish">
          <div className="pptdoc-finish-icon">🎯</div>
          <div>
            <h2>Make Your Work Easy to Understand</h2>
            <p>
              A good presentation is not about adding more text. It is about
              explaining the right information clearly, honestly and confidently.
            </p>
            <p className="pptdoc-finish-tanglish">
              Simple-ah, clear-ah, confident-ah present pannunga. Ungaloda
              project work judges-ku easy-ah puriyanum!
            </p>
          </div>
        </footer>

        <button className="pptdoc-bottom-back" onClick={onBack} type="button">
          ← Back to All Topics
        </button>
      </div>
    </motion.main>
  );
}
