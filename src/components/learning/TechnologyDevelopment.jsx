import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ClipboardList,
  Cpu,
  Layers,
  Code2,
  FlaskConical,
  Wrench,
  Lightbulb,
  CheckCircle2,
  Sprout,
  Monitor,
  Radio,
  HeartPulse,
  Leaf,
  HelpCircle,
} from 'lucide-react';
import './TechnologyDevelopment.css';

const developmentSteps = [
  {
    number: '01',
    title: 'Understand Project Requirements',
    icon: ClipboardList,
    description:
      'Understand what the project should achieve and what users actually need.',
    tanglish:
      'Project enna achieve pannanum, users-ku enna need irukku nu first clear-ah understand pannanum.',
    points: [
      'Read and understand the problem statement.',
      'Identify the target users and their needs.',
      'List the main goals and expected output.',
    ],
    example: 'For a Smart Agriculture project, understand what farmers need to monitor in their fields.',
  },
  {
    number: '02',
    title: 'Identify Suitable Technology',
    icon: Cpu,
    description:
      'Choose suitable tools, technologies, equipment or materials based on the project domain.',
    tanglish:
      'Project domain and requirements-ku suitable-ah tools, technologies, equipment illa materials select pannanum.',
    points: [
      'Choose tools based on the actual problem.',
      'Check availability, cost and team knowledge.',
      'Select only what is needed for the prototype.',
    ],
    example: 'A soil-monitoring prototype may use a soil moisture sensor and a suitable controller.',
  },
  {
    number: '03',
    title: 'Plan Project Architecture',
    icon: Layers,
    description:
      'Decide how the different components or modules of the solution will connect and work together.',
    tanglish:
      'Project-la irukkura different components or modules epdi connect aagi work aagum nu plan pannanum.',
    points: [
      'Divide the project into smaller modules.',
      'Define the role of each component.',
      'Show how information or materials move between components.',
    ],
    example: 'For a monitoring system: Sensor → Controller → Data Display.',
  },
  {
    number: '04',
    title: 'Project Development',
    icon: Code2,
    description:
      'Convert the idea into a working model, prototype, application or system.',
    tanglish:
      'Namma idea-va working model, prototype, application illa system-ah build pannanum.',
    points: [
      'Develop one module at a time.',
      'Connect the required components.',
      'Build the core feature before adding extra features.',
    ],
    example: 'Build a basic prototype that reads soil moisture and displays the result.',
  },
  {
    number: '05',
    title: 'Testing & Validation',
    icon: FlaskConical,
    description:
      'Test whether the solution works correctly and meets the users’ requirements.',
    tanglish:
      'Namma solution correct-ah work aagudha, users-oda requirements meet aagudha nu test pannanum.',
    points: [
      'Test each module separately.',
      'Check the complete solution in real or realistic conditions.',
      'Record errors and collect feedback.',
    ],
    example: 'Check whether the soil moisture sensor gives consistent readings under different soil conditions.',
  },
  {
    number: '06',
    title: 'Final Prototype & Improvements',
    icon: Wrench,
    description:
      'Fix errors, improve important features and prepare a prototype that can be demonstrated.',
    tanglish:
      'Errors fix panni, important features improve panni, judges kitta demo panna ready-ah prototype prepare pannanum.',
    points: [
      'Fix the issues found during testing.',
      'Improve usability, reliability and clarity.',
      'Prepare a short, working demonstration.',
    ],
    example: 'Show the sensor reading, explain what it means and demonstrate how the system helps farmers.',
  },
];

const domains = [
  {
    title: 'AI / Machine Learning',
    icon: Lightbulb,
    examples: 'Python, datasets, ML models',
    note: 'Useful when the project needs prediction, classification or intelligent analysis.',
  },
  {
    title: 'Web Development',
    icon: Monitor,
    examples: 'HTML, CSS, JavaScript, React',
    note: 'Useful for websites, dashboards and online services.',
  },
  {
    title: 'IoT',
    icon: Radio,
    examples: 'Sensors, Arduino, controllers',
    note: 'Useful when physical devices need to collect or share data.',
  },
  {
    title: 'Hardware',
    icon: Cpu,
    examples: 'Microcontrollers, electronic components',
    note: 'Useful for building physical devices and working models.',
  },
  {
    title: 'Agriculture',
    icon: Sprout,
    examples: 'Sensors, monitoring systems',
    note: 'Useful for crop, soil, water and farm monitoring solutions.',
  },
  {
    title: 'Healthcare',
    icon: HeartPulse,
    examples: 'Data analysis, monitoring devices',
    note: 'Useful for health-related information and monitoring prototypes.',
  },
  {
    title: 'Environment',
    icon: Leaf,
    examples: 'Sensors, data collection tools',
    note: 'Useful for tracking environmental conditions and changes.',
  },
];

const questions = [
  'What is project development?',
  'How do you select suitable technology?',
  'What is project architecture?',
  'What is a prototype?',
  'Why is testing important?',
  'How can you improve your project after testing?',
  'What will you demonstrate to the judges?',
];

