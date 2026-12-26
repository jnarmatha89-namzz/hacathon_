import { motion } from 'framer-motion';
import './WinningStrategies.css';

const STRATEGIES = [
  {
    no: '01', icon: '🎯', title: 'Choose a Real & Relevant Problem',
    points: [
      'Select a problem that affects identifiable people or a real process.',
      'Understand the root cause instead of focusing only on visible symptoms.',
      'Use observations, interviews, surveys or reliable evidence where possible.',
      'Explain why solving this problem matters now.',
    ],
    tanglish: 'Problem interesting-ah irundha mattum podhadhu. Real-ah yaar affect aaguranga, yen indha problem important-nu evidence-oda explain pannunga.',
  },
  {
    no: '02', icon: '💡', title: 'Show a Clear Innovation',
    points: [
      'Study existing solutions before claiming your idea is new.',
      'Explain what is different, improved or more useful in your approach.',
      'Focus on the user benefit, not just the number of features.',
      'A simple, well-explained improvement can be more valuable than unnecessary complexity.',
    ],
    tanglish: 'Already irukkura solution enna pannudhu-nu study pannunga. Unga idea-la enna improvement irukku-nu clear-ah sollunga.',
  },
  {
    no: '03', icon: '🛠️', title: 'Build a Feasible Working Prototype',
    points: [
      'Prioritise the main feature that proves your idea can work.',
      'Build a small end-to-end workflow before adding extra features.',
      'Test with realistic inputs and different situations.',
      'Be honest about incomplete, simulated or planned features.',
    ],
    tanglish: 'Ella features-um build panna try panni half-finish panna vendam. Main feature correct-ah work aagura prototype first ready pannunga.',
  },
  {
    no: '04', icon: '👥', title: 'Work as One Team',
    points: [
      'Assign responsibilities based on each member’s strengths.',
      'Set short milestones and review progress regularly.',
      'Share project knowledge so the team is not dependent on one person.',
      'Practise smooth handovers between team members.',
    ],
    tanglish: 'Work divide pannunga; aana project knowledge oruthar kitta mattum irukka koodadhu. Ellarum overall idea therinjirukkanum.',
  },
  {
    no: '05', icon: '📊', title: 'Use Evidence & Explain Impact',
    points: [
      'Show user feedback, test cases, measurements or a clear demonstration when available.',
      'Explain who benefits and how the solution changes their experience.',
      'Separate measured results from expected or future benefits.',
      'Mention limitations and realistic next steps.',
    ],
    tanglish: 'Impact pathi just claim pannaama, survey, testing, feedback irundha show pannunga. Expected result and actual result rendayum separate-ah sollunga.',
  },
  {
    no: '06', icon: '🎤', title: 'Practise a Strong Presentation',
    points: [
      'Explain the problem, solution, working process and impact in a logical order.',
      'Keep slides readable and avoid paragraphs of text.',
      'Demonstrate the core workflow instead of reading every slide.',
      'Rehearse within the event’s actual time limit.',
    ],
    tanglish: 'PPT-ah read pannaama, story maari problem → solution → demo → impact order-la explain pannunga. Time limit-kulla practise pannunga.',
  },
];

const MISTAKES = [
  ['🚫', 'Choosing a vague problem', 'The problem is too broad and the affected users are unclear.', 'Narrow it to one specific user group and situation.'],
  ['🚫', 'Copying an existing idea', 'The team cannot explain what is different from current solutions.', 'Research existing solutions and state your genuine improvement.'],
  ['🚫', 'Too many unfinished features', 'The prototype has many buttons but the main workflow does not work.', 'Complete and test one important end-to-end feature first.'],
  ['🚫', 'Ignoring user needs', 'The solution is based only on assumptions without checking with users.', 'Talk to intended users and use their feedback to refine the idea.'],
  ['🚫', 'Unclear project claims', 'A planned or simulated feature is presented as a fully working feature.', 'Clearly label what is implemented, simulated and planned.'],
  ['🚫', 'Poor teamwork', 'Only one member understands or presents the whole project.', 'Share knowledge and give every member a meaningful role.'],
  ['🚫', 'Reading crowded slides', 'Judges struggle to follow long paragraphs and tiny text.', 'Use short points, clear visuals and explain in your own words.'],
  ['🚫', 'No backup or testing', 'A network, device or demo issue stops the presentation.', 'Test early and keep offline slides, screenshots or a demo recording.'],
];

const JUDGING_AREAS = [
  ['Problem relevance', 'Is the problem clear, meaningful and supported by evidence?'],
  ['Innovation', 'What is useful or different about the proposed approach?'],
  ['Feasibility', 'Can the solution realistically be developed and used?'],
  ['Prototype & execution', 'Does the demonstration prove the main workflow?'],
  ['Impact', 'Who benefits and what difference can the solution make?'],
  ['Presentation & teamwork', 'Can the team explain the work clearly and answer questions?'],
];

const PLAN = [
  ['Understand', 'Confirm the problem, users and event requirements.'],
  ['Plan', 'Choose the core solution, divide roles and set milestones.'],
  ['Build', 'Create the smallest useful working prototype.'],
  ['Validate', 'Test the main workflow and collect feedback if possible.'],
  ['Prepare', 'Finish slides, practise the demo and prepare backups.'],
];

