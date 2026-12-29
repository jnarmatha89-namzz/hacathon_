
import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';

import Chatbot from './components/chatbot/Chatbot.jsx';
import Intro from './components/intro/Intro.jsx';
import Home from './components/home/Home.jsx';
import Learning from './components/learning/Learning.jsx';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [showLearning, setShowLearning] = useState(false);

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.35 }}
    >
      <>
        <AnimatePresence mode="wait">

          {/* Intro Animation */}
          {showIntro && (
            <Intro
              key="intro"
              onDone={() => setShowIntro(false)}
            />
          )}

          {/* Home Page */}
          {!showIntro && !showLearning && (
            <Home
              key="home"
              active={true}
              onReplay={() => setShowIntro(true)}
              onExplore={() => setShowLearning(true)}
            />
          )}

          {/* Learning Page */}
          {!showIntro && showLearning && (
            <Learning
              key="learning"
              onBack={() => setShowLearning(false)}
            />
          )}

        </AnimatePresence>

        {/* AI Chatbot */}
        <Chatbot />

      </>
    </MotionConfig>
  );
}
