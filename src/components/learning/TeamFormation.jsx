import { motion } from 'framer-motion';
import './TeamFormation.css';

const ROLES = [
  {
    number: '01',
    icon: '🧭',
    image: 'https://images.openai.com/static-rsc-4/DYMwq9exlK1RQf9phrKh4NojCe8xdaTamsbhjYRWunsjOqzd5CaQooo605dpZHaHN96SaVCWPoa7cnaKfxOx0WrW62-qTpKpjIA6JsRtKclUObp9VqoZZR2EfsD8qQxbkTfuWc-T2BScKr_opJwTAHSg5c1mCghtvkBNlvnnCC0?purpose=inline',
    imageAlt: 'Students collaborating during a hackathon',
    title: 'Team Leader / Coordinator',
    points: [
      'Guides the team and manages activities.',
      'Assigns responsibilities and tracks progress.',
    ],
    tanglish: 'Team members ah coordinate panni, work correct ah nadakkudha nu monitor pannuvanga.',
  },
  {
    number: '02',
    icon: '🔍',
    image: 'https://images.openai.com/static-rsc-4/JSXK4CilMZwCAsCvaaAmE0fPcrGyzCeOMdZHkCv0ZCqG6KUjQgR1b-4E0dQxEYCJWA9yZO26DlE_qjpVGsHrua-iWBiSj5sr5xPmqkxCSeDdChIEOFkz0GdsMWFy3FoQn71uS8wafRsMpmgenz-CMDIEp4hoUn4Y07Z4XcFX1Kc?purpose=inline',
    imageAlt: 'People discussing a real-world problem',
    title: 'Researcher / Problem Analyst',
    points: [
      'Identifies the real-world problem.',
      'Studies users, existing solutions and root causes.',
    ],
    tanglish: 'Problem ah deep ah research panni, actual need enna nu identify pannuvanga.',
  },
  {
    number: '03',
    icon: '💡',
    image: 'https://images.openai.com/static-rsc-4/y9HkSUjMRAiQzmyUriUd67Yzh1Qb5KMqDbUgnRJaMGAV0HLzNJrNzBdFGjq8aoo7MD8h0Z779el3k8hHswaPRzH93shQZbrtSa_gau3u6UaxhUh3NhS2my8mEmRXHsCLeeJXRusW25ACEcoTeuqPTWc8oCyX20c-d_vPV3LOc7c?purpose=inline',
    imageAlt: 'Students brainstorming creative solutions',
    title: 'Idea Creator / Innovator',
    points: [
      'Generates creative ideas.',
      'Suggests possible solutions.',
    ],
    tanglish: 'Problem ku different ah innovative solution ideas suggest pannuvanga.',
  },
  {
    number: '04',
    icon: '🎨',
    image: 'https://images.openai.com/static-rsc-4/8fVaStXm5b4vmiSnznS09pLDAConc4zCMLw_bgwYHkADru2PW1qHTbMCPA5l6-4xXpsAmpxjaot0lXlikl3gewA2ke6tb0tE1UO0aWE2J-qss6ci_4mnux-7TYCa0Cn3BVSaqnvqiPzyaSxcw_i7Ku7WSNiAB5zoaBRC5rzw8qY?purpose=inline',
    imageAlt: 'Designer creating a visual prototype',
    title: 'Designer / Prototype Creator',
    points: [
      'Creates designs, diagrams, models or prototypes.',
      'Makes the solution easy to understand.',
    ],
    tanglish: 'Idea epdi work aagum nu design, model or prototype create pannuvanga.',
  },
  {
    number: '05',
    icon: '🛠️',
    image: 'https://images.openai.com/static-rsc-4/HIjhyJdie9rdsqRbqoD5CgOb0abp_jrMzeRYQVAU71j9g88UhdqInbZbkItTEUZ_BUkHW00qB4Zzd4b4dY_LkdDz6_XQLkbMxlOwEuekIWiVBur4I3PlXru7BPsxc-r5bhvTFZowO6m6CxFL_QGjT7zbeEf4IFHnf167wzHlGKA?purpose=inline',
    imageAlt: 'Engineering student building a practical prototype',
    title: 'Implementation / Technical Member',
    points: [
      'Builds or develops the proposed solution.',
      'Works with suitable tools, technology or materials.',
    ],
    tanglish: 'Team oda solution ah practical ah implement pannuvanga. Idhu software mattum illa; hardware, model or other methods um irukkalam.',
  },
  {
    number: '06',
    icon: '📊',
    image: 'https://images.openai.com/static-rsc-4/6rfB7-Q7SvRNMfuq-3KhH7AHeE8IKrUsJhe1L8BpLRbC5Xs9dafA8n677VhJYDVs-FN3WCvkZ_QMX8w5PN4ZYnID7QB9WJ7RLKElbvX7JvoXt8TmLreSKkWqlF6ZLH2NctKaRbSRme9_0-czNQ-B_yP--H15NUAG2ScpMFbNyAo?purpose=inline',
    imageAlt: 'Student preparing a project presentation',
    title: 'Documentation / Presentation Member',
    points: [
      'Prepares PPT, reports and project documentation.',
      'Explains the project clearly to judges.',
    ],
    tanglish: 'Project details, PPT, report prepare panni judges kitta clear ah present pannuvanga.',
  },
];

