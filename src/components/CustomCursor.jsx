import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './CustomCursor.css';

const TEXT_TARGETS = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';
const INTERACTIVE_TARGETS = 'a, button, [role="button"], select, summary, label[for], input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"], [data-cursor="hover"]';

/**
 * Mount ONCE at the root of the app (e.g. in App.jsx), outside of any
 * conditional render, so it exists while the gate is showing.
 */
export default function CustomCursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const html = document.documentElement;
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;

    const target = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let raf = 0;
    let seen = false;

    const paintRing = () => {
      const k = reduceMotion ? 1 : 0.2;
      ringPos.x += (target.x - ringPos.x) * k;
      ringPos.y += (target.y - ringPos.y) * k;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      const settled = Math.abs(target.x - ringPos.x) < 0.1 && Math.abs(target.y - ringPos.y) < 0.1;
      raf = settled ? 0 : requestAnimationFrame(paintRing);
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      target.x = e.clientX;
      target.y = e.clientY;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;

      if (!seen) {
        seen = true;
        ringPos.x = target.x;
        ringPos.y = target.y;
        // Only hide the native cursor once ours is confirmed to be tracking.
        html.classList.add('has-custom-cursor');
      }
      root.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(paintRing);
    };

    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;
      if (el.closest(TEXT_TARGETS)) root.dataset.state = 'text';
      else if (el.closest(INTERACTIVE_TARGETS)) root.dataset.state = 'hover';
      else root.dataset.state = 'default';
    };

    const onDown = () => { root.dataset.pressed = 'true'; };
    const onUp = () => { root.dataset.pressed = 'false'; };
    const onLeaveWindow = (e) => { if (!e.relatedTarget) root.classList.remove('is-visible'); };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseout', onLeaveWindow);

    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseout', onLeaveWindow);
    };
  }, []);

  return createPortal(
    <div
      ref={rootRef}
      className="cc-root"
      data-state="default"
      data-pressed="false"
      aria-hidden="true"
    >
      <div ref={ringRef} className="cc-ring"><span className="cc-ring__core" /></div>
      <div ref={dotRef} className="cc-dot"><span className="cc-dot__core" /></div>
    </div>,
    document.body,
  );
}