export default function WinningStrategies({ onBack }) {
  return (
    <motion.main
      className="winning-page"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28 }}
    >
      <div className="ws-shell">
        <button className="ws-back" onClick={onBack}>← Back to Learning</button>

        <header className="ws-hero">
          <span className="ws-kicker">STEP 08 · MAKE YOUR IDEA STAND OUT</span>
          <div className="ws-trophy">🏆</div>
          <h1>Winning Strategies <em>& Common Mistakes</em></h1>
          <p>
            Learn how to strengthen your idea, build a realistic prototype,
            work as a team and present your project effectively.
          </p>
          <p className="ws-tanglish">
            Hackathon-la win panna idea mattum podhadhu; problem understanding,
            execution, teamwork and presentation ellame important.
          </p>
          <div className="ws-tags">
            <span>Smart Planning</span><span>Innovation</span><span>Execution</span><span>Judges Perspective</span>
          </div>
        </header>

        <section className="ws-section">
          <div className="ws-heading">
            <span>STRATEGIES THAT HELP</span>
            <h2>6 Practical Winning Strategies</h2>
            <p>These are preparation principles, not a guarantee of winning. Always follow the specific hackathon rules and judging rubric.</p>
          </div>
          <div className="ws-strategy-grid">
            {STRATEGIES.map((item, index) => (
              <motion.article
                className="ws-strategy-card"
                key={item.no}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.28, delay: (index % 2) * 0.05 }}
              >
                <div className="ws-card-top">
                  <span className="ws-number">{item.no}</span>
                  <span className="ws-card-icon">{item.icon}</span>
                </div>
                <h3>{item.title}</h3>
                <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <p className="ws-tanglish"><strong>Tanglish:</strong> {item.tanglish}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="ws-section">
          <div className="ws-heading">
            <span>LEARN FROM THESE</span>
            <h2>8 Common Mistakes to Avoid</h2>
            <p>Understand the mistake, why it causes trouble and what to do instead.</p>
          </div>
          <div className="ws-mistake-list">
            {MISTAKES.map(([icon, title, problem, fix], index) => (
              <article className="ws-mistake" key={title}>
                <div className="ws-mistake-icon">{icon}</div>
                <div className="ws-mistake-content">
                  <h3>{String(index + 1).padStart(2, '0')}. {title}</h3>
                  <p>{problem}</p>
                  <div><strong>Better approach:</strong> {fix}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ws-section">
          <div className="ws-heading">
            <span>THINK LIKE A JUDGE</span>
            <h2>Common Judging Areas</h2>
            <p>Exact criteria and weightage differ by event. Read the official rubric first.</p>
          </div>
          <div className="ws-judge-grid">
            {JUDGING_AREAS.map(([title, description], index) => (
              <div className="ws-judge-card" key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="ws-section">
          <div className="ws-heading">
            <span>FROM IDEA TO FINAL DEMO</span>
            <h2>A Simple Hackathon Work Plan</h2>
            <p>Adjust this sequence to the duration and checkpoints of your event.</p>
          </div>
          <div className="ws-plan">
            {PLAN.map(([title, description], index) => (
              <div className="ws-plan-step" key={title}>
                <div className="ws-plan-marker">{index + 1}</div>
                <div><h3>{title}</h3><p>{description}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="ws-section">
          <div className="ws-heading">
            <span>PRACTICAL EXAMPLE</span>
            <h2>Smart College Bus Tracking System</h2>
            <p>How can the team make this project stronger during a hackathon?</p>
          </div>
          <div className="ws-example">
            <div className="ws-example-column">
              <span className="ws-example-label">GOOD APPROACH</span>
              <h3>What the team should do</h3>
              <ul>
                <li>Talk to students and identify the difficulty in knowing bus arrival information.</li>
                <li>Study current options such as fixed timetables and manual updates.</li>
                <li>Build one clear route-to-arrival information workflow.</li>
                <li>Test the prototype and record what worked and what did not.</li>
                <li>Explain the need for a GPS source for genuine live tracking.</li>
              </ul>
            </div>
            <div className="ws-example-column ws-example-avoid">
              <span className="ws-example-label">AVOID THIS</span>
              <h3>What the team should not do</h3>
              <ul>
                <li>Claim that all college buses are tracked if only one sample route is shown.</li>
                <li>Call a fixed sample location real-time GPS tracking.</li>
                <li>Show buttons or alerts that do not work in the prototype.</li>
                <li>Present expected benefits as measured results without testing.</li>
                <li>Ignore questions about connectivity, location updates and limitations.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="ws-section">
          <div className="ws-heading">
            <span>QUICK SELF-CHECK</span>
            <h2>Before Submitting Your Project</h2>
          </div>
          <div className="ws-checklist">
            {[
              'Our problem and target users are clearly defined.',
              'We have checked existing solutions.',
              'Our innovation or improvement is easy to explain.',
              'The main prototype workflow has been tested.',
              'We can explain limitations honestly.',
              'Every member knows the project and their role.',
              'Our presentation follows the event rules and time limit.',
              'We have a backup for the final demonstration.',
            ].map((item) => <div className="ws-check" key={item}><span>✓</span>{item}</div>)}
          </div>
        </section>

        <section className="ws-finish">
          <span>YOUR HACKATHON JOURNEY</span>
          <h2>Think clearly. Build wisely. Present confidently.</h2>
          <p>Winning is never guaranteed. A meaningful problem, honest execution and clear teamwork make your project stronger.</p>
          <button onClick={onBack}>← Back to All Topics</button>
        </section>
      </div>
    </motion.main>
  );
}
