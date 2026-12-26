import { useEffect, useState } from 'react';

// Scene start times in milliseconds. Change these to re-pace the intro.
export const TIMING = {
  launch: 3000,   // rocket turns upwards
  title: 3800,    // "HACKATHON" appears
  subtitle: 4700, // "IDEA BUILDING"
  tagline: 5600,
  done: 8600,    // open the homepage
};

export default function useTimeline(onDone, reduced) {
  const [scene, setScene] = useState(reduced ? 'tagline' : 'fly');

  useEffect(() => {
    if (reduced) {
      const t = setTimeout(onDone, 2500);
      return () => clearTimeout(t);
    }
    const timers = ['launch', 'title', 'subtitle', 'tagline'].map((name) =>
      setTimeout(() => setScene(name), TIMING[name])
    );
    timers.push(setTimeout(onDone, TIMING.done));
    return () => timers.forEach(clearTimeout);
  }, [reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  return scene;
}