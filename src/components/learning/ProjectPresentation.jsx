import { motion } from 'framer-motion';
import './ProjectPresentation.css';

const PRESENTATION_STEPS = [
  {
    number: '01',
    icon: '🧭',
    title: 'Prepare Before You Present',
    points: [
      'Read the event rules, judging criteria and time limit.',
      'Decide who will introduce, explain, demonstrate and answer questions.',
      'Test the prototype, internet, power supply, projector and required equipment.',
      'Keep the PPT, demo files and a short backup video ready.',
    ],
    tanglish: 'Presentation start aagurathukku munnaadi time limit, rules, team roles ellam clear-ah decide pannunga. Demo once full-ah test pannunga.',
  },
  {
    number: '02',
    icon: '🎤',
    title: 'Opening & Team Introduction',
    points: [
      'Greet the judges and introduce your team.',
      'State the project title clearly.',
      'Use one short sentence to explain what your project does.',
      'Start with a relatable situation or user problem.',
    ],
    tanglish: 'First confident-ah greet pannunga. Team name, project title, project purpose short-ah sollunga. Long introduction avoid pannunga.',
  },
  {
    number: '03',
    icon: '🔎',
    title: 'Explain the Problem & Solution',
    points: [
      'Describe the real-world problem and who is affected.',
      'Explain why the problem matters using research or observations.',
      'Present your proposed solution and its main features.',
      'Clearly explain what is new or useful about your approach.',
    ],
    tanglish: 'Problem enna, yaar affect aaguranga, unga solution epdi help pannum-nu simple-ah explain pannunga. Evidence irundha mention pannunga.',
  },
  {
    number: '04',
    icon: '🖥️',
    title: 'Live Project Demonstration',
    points: [
      'Show the working prototype instead of only describing it.',
      'Demonstrate one complete user journey from start to result.',
      'Explain each important screen, model, device or physical component.',
      'Use realistic sample data and identify simulated features honestly.',
    ],
    tanglish: 'Project work aaguradha judges-ku kaamikkanum. Start-to-end oru complete workflow demo pannunga. Simulation use pannina adhu demo data-nu clear-ah sollunga.',
  },
  {
    number: '05',
    icon: '👥',
    title: 'Team Member Presentation',
    points: [
      'Give each member a clear speaking responsibility.',
      'Let the relevant member explain their contribution.',
      'Keep handovers short and smooth.',
      'Every member should understand the overall project, not only their own task.',
    ],
    tanglish: 'Oru member mattum full-ah pesa vendam. Each member avanga contribution explain pannattum. Aana ellarukkum overall project theriyanum.',
  },
  {
    number: '06',
    icon: '🛟',
    title: 'Demo Backup & Technical Issues',
    points: [
      'Keep screenshots or a short recorded demo as a backup.',
      'Save a local copy of slides and essential files.',
      'Prepare sample data if a live external service is unavailable.',
      'If something fails, explain calmly what happened and show the backup evidence.',
    ],
    tanglish: 'Internet/server issue vandha panic aaga vendam. Offline PPT, screenshots, recorded demo, sample data backup-ah ready-ah vachirunga.',
  },
  {
    number: '07',
    icon: '❓',
    title: 'Judges Q&A',
    points: [
      'Listen to the full question before answering.',
      'Answer directly and support your answer with project details.',
      'If you do not know, be honest and explain how you would investigate it.',
      'Do not claim that an unbuilt feature is already working.',
    ],
    tanglish: 'Question full-ah kelunga. Therinja clear-ah answer pannunga. Theriyalana guess pannaama honest-ah solli, epdi solve pannuveenga-nu explain pannunga.',
  },
  {
    number: '08',
    icon: '🏁',
    title: 'Closing & Final Message',
    points: [
      'Summarize the problem, solution and expected impact.',
      'Mention the next improvement or future scope.',
      'Thank the judges and invite questions.',
      'Finish within the allotted time.',
    ],
    tanglish: 'Last-la unga solution oda impact and future improvement short-ah solli, judges-ku thanks solli finish pannunga.',
  },
];

const DEMO_FLOW = [
  ['01', 'Start', 'Open the project and introduce the user or situation.'],
  ['02', 'Input', 'Show what information the user enters or what data the system receives.'],
  ['03', 'Process', 'Explain what happens behind the scenes in simple terms.'],
  ['04', 'Output', 'Show the result, recommendation, alert, model or physical response.'],
  ['05', 'Impact', 'Explain how this result helps the intended user.'],
];

const SAMPLE_QUESTIONS = [
  {
    q: 'What problem does your project solve?',
    a: 'Our project addresses the difficulty students face in knowing the expected arrival of their college bus. It aims to make travel planning easier by providing bus and arrival information.',
  },
  {
    q: 'Who will benefit from this project?',
    a: 'College students, transport coordinators and the college administration can benefit from better access to bus information.',
  },
  {
    q: 'How does the live tracking work?',
    a: 'A GPS-enabled device or a reliable location source sends bus coordinates to the system. The application uses that information to display the bus location. In our prototype, any simulated location must be clearly identified as demo data.',
  },
  {
    q: 'What happens if the internet is unavailable?',
    a: 'The live update may not be available. We can show the last available information or use a prepared offline demonstration, and explain this limitation clearly.',
  },
  {
    q: 'What is the future scope?',
    a: 'Possible improvements include route alerts, estimated arrival calculations, multiple bus support and integration with the college transport process.',
  },
];

