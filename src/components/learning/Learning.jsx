import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sprout,
  HeartPulse,
  Recycle,
  GraduationCap,
  BusFront,
  Droplets,
  Landmark,
  Globe2,
  Lightbulb,
  Pin,
  Users,
  Search,
  Wrench,
  AlertTriangle,
  ClipboardList,
  Target,
  CheckCircle2,
  MessageCircle,
  MapPin,
  Clock3,
  Bell,
  UserRound,
  Settings,
  Code2,
  BarChart3,
  Star,
  Rocket,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';
import './Learning.css';
import TeamFormation from './TeamFormation.jsx';
import TechnologyDevelopment from './TechnologyDevelopment.jsx';
import PptDocumentation from './PptDocumentation.jsx';
import ProjectPresentation from './ProjectPresentation.jsx';
import WinningStrategies from './WinningStrategies.jsx';
import SectionMenu from './SectionMenu.jsx';


// ==========================================
// ALL LEARNING TOPICS
// ==========================================

const TOPICS = [
  {
    number: '01',
    title: 'Problem Selection',
    description: 'Learn how to identify real-world problems and choose the right problem statement for your hackathon.',
    icon: Sprout,
    tag: 'Start Here',
  },
  {
    number: '02',
    title: 'Problem Case Study',
    description: 'Understand the root cause, affected users, existing solutions and limitations of a selected problem.',
    icon: Search,
    tag: 'Research',
  },
  {
    number: '03',
    title: 'Solution Case Study',
    description: 'Explore innovative solutions, feasibility, benefits and real-world impact.',
    icon: Lightbulb,
    tag: 'Innovation',
  },
  {
    number: '04',
    title: 'Team Formation & Roles',
    description: 'Understand common hackathon team responsibilities and how members work together across different project domains.',
    icon: Users,
    tag: 'Teamwork',
  },
  {
    number: '05',
    title: 'Technology & Project Development',
    description: 'Understand project requirements, choose suitable tools, plan components, build, test and improve your prototype.',
    icon: Code2,
    tag: 'Development',
  },
  {
    number: '06',
    title: 'PPT & Documentation',
    description: 'Prepare professional presentations, project documentation, diagrams and workflow explanations.',
    icon: ClipboardList,
    tag: 'Preparation',
  },
  {
    number: '07',
    title: 'Project Presentation & Demo',
    description: 'Present your project confidently, demonstrate its features and answer judges questions.',
    icon: Rocket,
    tag: 'Presentation',
  },
  {
    number: '08',
    title: 'Winning Strategies & Common Mistakes',
    description: 'Understand judging criteria, avoid common mistakes and learn practical winning strategies.',
    icon: Target,
    tag: 'Winning Tips',
  },
];

const cardAnimation = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};

// ==========================================
// TOPIC 01 - PROBLEM SELECTION
// ==========================================

