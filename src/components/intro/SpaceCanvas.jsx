import { useEffect, useRef } from 'react';

const rand = (a, b) => a + Math.random() * (b - a);

/* One canvas draws the stars, smoke and sparks, so hundreds of particles
   cost no extra DOM nodes. `nozzleRef` marks where the exhaust starts. */
export default function SpaceCanvas({ nozzleRef, angleRef, still }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w, h, stars, frame, last = performance.now();
    const puffs = [];
    const sparks = [];

    // Pre-rendered soft smoke sprite: far cheaper than a new gradient per puff
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const s = sprite.getContext('2d');
    const g = s.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(214,206,255,0.9)');
    g.addColorStop(1, 'rgba(120,110,220,0)');
    s.fillStyle = g;
    s.fillRect(0, 0, 64, 64);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.min(220, (w * h) / 6000) }, () => ({
        x: rand(0, w), y: rand(0, h), r: rand(0.4, 1.7),
        phase: rand(0, 6.3), speed: rand(4, 26),
        color: Math.random() < 0.12 ? '#ffd98a' : '#e6ecff',
      }));
      if (still) draw(last);
    }

    function draw(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (const st of stars) {
        st.x -= st.speed * dt; // slow parallax drift
        if (st.x < 0) st.x = w;
        ctx.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(now / 900 + st.phase));
        ctx.fillStyle = st.color;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, 6.3);
        ctx.fill();
      }

      const nozzle = nozzleRef.current?.getBoundingClientRect();
      if (nozzle && !still && nozzle.right > -60 && nozzle.bottom > -60) {
        const a = (angleRef.current * Math.PI) / 180;
        const dx = -Math.cos(a), dy = -Math.sin(a);
        const k = Math.min(1, w / 900) * 0.6 + 0.4; // smaller on phones
        for (let i = 0; i < 2; i++) {
          puffs.push({
            x: nozzle.x + dx * 40 * k, y: nozzle.y + dy * 40 * k,
            vx: dx * rand(90, 200) + rand(-25, 25), vy: dy * rand(90, 200) + rand(-25, 25),
            size: rand(18, 34) * k, life: 1,
          });
        }
        for (let i = 0; i < 3; i++) {
          sparks.push({
            x: nozzle.x, y: nozzle.y,
            vx: dx * rand(160, 420) + rand(-60, 60), vy: dy * rand(160, 420) + rand(-60, 60),
            life: 1, color: ['#ffc857', '#ff8a5c', '#7dd3fc', '#c4a7ff'][(Math.random() * 4) | 0],
          });
        }
      }

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life -= dt * 0.65;
        if (p.life <= 0) { puffs.splice(i, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.size += 46 * dt;
        ctx.globalAlpha = p.life * 0.22;
        ctx.drawImage(sprite, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }

      ctx.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life -= dt * 1.5;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.6 * p.life + 0.4, 0, 6.3);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;

      if (!still) frame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    if (!still) frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, [nozzleRef, angleRef, still]);

  return <canvas ref={ref} className="space-canvas" aria-hidden="true" />;
}