export default function ProjectPresentation({ onBack }) {
  return (
    <motion.main
      className="project-presentation-page"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28 }}
    >
      <div className="pp-shell">
        <button className="pp-back" onClick={onBack}>← Back to Learning</button>

        <header className="pp-hero">
          <span className="pp-kicker">STEP 07 · COMMUNICATE YOUR IDEA</span>
          <div className="pp-hero-icon">🎤</div>
          <h1>Project Presentation <em>& Demo</em></h1>
          <p>
            Learn how to explain your project, demonstrate the working prototype,
            involve your team and answer judges confidently.
          </p>
          <p className="pp-tanglish">
            Project build pannadhu mattum podhadhu; adha judges-ku clear-ah
            explain panni, working demo kaamikkanum.
          </p>
          <div className="pp-tags">
            <span>Presentation</span><span>Live Demo</span><span>Teamwork</span><span>Judges Q&A</span>
          </div>
        </header>

        <section className="pp-section">
          <div className="pp-section-heading">
            <span>THE PRESENTATION PROCESS</span>
            <h2>8 Steps to Present Your Project</h2>
            <p>Use these steps as a guide. Follow the event's actual time limit and judging instructions.</p>
          </div>

          <div className="pp-step-list">
            {PRESENTATION_STEPS.map((step, index) => (
              <motion.article
                className="pp-step-card"
                key={step.number}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.3, delay: (index % 3) * 0.04 }}
              >
                <div className="pp-step-number">{step.number}</div>
                <div className="pp-step-body">
                  <div className="pp-step-title">
                    <span>{step.icon}</span><h3>{step.title}</h3>
                  </div>
                  <ul>{step.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <div className="pp-tanglish"><strong>Tanglish:</strong> {step.tanglish}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="pp-section">
          <div className="pp-section-heading">
            <span>LIVE DEMO METHOD</span>
            <h2>How to Demonstrate Any Project</h2>
            <p>Show one complete workflow. This structure works for software, hardware, AI, agriculture, healthcare and other project domains.</p>
          </div>
          <div className="pp-demo-flow">
            {DEMO_FLOW.map(([number, title, description], index) => (
              <div className="pp-demo-item" key={number}>
                <div className="pp-demo-number">{number}</div>
                <div><h3>{title}</h3><p>{description}</p></div>
                {index < DEMO_FLOW.length - 1 && <span className="pp-demo-arrow">↓</span>}
              </div>
            ))}
          </div>
          <div className="pp-note">
            <span>💡</span>
            <p><strong>Important:</strong> Demonstrate only the features that are actually implemented. If a feature is simulated, under development or shown using sample data, tell the judges clearly.</p>
          </div>
        </section>

        <section className="pp-section">
          <div className="pp-section-heading">
            <span>PRACTICAL EXAMPLE</span>
            <h2>Smart College Bus Tracking System</h2>
            <p>Sample presentation and demo flow using the same project idea from the earlier case study and sample PPT.</p>
          </div>

          <div className="pp-example-grid">
            <article className="pp-example-card">
              <span className="pp-example-label">OPENING SCRIPT</span>
              <h3>How to Start</h3>
              <blockquote>
                Good morning respected judges. We are Team [Team Name]. Our project
                is Smart College Bus Tracking System. Many students are unsure
                about the arrival time of their college bus and may have to wait
                without reliable updates. Our project aims to make bus information
                easier to access through a simple tracking interface.
              </blockquote>
              <p className="pp-tanglish">Tanglish idea: First greet pannunga, team name sollunga, apram problem and project purpose-ah 2–3 sentences-la introduce pannunga.</p>
            </article>

            <article className="pp-example-card">
              <span className="pp-example-label">LIVE DEMO SCRIPT</span>
              <h3>What to Show</h3>
              <ol>
                <li>Open the student view and show the available bus route.</li>
                <li>Select a route and show the bus location or clearly labelled sample location.</li>
                <li>Show the displayed arrival information.</li>
                <li>Show a notification or delay update if it is implemented.</li>
                <li>Explain how the information helps students plan their travel.</li>
              </ol>
              <p className="pp-tanglish">Tanglish idea: App open panni route select pannunga; location, arrival details, notification features irundha live-ah kaaminga.</p>
            </article>
          </div>

          <div className="pp-script">
            <span className="pp-example-label">CLOSING SCRIPT</span>
            <p>
              To conclude, our project aims to reduce uncertainty in students'
              daily travel by making bus information easier to access. In the
              future, we plan to improve arrival estimates and add more route
              notifications. Thank you. We are happy to answer your questions.
            </p>
          </div>
        </section>

        <section className="pp-section">
          <div className="pp-section-heading">
            <span>JUDGES INTERACTION</span>
            <h2>Common Questions & Sample Answers</h2>
            <p>Understand the answer structure and adapt it to your actual project implementation.</p>
          </div>
          <div className="pp-qa-list">
            {SAMPLE_QUESTIONS.map((item, index) => (
              <details className="pp-qa" key={item.q}>
                <summary><span>Q{index + 1}</span>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="pp-section">
          <div className="pp-section-heading">
            <span>BEFORE YOU FACE THE JUDGES</span>
            <h2>Final Presentation Checklist</h2>
          </div>
          <div className="pp-check-grid">
            {[
              'PPT opens correctly and follows the event format.',
              'Prototype and required equipment are tested.',
              'Each member knows their speaking responsibility.',
              'Demo data and simulated features are labelled honestly.',
              'Offline screenshots, video or local backup are ready.',
              'Team has practised within the time limit.',
              'All members can explain the overall project.',
              'Closing summary and Q&A preparation are ready.',
            ].map((item) => <div className="pp-check-item" key={item}><span>✓</span>{item}</div>)}
          </div>
        </section>

        <section className="pp-finish">
          <span>YOU ARE READY TO PRESENT</span>
          <h2>Build it. Show it. Explain its impact.</h2>
          <p>Confidence comes from preparation and practice — not from memorising every sentence.</p>
          <button onClick={onBack}>← Back to All Topics</button>
        </section>
      </div>
    </motion.main>
  );
}