function ProblemSelection({ onBack }) {
  const societyProblems = [
    [Sprout, 'Agriculture', 'Farmers struggle to identify crop diseases early.'],
    [HeartPulse, 'Healthcare', 'People find it difficult to locate nearby medical services.'],
    [Recycle, 'Environment', 'Poor waste segregation and waste collection.'],
    [GraduationCap, 'Education', 'Students struggle to access learning resources.'],
    [BusFront, 'Transportation', 'Students lack reliable local bus information.'],
    [Droplets, 'Water', 'Communities face difficulties monitoring water quality.'],
  ];

  return (
    <motion.section
      className="problem-selection-page"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
    >
      <button className="problem-back" onClick={onBack}>
        <><ArrowLeft size={16} /> Back to Learning</>
      </button>

      <header className="problem-hero">
        <span className="learning-label">STEP 01 · GET STARTED</span>
        <h1>Choose Your <em>Problem</em></h1>
        <p>
          Every successful hackathon project starts with a meaningful
          problem. Choose one of the two paths below to begin.
        </p>
      </header>

      <div className="problem-options">
        <article className="problem-option-card">
          <span className="problem-option-icon"><Landmark size={30} strokeWidth={1.8} /></span>
          <span className="topic-tag">OPTION 01</span>

          <h2>Choose from SIH</h2>

          <p>
            Select a problem statement published by government
            departments and organizations through Smart India Hackathon.
          </p>

          <h3>How to choose?</h3>

          <ul>
            <li>Visit the official SIH website.</li>
            <li>Explore available problem statements.</li>
            <li>Understand the problem and expected outcome.</li>
            <li>Check your team's technical capabilities.</li>
            <li>Select a problem your team can solve.</li>
          </ul>

          <a
            className="problem-action"
            href="https://sih.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Official SIH Website <ArrowRight size={16} />
          </a>
        </article>

        <article className="problem-option-card">
          <span className="problem-option-icon"><Globe2 size={30} strokeWidth={1.8} /></span>
          <span className="topic-tag">OPTION 02</span>

          <h2>Choose a Society Problem</h2>

          <p>
            Identify a real-world problem around you and develop
            your own problem statement based on people's needs.
          </p>

          <h3>Where can you find problems?</h3>

          <ul>
            <li>College and student-related issues.</li>
            <li>Agriculture and farmers' difficulties.</li>
            <li>Healthcare and public safety.</li>
            <li>Environmental and waste management.</li>
            <li>Transportation and rural development.</li>
          </ul>

          <h3>Ask yourself:</h3>

          <ul>
            <li>Who is facing this problem?</li>
            <li>Why does this problem happen?</li>
            <li>How can technology help solve it?</li>
          </ul>

          <button
            className="problem-action"
            onClick={() =>
              document.getElementById('society-examples')?.scrollIntoView({
                behavior: 'smooth',
              })
            }
          >
            Explore Society Problems <ArrowDown size={16} />
          </button>
        </article>
      </div>

      <section id="society-examples" className="society-examples">
        <span className="learning-label">IDEAS TO GET STARTED</span>

        <h2>Society Problem Examples</h2>

        <div className="society-grid">
          {societyProblems.map(([Icon, title, description]) => (
            <article className="society-example" key={title}>
              <span><Icon size={25} strokeWidth={1.8} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="problem-tip">
        <strong><Lightbulb size={17} /> Beginner Tip</strong>
        <p>
          Don't select a problem just because it sounds complicated.
          Choose a real problem that you understand and can realistically solve.
        </p>
      </div>
    </motion.section>
  );
}

// ==========================================
// TOPIC 02 - PROBLEM CASE STUDY
// ==========================================

const CASE_STUDY_STEPS = [
  {
    number: '01',
    title: 'Problem Introduction',
    icon: Pin,
    english: 'Understand what the problem is, where it occurs, and why it is important.',
    tanglish: 'Enna problem, enga nadakkuthu, yen indha problem important-nu first purinjukkanum.',
    question: 'What is the actual problem?',
    example: 'Students do not know the exact arrival time of their college buses.',
  },
  {
    number: '02',
    title: 'Identify Affected People',
    icon: Users,
    english: 'Identify the people who are directly or indirectly affected by the problem.',
    tanglish: 'Indha problem nala yaar yaar affect aaguranga-nu identify pannanum.',
    question: 'Who is facing this problem?',
    example: 'College students who depend on college buses for daily transportation.',
  },
  {
    number: '03',
    title: 'Root Cause Analysis',
    icon: Search,
    english: 'Find the actual reasons behind the problem instead of focusing only on its symptoms.',
    tanglish: 'Problem-ku veliya theriyura reason mattum paakama, adhoda actual root cause enna-nu kandupidikkanum.',
    question: 'Why does this problem happen?',
    example: 'There is no proper real-time bus tracking or delay notification system.',
  },
  {
    number: '04',
    title: 'Existing Solutions',
    icon: Wrench,
    english: 'Research the methods or systems people currently use to manage this problem.',
    tanglish: 'Ippo indha problem-a manage panna people enna methods or systems use panranga-nu research pannanum.',
    question: 'What solutions are already available?',
    example: 'Printed bus timetables, phone calls to drivers and manual enquiries.',
  },
  {
    number: '05',
    title: 'Limitations of Existing Solutions',
    icon: AlertTriangle,
    english: 'Identify the disadvantages and missing features in the existing solutions.',
    tanglish: 'Already irukkura solutions-la enna disadvantages, enna features missing-ah irukku-nu kandupidikkanum.',
    question: 'Why are the current solutions not enough?',
    example: 'Printed timetables cannot show traffic delays or the live location of a bus.',
  },
  {
    number: '06',
    title: 'User Research & Evidence',
    icon: ClipboardList,
    english: 'Collect real information through surveys, interviews and observations.',
    tanglish: 'Students kitta survey, interview panni, avanga face panra difficulties pathi real information collect pannanum.',
    question: 'How can you prove that this problem exists?',
    example: 'Conduct a student survey and interview bus users about waiting time and travel difficulties.',
  },
  {
    number: '07',
    title: 'Define the Problem Statement',
    icon: Target,
    english: 'Write the main problem clearly in one or two simple sentences.',
    tanglish: 'Research pannina details base panni, actual problem enna-nu one or two sentences-la clear-ah write pannanum.',
    question: 'Can you explain the problem in one or two sentences?',
    example: 'College students need reliable live bus arrival information to plan their daily travel efficiently.',
  },
  {
    number: '08',
    title: 'Case Study Conclusion',
    icon: CheckCircle2,
    english: 'Summarize your research findings and explain why a better solution is needed.',
    tanglish: 'Research-la enna findings kidaichuthu, existing system-la enna problems irukku, yen better solution venum-nu summarize pannanum.',
    question: 'What did you learn from this case study?',
    example: 'A reliable live bus tracking and notification system could reduce waiting time and help students plan their journeys.',
  },
];

function ProblemCaseStudy({ onBack }) {
  return (
    <motion.section
      className="case-study-page"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
    >
      <button className="problem-back" onClick={onBack}>
        <><ArrowLeft size={16} /> Back to Learning</>
      </button>

      <header className="case-study-hero">
        <span className="learning-label">STEP 02 · RESEARCH</span>
        <h1>Problem <em>Case Study</em></h1>

        <p>
          Before building a solution, understand the problem deeply.
          Learn how to research, analyse and define a real-world problem.
        </p>

        <div className="case-study-language-note">
          <Globe2 size={16} /> Every lesson includes English and Tanglish explanations.
        </div>
      </header>

      <section className="case-study-intro">
        <span className="topic-tag">WHAT YOU WILL LEARN</span>
        <h2>What is a Problem Case Study?</h2>

        <div className="case-language-grid">
          <article className="case-language-card">
            <h3>English</h3>
            <p>
              A problem case study is a detailed analysis of a real-world
              problem. It helps us understand the affected people, root
              causes, existing solutions and their limitations before
              developing a new solution.
            </p>
          </article>

          <article className="case-language-card">
            <h3><MessageCircle size={17} /> Tanglish</h3>
            <p>
              Problem case study na oru real-world problem-a detailed-ah
              analyse panradhu. Andha problem nala yaar affect aaguranga,
              yen indha problem varuthu, already enna solutions irukku,
              adhula enna drawbacks irukku-nu understand panradhu.
            </p>
          </article>
        </div>
      </section>

      <section className="case-steps-section">
        <div className="case-section-heading">
          <span className="learning-label">FOLLOW THESE 8 STEPS</span>
          <h2>Problem Case Study Structure</h2>
          <p>Understand each step before moving to the next one.</p>
        </div>

        <div className="case-steps-list">
          {CASE_STUDY_STEPS.map((step) => (
            <motion.article
              className="case-step-card"
              key={step.number}
              whileHover={{ y: -3 }}
            >
              <div className="case-step-top">
                <span className="case-step-number">{step.number}</span>
                <span className="case-step-icon"><step.icon size={25} strokeWidth={1.8} /></span>
              </div>

              <h3>{step.title}</h3>

              <div className="case-explanation">
                <div>
                  <span className="case-language-label">ENGLISH</span>
                  <p>{step.english}</p>
                </div>

                <div>
                  <span className="case-language-label"><MessageCircle size={14} /> TANGLISH</span>
                  <p>{step.tanglish}</p>
                </div>
              </div>

              <div className="case-question">
                <strong>Think about this:</strong>
                <p>{step.question}</p>
              </div>

              <div className="case-example">
                <strong><BusFront size={17} /> Example</strong>
                <p>{step.example}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="complete-case-example">
        <span className="learning-label">REAL-WORLD EXAMPLE</span>
        <h2>College Bus Tracking Problem</h2>

        <p className="case-example-description">
          Let's understand all the steps using one practical problem.
        </p>

        <div className="case-example-banner">
          <div>
            <span>THE SELECTED PROBLEM</span>
            <h3>Students don't know the exact live bus arrival time.</h3>
            <p>
              Students wait at bus stops without knowing whether their
              college bus is on time or delayed.
            </p>
          </div>

          <span className="case-banner-icon"><BusFront size={38} strokeWidth={1.6} /></span>
        </div>

        <div className="case-summary-grid">
          <article>
            <span>01 · Affected People</span>
            <h3>College Students</h3>
            <p>Students who depend on college buses every day.</p>
          </article>

          <article>
            <span>02 · Root Cause</span>
            <h3>No Live Updates</h3>
            <p>No proper real-time bus location or delay information.</p>
          </article>

          <article>
            <span>03 · Existing Solution</span>
            <h3>Printed Timetable</h3>
            <p>Students check fixed bus timings or contact drivers.</p>
          </article>

          <article>
            <span>04 · Limitations</span>
            <h3>No Delay Updates</h3>
            <p>Fixed timings cannot show traffic delays or live location.</p>
          </article>

          <article>
            <span>05 · User Research</span>
            <h3>Student Survey</h3>
            <p>Ask students about waiting time and transportation difficulties.</p>
          </article>

          <article>
            <span>06 · Expected Need</span>
            <h3>Reliable Information</h3>
            <p>Students need accurate bus arrival updates to plan their travel.</p>
          </article>
        </div>

        <div className="case-final-statement">
          <span><Target size={16} /> FINAL PROBLEM STATEMENT</span>
          <h3>
            College students need reliable live bus arrival information
            to plan their daily travel efficiently.
          </h3>
          <p>
            This statement defines the actual problem clearly without
            jumping directly into a technical solution.
          </p>
        </div>
      </section>

      <section className="case-practice-section">
        <span className="learning-label">YOUR TURN TO PRACTICE</span>
        <h2>Try Your Own Problem Case Study</h2>

        <p>
          Choose a problem from your college or society and try to answer
          these questions.
        </p>

        <div className="case-practice-list">
          {[
            'What is the problem?',
            'Who is affected by this problem?',
            'What is the main root cause?',
            'What solutions already exist?',
            'What are the limitations?',
            'How will you collect user feedback?',
            'Write your problem statement.',
          ].map((question, index) => (
            <div className="case-practice-item" key={question}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{question}</p>
            </div>
          ))}
        </div>

        <div className="case-study-tip">
          <strong><Lightbulb size={17} /> Beginner Tip</strong>
          <p>
            Don't start coding immediately. First understand the problem,
            talk to the affected people and collect evidence. A clear
            problem understanding leads to a better project.
          </p>
        </div>
      </section>
    </motion.section>
  );
}

// ==========================================
// TOPIC 03 - SOLUTION CASE STUDY
// ==========================================

const SOLUTION_STEPS = [
  {
    number: '01',
    title: 'Understand the Problem',
    icon: Search,
    english: 'Review the problem statement and understand the actual needs of the affected users before suggesting a solution.',
    tanglish: 'Problem statement-ah thirumba analyse panni, users-ku actual-ah enna need irukku-nu purinjukkanum.',
    question: 'What is the actual need of the user?',
    example: 'Students need to know where their college bus is and when it will arrive.',
  },
  {
    number: '02',
    title: 'Brainstorm Solution Ideas',
    icon: Lightbulb,
    english: 'Generate different possible solutions. Think creatively and compare multiple ideas before selecting one.',
    tanglish: 'Oru problem-ku different solutions yosikkanum. Oru idea mattum decide pannama, pala ideas compare pannanum.',
    question: 'What different solutions can you think of?',
    example: 'Live bus tracking, SMS notifications, a mobile app and a web dashboard.',
  },
  {
    number: '03',
    title: 'Select the Best Solution',
    icon: Target,
    english: 'Choose the most suitable solution based on user needs, available resources, time and technical skills.',
    tanglish: 'Users-oda needs, available resources, time and team skills base panni best solution select pannanum.',
    question: 'Which solution is practical for your team?',
    example: 'A mobile-friendly bus tracking website with location and arrival updates.',
  },
  {
    number: '04',
    title: 'Define Features & Modules',
    icon: Settings,
    english: 'Break the selected solution into smaller features and modules. Identify what each module should do.',
    tanglish: 'Selected solution-ah small features and modules-ah divide pannanum. Ovvoru module-um enna work pannanum-nu define pannanum.',
    question: 'What features should your project include?',
    example: 'Student login, bus location, route details, estimated arrival time and notifications.',
  },
  {
    number: '05',
    title: 'Choose Technologies',
    icon: Code2,
    english: 'Select suitable programming languages, frameworks, databases and tools to build your solution.',
    tanglish: 'Project develop panna suitable programming language, framework, database and tools select pannanum.',
    question: 'Which technologies can help you build it?',
    example: 'React for frontend, Flask or Node.js for backend, and PostgreSQL or MySQL for database.',
  },
  {
    number: '06',
    title: 'Check Feasibility',
    icon: BarChart3,
    english: 'Check whether the solution is technically possible, affordable, usable and achievable within the available time.',
    tanglish: 'Indha solution technically possible-ah, budget-kulla mudiyuma, users easy-ah use pannuvangala, given time-la complete panna mudiyuma-nu check pannanum.',
    question: 'Can your team realistically build this solution?',
    example: 'Check GPS availability, internet connectivity, development time and access to bus location data.',
  },
  {
    number: '07',
    title: 'Expected Benefits & Impact',
    icon: Star,
    english: 'Explain how the proposed solution helps users and what positive changes it can create.',
    tanglish: 'Indha solution use pannina users-ku enna benefits kidaikkum, society-la enna positive impact varum-nu explain pannanum.',
    question: 'How will your solution help people?',
    example: 'Students can reduce unnecessary waiting and plan their travel better.',
  },
  {
    number: '08',
    title: 'Solution Conclusion',
    icon: Rocket,
    english: 'Summarize your proposed solution, important features, feasibility and expected results.',
    tanglish: 'Proposed solution enna, important features enna, implement panna mudiyuma, expected result enna-nu short-ah summarize pannanum.',
    question: 'What is the final outcome of your proposed solution?',
    example: 'A live bus tracking platform can provide students with useful bus location and arrival information.',
  },
];

function SolutionCaseStudy({ onBack }) {
  const features = [
    [MapPin, 'Live Bus Location', 'Display the available bus location on a map.'],
    [BusFront, 'Route Details', 'Show bus routes, stops and route information.'],
    [Clock3, 'Arrival Information', 'Display estimated arrival time when location data is available.'],
    [Bell, 'Notifications', 'Inform students about relevant bus updates and delays.'],
    [UserRound, 'Student Dashboard', 'Allow students to view their bus and route information.'],
    [Wrench, 'Admin Dashboard', 'Allow authorised staff to manage bus and route details.'],
  ];

  const technologies = [
    ['Frontend', 'React / HTML / CSS / JavaScript'],
    ['Backend', 'Python Flask / Node.js'],
    ['Database', 'MySQL / PostgreSQL'],
    ['Map Integration', 'Maps API / OpenStreetMap'],
    ['Location Source', 'GPS-enabled device or tracking hardware'],
  ];

  const feasibility = [
    {
      title: 'Technical Feasibility',
      description: 'Can we build the system using available technologies and access to reliable bus location data?',
    },
    {
      title: 'Economic Feasibility',
      description: 'Can we develop and maintain the system within the available budget?',
    },
    {
      title: 'Operational Feasibility',
      description: 'Can students and college staff use the system easily?',
    },
    {
      title: 'Time Feasibility',
      description: 'Can the team complete the important features within the hackathon time limit?',
    },
  ];

  const practiceQuestions = [
    'What solution are you proposing?',
    'How does your solution work?',
    'What are the main features?',
    'Which technologies will you use?',
    'Is your solution technically and economically feasible?',
    'What benefits will users receive?',
    'What impact can your solution create?',
  ];

  return (
    <motion.section
      className="solution-study-page"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
    >
      <button className="problem-back" onClick={onBack}>
        <><ArrowLeft size={16} /> Back to Learning</>
      </button>

      <header className="solution-study-hero">
        <span className="learning-label">STEP 03 · INNOVATION</span>

        <h1>Solution <em>Case Study</em></h1>

        <p>
          Turn your researched problem into a practical and effective solution.
          Learn how to plan, design and evaluate your project idea.
        </p>

        <div className="case-study-language-note">
          <Globe2 size={16} /> Every lesson includes English and Tanglish explanations.
        </div>
      </header>

      {/* INTRODUCTION */}

      <section className="solution-intro">
        <span className="topic-tag">WHAT YOU WILL LEARN</span>

        <h2>What is a Solution Case Study?</h2>

        <div className="case-language-grid">
          <article className="case-language-card">
            <h3>English</h3>

            <p>
              A solution case study explains how a selected problem can
              be solved through a proposed idea or system. It describes
              the features, technologies, feasibility, benefits and
              expected impact of the solution.
            </p>
          </article>

          <article className="case-language-card">
            <h3><MessageCircle size={17} /> Tanglish</h3>

            <p>
              Solution case study na already identify panna problem-ku
              namma enna solution provide panna porom-nu explain panradhu.
              Andha solution-la enna features irukkum, enna technologies
              use pannuvom, implement panna mudiyuma, users-ku enna
              benefits kidaikkum-nu analyse panradhu.
            </p>
          </article>
        </div>
      </section>

      {/* EIGHT STEPS */}

      <section className="solution-steps-section">
        <div className="case-section-heading">
          <span className="learning-label">FOLLOW THESE 8 STEPS</span>
          <h2>Solution Case Study Structure</h2>
          <p>
            Follow these steps to convert a problem into a practical solution.
          </p>
        </div>

        <div className="case-steps-list">
          {SOLUTION_STEPS.map((step) => (
            <motion.article
              className="case-step-card"
              key={step.number}
              whileHover={{ y: -3 }}
            >
              <div className="case-step-top">
                <span className="case-step-number">{step.number}</span>
                <span className="case-step-icon"><step.icon size={25} strokeWidth={1.8} /></span>
              </div>

              <h3>{step.title}</h3>

              <div className="case-explanation">
                <div>
                  <span className="case-language-label">ENGLISH</span>
                  <p>{step.english}</p>
                </div>

                <div>
                  <span className="case-language-label"><MessageCircle size={14} /> TANGLISH</span>
                  <p>{step.tanglish}</p>
                </div>
              </div>

              <div className="case-question">
                <strong>Think about this:</strong>
                <p>{step.question}</p>
              </div>

              <div className="case-example">
                <strong><BusFront size={17} /> Example</strong>
                <p>{step.example}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* PRACTICAL EXAMPLE */}

      <section className="solution-complete-example">
        <span className="learning-label">PRACTICAL EXAMPLE</span>

        <h2>College Bus Tracking System</h2>

        <p className="case-example-description">
          Let's convert our previously analysed problem into a proposed solution.
        </p>

        <div className="solution-problem-banner">
          <span>PREVIOUSLY IDENTIFIED PROBLEM</span>

          <h3>
            Students don't know the exact live bus arrival time.
          </h3>

          <p>
            Students experience difficulties waiting for college buses
            without knowing their current location or arrival time.
          </p>
        </div>

        <div className="solution-proposal">
          <span><Lightbulb size={17} /> PROPOSED SOLUTION</span>

          <h3>Smart College Bus Tracking System</h3>

          <p>
            A web-based platform that helps students view bus locations,
            route details and estimated arrival information.
          </p>
        </div>

        <h3 className="solution-subheading">Main System Features</h3>

        <div className="solution-feature-grid">
          {features.map(([Icon, title, description]) => (
            <article key={title}>
              <span><Icon size={25} strokeWidth={1.8} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

      


        <h3 className="solution-subheading">Feasibility Analysis</h3>

        <div className="solution-feasibility-grid">
          {feasibility.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="solution-impact">
          <span><Star size={17} /> EXPECTED BENEFITS</span>

          <ul>
            <li>Reduces unnecessary waiting time.</li>
            <li>Helps students plan their travel.</li>
            <li>Improves access to bus information.</li>
            <li>Provides useful route and delay updates.</li>
          </ul>
        </div>

        <div className="case-final-statement">
          <span><Rocket size={17} /> SOLUTION CONCLUSION</span>

          <h3>
            A Smart College Bus Tracking System can help students access
            useful bus location and arrival information, making daily
            transportation planning easier.
          </h3>
        </div>
      </section>

      {/* PRACTICE */}

      <section className="solution-practice-section">
        <span className="learning-label">YOUR TURN TO PRACTICE</span>

        <h2>Design Your Own Solution</h2>

        <p>
          Select a problem and think about how your team can solve it.
        </p>

        <div className="case-practice-list">
          {practiceQuestions.map((question, index) => (
            <div className="case-practice-item" key={question}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{question}</p>
            </div>
          ))}
        </div>

        <div className="case-study-tip">
          <strong><Lightbulb size={17} /> Beginner Tip</strong>

          <p>
            Don't choose technologies just because they are popular.
            First understand the problem, then design a practical solution
            that your team can actually build and demonstrate.
          </p>
        </div>
      </section>
    </motion.section>
  );
}

// ==========================================
// MAIN LEARNING PAGE & NAVIGATION
// ==========================================

export default function Learning({ onBack }) {
  const [selectedTopic, setSelectedTopic] = useState(null);

  const handleTopicClick = (number) => {
    if (['01', '02', '03', '04', '05', '06', '07', '08'].includes(number)) {
      setSelectedTopic(number);
    } else {
      alert('Detailed lesson for this topic will be added next.');
    }
  };

  const handleTopicBack = () => {
    setSelectedTopic(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.main
      className="learning-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <AnimatePresence mode="wait">
        {selectedTopic === '01' ? (
          <ProblemSelection
            key="problem-selection"
            onBack={handleTopicBack}
          />
        ) : selectedTopic === '02' ? (
          <ProblemCaseStudy
            key="problem-case-study"
            onBack={handleTopicBack}
          />
        ) : selectedTopic === '03' ? (
          <SolutionCaseStudy
            key="solution-case-study"
            onBack={handleTopicBack}
          />
        ) : selectedTopic === '04' ? (
          <TeamFormation
            key="team-formation"
            onBack={handleTopicBack}
          />
        ) : selectedTopic === '05' ? (
          <TechnologyDevelopment
            key="technology-development"
            onBack={handleTopicBack}
          />
        ) : selectedTopic === '06' ? (
          <PptDocumentation
            key="ppt-documentation"
            onBack={handleTopicBack}
          />
        ) : selectedTopic === '07' ? (
          <ProjectPresentation
            key="project-presentation"
            onBack={handleTopicBack}
          />
        ) : selectedTopic === '08' ? (
          <WinningStrategies
            key="winning-strategies"
            onBack={handleTopicBack}
          />
        ) : (
          <motion.div
            key="learning-home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav className="learning-nav">
              <strong>
                HACKATHON <span>IDEA BUILDING</span>
              </strong>

              <button onClick={onBack}>
                <><ArrowLeft size={16} /> Back to Home</>
              </button>
            </nav>

            <header className="learning-hero">
              <span className="learning-label">
                YOUR LEARNING JOURNEY
              </span>

              <h1>
                Turn Your <em>Ideas</em> Into Reality
              </h1>

              <p>
                Everything you need to know to plan, build and present
                a successful hackathon project.
              </p>

              <div className="topic-count">
                08 Learning Modules · Beginner Friendly
              </div>
            </header>

            <section className="topic-section">
              <div className="topic-heading">
                <div>
                  <span>LEARN STEP BY STEP</span>
                  <h2>Explore Hackathon Topics</h2>
                </div>

                <p>
                  Follow these eight steps to prepare for your next hackathon.
                </p>
              </div>

              <motion.div
                className="topic-grid"
                initial="hidden"
                animate="show"
                variants={{
                  show: {
                    transition: { staggerChildren: 0.055 },
                  },
                }}
              >
                {TOPICS.map((topic) => (
                  <motion.article
                    className="topic-card"
                    key={topic.number}
                    variants={cardAnimation}
                    whileHover={{ y: -5 }}
                  >
                    <div className="topic-card-top">
                      <span className="topic-number">
                        {topic.number}
                      </span>

                      <span className="topic-icon">
                        <topic.icon size={25} strokeWidth={1.8} />
                      </span>
                    </div>

                    <span className="topic-tag">
                      {topic.tag}
                    </span>

                    <h3>{topic.title}</h3>

                    <p>{topic.description}</p>

                    <button
                      className="topic-button"
                      onClick={() => handleTopicClick(topic.number)}
                    >
                      Explore Topic <ArrowRight size={16} />
                    </button>
                  </motion.article>
                ))}
              </motion.div>
            </section>

            <footer className="learning-footer">
              <h2>Think. Innovate. Build. Present.</h2>
              <p>Your next big idea starts with one small step.</p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedTopic && (
        <SectionMenu
          topics={TOPICS}
          current={selectedTopic}
          onSelect={setSelectedTopic}
        />
      )}
    </motion.main>
  );
}