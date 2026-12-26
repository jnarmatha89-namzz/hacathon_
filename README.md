# Hackathon Idea Building

Run (Node 20.19+ or 22.12+):

    npm install
    npm run dev

## Add the intro to an existing React app
1. Copy `src/components/intro` and `src/assets/fonts`.
2. Copy the two `@font-face` rules and the `:root` variables from `src/index.css`.
3. `npm i framer-motion`
4. In your App:

       const [showIntro, setShowIntro] = useState(true);
       <YourHomePage />
       <AnimatePresence>
         {showIntro && <Intro key="intro" onDone={() => setShowIntro(false)} />}
       </AnimatePresence>

## Customise
- Pacing: `TIMING` in `useTimeline.js`
- Flight path: `flight` in `Intro.jsx`
- Character: `RocketBoy.jsx` (keep the `nozzleRef` marker so smoke follows the rocket)

The Unbounded font is under the SIL Open Font License (`src/assets/fonts/OFL.txt`).
