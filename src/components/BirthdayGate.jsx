import { useEffect, useRef, useState } from 'react';
import './BirthdayGate.css';
import birthdayCorners from '../assets/birthday-corners.png';
import ConfettiRain from './ConfettiRain';

const EXIT_MS = 580;

export default function BirthdayGate({ onEnter }) {
  const gateRef = useRef(null);
  const exitTimer = useRef(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true);

  // Soft pointer parallax on the floral corners and the card (desktop only)
  useEffect(() => {
    const el = gateRef.current;
    if (!el) return undefined;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.setProperty('--px', cx.toFixed(4));
      el.style.setProperty('--py', cy.toFixed(4));
      raf = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  if (isDismissed && !onEnter) {
    return null;
  }

  const handleEnter = () => {
    if (isExiting) return;
    setIsExiting(true);

    exitTimer.current = window.setTimeout(() => {
      if (typeof onEnter === 'function') {
        onEnter();
      } else {
        setIsDismissed(true);
      }
    }, EXIT_MS);
  };

  return (
    <div
      ref={gateRef}
      className={`birthday-gate${isExiting ? ' birthday-gate--exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="birthday-gate-title"
    >
      <img
        src={birthdayCorners}
        alt=""
        aria-hidden="true"
        className="birthday-gate__corners"
      />
      <img
        src={birthdayCorners}
        alt=""
        aria-hidden="true"
        className="birthday-gate__corners-mobile birthday-gate__corners-mobile--top"
      />
      <img
        src={birthdayCorners}
        alt=""
        aria-hidden="true"
        className="birthday-gate__corners-mobile birthday-gate__corners-mobile--bottom"
      />

      {showConfetti && (
        <ConfettiRain duration={5000} onDone={() => setShowConfetti(false)} />
      )}

      <main className="birthday-gate__card">
        <div className="birthday-gate__kicker">
          <span className="birthday-gate__kicker-line birthday-gate__kicker-line--left" aria-hidden="true" />
          <span className="birthday-gate__kicker-text">A LITTLE SURPRISE FOR YOU</span>
          <span className="birthday-gate__kicker-line birthday-gate__kicker-line--right" aria-hidden="true" />
        </div>

        <h1 id="birthday-gate-title" className="birthday-gate__title">
          <span className="birthday-gate__title-line">Happy Birthday,</span>
          <span className="birthday-gate__title-line">My Queen</span>
        </h1>

        <div className="birthday-gate__divider" aria-hidden="true">
          <span className="birthday-gate__divider-line birthday-gate__divider-line--left" />
          <span className="birthday-gate__divider-dot" />
          <span className="birthday-gate__divider-line birthday-gate__divider-line--right" />
        </div>

        <p className="birthday-gate__message">
          Today is made for celebrating the way you make the world
          <br className="birthday-gate__message-break" /> feel more beautiful.
        </p>

        <button
          type="button"
          className="birthday-gate__button"
          onClick={handleEnter}
        >
          <span>Enter your little world</span>
          <svg
            className="birthday-gate__button-arrow"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3.5 8h9" />
            <path d="M8.75 4.25L12.5 8l-3.75 3.75" />
          </svg>
        </button>

        <p className="birthday-gate__signature">With all my love</p>
      </main>

      <p className="birthday-gate__footer">CELEBRATING YOU, TODAY AND ALWAYS</p>
    </div>
  );
}