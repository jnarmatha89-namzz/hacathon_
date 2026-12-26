import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

const letter = {
  hidden: { opacity: 0, y: '0.9em', rotateX: -90, scale: 1.3 },
  show: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

function Word({ text, show, className }) {
  return (
    <motion.span
      className={`word ${className}`}
      aria-hidden="true"
      initial="hidden"
      animate={show ? 'show' : 'hidden'}
      variants={{ show: { transition: { staggerChildren: 0.035 } } }}
    >
      {[...text].map((ch, i) => (
        <motion.span key={i} className="letter" variants={letter} style={{ '--i': i }}>
          {ch === ' ' ? '\u00a0' : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function TitleReveal({ scene }) {
  const reached = (s) => ['title', 'subtitle', 'tagline'].indexOf(scene) >= ['title', 'subtitle', 'tagline'].indexOf(s);

  return (
    <div className="title-block">
      {reached('title') && <span className="shockwave" aria-hidden="true" />}
      <h1 className="intro-title" aria-label="Hackathon Idea Building">
        <Word text="HACKATHON" className="word-main" show={reached('title')} />
        <Word text="IDEA BUILDING" className="word-sub" show={reached('subtitle')} />
      </h1>
      <p className="tagline" aria-label="Think, Innovate, Build, Present">
        {['Think', 'Innovate', 'Build', 'Present'].map((t, i) => (
          <motion.span
            key={t}
            aria-hidden="true"
            initial={{ opacity: 0, y: 14 }}
            animate={reached('tagline') ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: i * 0.18, duration: 0.4, ease: EASE }}
          >
            {t}
          </motion.span>
        ))}
      </p>
    </div>
  );
}