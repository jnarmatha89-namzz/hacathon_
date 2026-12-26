
import { motion } from 'framer-motion';
import './home.css';

const STEPS = [
  {
    name: 'Think',
    text: 'Spot a real problem on your campus or in your community.',
  },
  {
    name: 'Innovate',
    text: 'Turn it into an idea that solves it in a fresh way.',
  },
  {
    name: 'Build',
    text: 'Make a working prototype with your team.',
  },
  {
    name: 'Present',
    text: 'Tell the story and show the judges a live demo.',
  },
];

const rise = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: 'easeOut',
    },
  },
};

export default function Home({ active, onReplay, onExplore }) {
  return (
    <motion.main
      className="home"
      inert={!active}
      initial="hidden"
      animate={active ? 'show' : 'hidden'}
      variants={{
        hidden: {
          opacity: 0,
        },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.06,
            delayChildren: 0.1,
          },
        },
      }}
    >
      {/* Navigation */}
      <nav className="nav">
        <strong>Hackathon Idea Building</strong>

        <button
          type="button"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            onReplay();
          }}
        >
          Replay intro
        </button>
      </nav>

      {/* Hero Section */}
      <motion.header className="hero" variants={rise}>
        <h1>
          Your next big idea <em>starts here</em>
        </h1>

        <p>
          Find a problem worth solving, shape it into a project
          and get ready to present it.
        </p>

        {/* Navigate to Learning Page */}
        <button
          type="button"
          className="cta"
          onClick={onExplore}
        >
          Start Exploring
        </button>
      </motion.header>

      {/* Four Stages */}
      <section
        id="journey"
        className="journey"
        aria-label="The four stages"
      >
        {STEPS.map((step, index) => (
          <motion.article
            key={step.name}
            variants={rise}
            whileHover={{
              y: -5,
              transition: { duration: 0.18 },
            }}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>

            <h2>{step.name}</h2>

            <p>{step.text}</p>
          </motion.article>
        ))}
      </section>
    </motion.main>
  );
}
