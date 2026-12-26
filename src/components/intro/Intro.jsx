import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SpaceCanvas from './SpaceCanvas.jsx';
import Planets from './Planets.jsx';
import RocketBoy from './RocketBoy.jsx';
import TitleReveal from './TitleReveal.jsx';
import useTimeline from './useTimeline.js';
import './intro.css';

const flight = {
  fly: {
    x: ['-85vw', '-32vw', '0vw'],
    y: ['16vh', '-7vh', '0vh'],
    rotate: [8, -10, 0],
    scale: [0.7, 0.95, 1],
    transition: { duration: 2.4, times: [0, 0.55, 1], ease: ['linear', 'easeOut'] },
  },
  launch: {
    // small wind-up, then blast off
    x: ['0vw', '-4vw', '18vw'],
    y: ['0vh', '6vh', '-125vh'],
    rotate: [0, 6, -68],
    scale: [1, 1.02, 0.45],
    transition: { duration: 1.1, times: [0, 0.25, 1], ease: ['easeOut', 'easeIn'] },
  },
};

export default function Intro({ onDone }) {
  const reduced = useReducedMotion();
  const scene = useTimeline(onDone, reduced);
  const nozzleRef = useRef(null);
  const angleRef = useRef(0); // current rocket angle, used to aim the exhaust
  const rocketVisible = scene === 'fly' || scene === 'launch';

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onDone();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onDone]);

  return (
    <motion.div
      className="intro"
      initial={{ clipPath: 'circle(150% at 50% 50%)' }}
      exit={{ clipPath: 'circle(0% at 50% 50%)', opacity: reduced ? 0 : 1 }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <Planets />
      <SpaceCanvas nozzleRef={nozzleRef} angleRef={angleRef} still={reduced} />

      {rocketVisible && (
        <div className="rocket-stage">
          <motion.div
            className="rocket"
            variants={flight}
            initial={{ x: '-85vw', y: '16vh' }}
            animate={scene}
            onUpdate={(v) => { if (typeof v.rotate === 'number') angleRef.current = v.rotate; }}
          >
            <div className="rocket-bob">
              <RocketBoy ref={nozzleRef} />
            </div>
          </motion.div>
        </div>
      )}

      <TitleReveal scene={scene} />

      <button type="button" className="skip" onClick={onDone}>
        Skip Intro <span aria-hidden="true">→</span>
      </button>
    </motion.div>
  );
}