export default function TeamFormation({ onBack }) {
  return (
    <motion.section
      className="team-study-page"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
    >
      <button className="problem-back" onClick={onBack}>
        ← Back to Learning
      </button>

      <header className="team-study-hero">
        <span className="learning-label">STEP 04 · TEAMWORK</span>
        <h1>Team Formation <em>&amp; Roles</em></h1>
        <p>
          Hackathons involve different domains such as AI, healthcare,
          agriculture, education, business, social impact and hardware.
          Build a balanced team with people who bring different strengths.
        </p>
        <div className="team-language-note">
          🌐 Every lesson includes English and Tanglish explanations.
        </div>
      </header>

      <section className="team-intro-section">
        <span className="topic-tag">COMMON HACKATHON TEAM ROLES</span>
        <h2>Different Skills. One Team. One Goal.</h2>
        <div className="team-language-grid">
          <article>
            <h3>🇬🇧 English</h3>
            <p>
              Hackathon team roles should not focus only on software
              developers. Every hackathon needs people who can understand
              problems, generate ideas, design solutions, implement them
              and communicate the results.
            </p>
          </article>
          <article>
            <h3>💬 Tanglish</h3>
            <p>
              Hackathon team na software developers mattum irukkanum nu
              illa. Problem understand panravanga, ideas create panravanga,
              design panravanga, solution implement panravanga, presentation
              panravanga nu different skills irukkura members thevai.
            </p>
          </article>
        </div>
      </section>

      <section className="team-roles-section">
        <div className="team-section-heading">
          <span className="learning-label">SIX COMMON POSITIONS</span>
          <h2>Common Hackathon Team Roles</h2>
          <p>
            These positions can be adapted for almost every type of
            hackathon, regardless of the project domain.
          </p>
        </div>

        <div className="team-role-grid">
          {ROLES.map((role) => (
            <motion.article
              className="team-role-card"
              key={role.number}
              whileHover={{ y: -4 }}
            >
              <div className="team-role-image-wrap">
                <img
                  className="team-role-image"
                  src={role.image}
                  alt={role.imageAlt}
                  loading="lazy"
                />
              </div>
              <div className="team-role-top">
                <span className="team-role-number">{role.number}</span>
                <span className="team-role-icon">{role.icon}</span>
              </div>
              <h3>{role.title}</h3>
              <div className="team-role-copy">
                <div>
                  <span>🇬🇧 ENGLISH</span>
                  <ul>
                    {role.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
                <div>
                  <span>💬 TANGLISH</span>
                  <p>{role.tanglish}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="team-example-section">
        <span className="learning-label">PRACTICAL EXAMPLE</span>
        <h2>Example: 6-Member Hackathon Team</h2>
        <p className="team-example-description">
          A team can divide responsibilities like this while working on
          a hackathon project.
        </p>
        <div className="team-example-table-wrap">
          <table className="team-example-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Responsibility</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Member 1</td><td>Team Leader</td></tr>
              <tr><td>Member 2</td><td>Researcher</td></tr>
              <tr><td>Member 3</td><td>Idea Creator</td></tr>
              <tr><td>Member 4</td><td>Designer / Prototype Creator</td></tr>
              <tr><td>Member 5</td><td>Implementation Member</td></tr>
              <tr><td>Member 6</td><td>Documentation / Presenter</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="team-important-section">
        <div className="team-final-tip">
          <strong>💡 Important</strong>
          <p>
            These are not fixed positions. One person can handle multiple
            responsibilities, depending on team size and skills. A hackathon
            team should select roles based on the problem statement and
            competition requirements.
          </p>
          <p className="team-tanglish">
            Indha roles fixed illa. Team size and members-oda skills base
            panni, oruthar multiple responsibilities handle pannalam.
            Problem statement and competition rules-ku suitable-ah roles
            decide pannanum.
          </p>
        </div>
      </section>

      <section className="team-practice-section">
        <span className="learning-label">YOUR TURN TO PRACTICE</span>
        <h2>Build Your Own Hackathon Team</h2>
        <p>
          Think about your team members and assign the most suitable
          responsibilities to each person.
        </p>
        <div className="team-practice-list">
          {[
            'Who will coordinate the team?',
            'Who will research the problem?',
            'Who will suggest creative ideas?',
            'Who will design or create the prototype?',
            'Who will implement the solution?',
            'Who will prepare the PPT and present to judges?',
          ].map((question, index) => (
            <div className="team-practice-item" key={question}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{question}</p>
            </div>
          ))}
        </div>
        <div className="team-final-tip">
          <strong>🚀 My Suggestion</strong>
          <p>
            Use these six common positions instead of only software-related
            roles. This makes the lesson suitable for students participating
            in any domain of hackathon.
          </p>
          <p className="team-tanglish">
            Software-related roles mattum focus pannama, indha six common
            positions use pannunga. Appo different domains-la participate
            panra students-kum indha lesson useful-ah irukkum.
          </p>
        </div>
      </section>
    </motion.section>
  );
}