export default function TechnologyDevelopment({ onBack }) {
  return (
    <motion.main
      className="technology-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35 }}
    >
      <div className="technology-shell">
        <button className="technology-back" onClick={onBack} type="button">
          <ArrowLeft size={17} />
          <span>Back to Topics</span>
        </button>

        <header className="technology-hero">
          <div className="technology-eyebrow">
            <span className="technology-eyebrow-dot" />
            HACKATHON LEARNING · TOPIC 05
          </div>
          <div className="technology-hero-icon">
            <Cpu size={34} strokeWidth={1.7} />
          </div>
          <h1>Technology &amp; Project Development</h1>
          <p className="technology-hero-lead">
            Turn your idea into a practical solution. Learn how to plan, choose
            suitable tools, build, test and improve your project.
          </p>
          <p className="technology-hero-tanglish">
            Idea mattum irundha podhadhu nanba! Adha suitable tools use panni
            working prototype-ah develop panni test pannanum.
          </p>
          <div className="technology-hero-tags">
            <span>Plan</span>
            <span>Choose</span>
            <span>Build</span>
            <span>Test</span>
            <span>Improve</span>
          </div>
        </header>

        <section className="technology-section">
          <div className="technology-section-heading">
            <span className="technology-section-kicker">THE DEVELOPMENT FLOW</span>
            <h2>6 Steps to Develop Your Project</h2>
            <p>Follow these steps to move from an idea to a demonstrable prototype.</p>
          </div>

          <div className="technology-steps">
            {developmentSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  className="technology-step-card"
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                >
                  <div className="technology-step-top">
                    <span className="technology-step-number">{step.number}</span>
                    <span className="technology-step-icon"><Icon size={21} /></span>
                  </div>
                  <h3>{step.title}</h3>
                  <p className="technology-step-description">{step.description}</p>
                  <p className="technology-tanglish"><strong>Tanglish:</strong> {step.tanglish}</p>
                  <ul className="technology-point-list">
                    {step.points.map((point) => (
                      <li key={point}><CheckCircle2 size={15} /> <span>{point}</span></li>
                    ))}
                  </ul>
                  <div className="technology-example">
                    <strong>Example</strong>
                    <p>{step.example}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="technology-section technology-domain-section">
          <div className="technology-section-heading">
            <span className="technology-section-kicker">CHOOSE WHAT FITS</span>
            <h2>Technology Depends on Your Project Domain</h2>
            <p>
              Different problems need different approaches. These are examples,
              not compulsory technology choices.
            </p>
          </div>

          <div className="technology-domain-grid">
            {domains.map((domain) => {
              const Icon = domain.icon;
              return (
                <article className="technology-domain-card" key={domain.title}>
                  <div className="technology-domain-icon"><Icon size={20} /></div>
                  <h3>{domain.title}</h3>
                  <p className="technology-domain-examples">{domain.examples}</p>
                  <p>{domain.note}</p>
                </article>
              );
            })}
          </div>
          <div className="technology-note">
            <Lightbulb size={19} />
            <p>
              <strong>Remember:</strong> Don't select a technology just because
              it is popular. Select it because it helps solve your problem and
              your team can use it within the available time and resources.
              <br />
              <span>Tanglish: Trend-ah irukku nu technology choose panna vendam.
              Problem-ku useful-ah irukkanum; team-ku use panna theriyanum.</span>
            </p>
          </div>
        </section>

        <section className="technology-section">
          <div className="technology-section-heading">
            <span className="technology-section-kicker">PRACTICAL EXAMPLE</span>
            <h2>Smart Agriculture Monitoring System</h2>
            <p>See how the six development steps can be applied to one project.</p>
          </div>

          <div className="technology-case-study">
            <div className="technology-case-intro">
              <div className="technology-case-badge"><Sprout size={18} /> PROJECT EXAMPLE</div>
              <h3>Monitor soil moisture to support farmers</h3>
              <p>
                Farmers may find it difficult to know when the soil needs
                watering. A prototype can measure soil moisture and display
                the reading.
              </p>
              <p className="technology-tanglish">
                Farmers-ku soil-la water level eppadi irukku nu therinjukka
                kashtama irukkalam. Adha monitor panna oru prototype create pannalam.
              </p>
            </div>
            <div className="technology-case-flow">
              <div className="technology-flow-item">
                <span>01</span><strong>Problem</strong><p>Soil moisture is difficult to monitor manually.</p>
              </div>
              <div className="technology-flow-item">
                <span>02</span><strong>Solution</strong><p>Create a soil moisture monitoring prototype.</p>
              </div>
              <div className="technology-flow-item">
                <span>03</span><strong>Development</strong><p>Connect a moisture sensor to a suitable controller.</p>
              </div>
              <div className="technology-flow-item">
                <span>04</span><strong>Testing</strong><p>Check readings under different soil conditions.</p>
              </div>
              <div className="technology-flow-item">
                <span>05</span><strong>Final Demo</strong><p>Show readings and explain how they can help the user.</p>
              </div>
            </div>
            <div className="technology-case-footer">
              <CheckCircle2 size={18} />
              <p>
                <strong>Expected demo:</strong> A working prototype that reads
                soil moisture and displays the result. Explain that this is a
                prototype; don't claim it is a complete farm-ready product.
              </p>
            </div>
          </div>
        </section>

        <section className="technology-section">
          <div className="technology-section-heading">
            <span className="technology-section-kicker">CHECK YOUR UNDERSTANDING</span>
            <h2>Practice Questions</h2>
            <p>Try answering these questions in your own words.</p>
          </div>
          <div className="technology-questions">
            {questions.map((question, index) => (
              <div className="technology-question" key={question}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{question}</p>
                <HelpCircle size={17} />
              </div>
            ))}
          </div>
        </section>

        <footer className="technology-completion">
          <div className="technology-completion-icon"><CheckCircle2 size={25} /></div>
          <div>
            <h2>Idea to Prototype — That's Project Development!</h2>
            <p>
              Plan carefully, build the core solution, test it and improve it
              before your final presentation.
            </p>
            <p className="technology-completion-tanglish">
              Small-ah start panni, test panni, improve panni final demo ready pannunga!
            </p>
          </div>
        </footer>

        <button className="technology-bottom-back" onClick={onBack} type="button">
          <ArrowLeft size={17} /> Back to All Topics
        </button>
      </div>
    </motion.main>
  );
}
