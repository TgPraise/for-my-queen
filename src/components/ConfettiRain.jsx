import { useEffect, useRef } from 'react';

const COLORS = [
  '#5b3c7a', // plum
  '#8b64b0', // orchid
  '#c9a8e6', // lavender
  '#e9d5f5', // mist
  '#f4c6dd', // blush
  '#f8a8cc', // rose
  '#ead098', // champagne
  '#d9b36a', // gold
  '#ffffff',
];

const TAU = Math.PI * 2;
const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/**
 * Confetti that drifts down from the top of the screen.
 * Emits for `duration` ms, tapers off, lets the last pieces fall out, then calls onDone.
 * Skipped entirely when the user prefers reduced motion.
 */
export default function ConfettiRain({ duration = 5000, onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone?.();
      return undefined;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const pieces = [];
    const spawn = () => {
      const size = rand(6, 11);
      const roll = Math.random();
      pieces.push({
        x: rand(-10, width + 10),
        y: rand(-40, -10),
        vx: rand(-14, 14),
        vy: rand(40, 110),
        terminal: rand(130, 240),
        size,
        shape: roll < 0.55 ? 'rect' : roll < 0.8 ? 'strip' : 'dot',
        color: pick(COLORS),
        rot: rand(0, TAU),
        vr: rand(-3.5, 3.5),
        flip: rand(0, TAU),
        vf: rand(2, 6),
        swayPhase: rand(0, TAU),
        swayFreq: rand(0.7, 1.6),
        swayAmp: rand(18, 48),
      });
    };

    const ratePerSecond = Math.min(70, Math.max(28, width / 10));
    let elapsed = 0;
    let carry = 0;
    let last = performance.now();
    let raf = 0;
    let finished = false;

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt * 1000;

      if (elapsed < duration) {
        const rampIn = Math.min(1, elapsed / 500);
        const taper = Math.min(1, (duration - elapsed) / 1000);
        carry += ratePerSecond * rampIn * taper * dt;
        while (carry >= 1) {
          spawn();
          carry -= 1;
        }
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = pieces.length - 1; i >= 0; i -= 1) {
        const p = pieces[i];
        p.vy = Math.min(p.vy + 90 * dt, p.terminal);
        p.swayPhase += p.swayFreq * dt * TAU * 0.5;
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;

        if (p.y > height + 30) {
          pieces.splice(i, 1);
          continue;
        }

        const squash = Math.cos(p.flip);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, squash);
        ctx.globalAlpha = 0.7 + 0.25 * Math.abs(squash);
        ctx.fillStyle = p.color;

        if (p.shape === 'dot') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.33, 0, TAU);
          ctx.fill();
        } else if (p.shape === 'strip') {
          ctx.fillRect(-p.size * 0.8, -p.size * 0.14, p.size * 1.6, p.size * 0.28);
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
        }
        ctx.restore();
      }

      if (elapsed >= duration && pieces.length === 0) {
        finished = true;
        onDone?.();
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      if (!finished) cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={canvasRef} className="birthday-gate__confetti" aria-hidden="true" />;
}
