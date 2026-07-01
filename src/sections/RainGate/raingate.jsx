import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "../../components/effects/Particles";
import CinematicBackground from "../../components/effects/CinematicBackground";

// Heart path starting from top-center dip, drawn naturally like a pen would
const HEART = "M 200 82 C 200 47, 245 18, 278 44 C 318 18, 355 54, 355 92 C 355 148, 282 196, 200 238 C 118 196, 45 148, 45 92 C 45 54, 82 18, 122 44 C 155 18, 200 47, 200 82 Z";

export default function RainGate({ onEnter }) {
  const [enter, setEnter] = useState(false);

  function handleEnter() {
    setEnter(true);
    // Give the "Welcome, My Queen" text a moment before the site slides in
    setTimeout(() => onEnter(), 1800);
  }

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">

      <CinematicBackground />

      {/* Rain overlay — very subtle */}
      <div className="absolute inset-0 opacity-10 bg-[url('/rain.gif')] bg-cover bg-center" />

      {/* Floating particles */}
      <Particles />

      <AnimatePresence mode="wait">
        {!enter && (
          <motion.div
            key="gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.7 } }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center gap-6 px-6 select-none"
          >

            {/* ── Handwriting greeting ── */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-script text-center leading-none text-white/95"
              style={{
                fontSize: "clamp(3.2rem, 10vw, 7rem)",
                textShadow:
                  "0 0 80px rgba(218, 120, 170, 0.55), 0 0 20px rgba(218, 120, 170, 0.3)",
                letterSpacing: "0.02em",
              }}
            >
              Hi, My Queen
            </motion.h1>

            {/* ── Heart SVG — drawn by hand ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="relative"
            >
              <svg
                viewBox="40 14 320 230"
                width="200"
                height="145"
                aria-hidden="true"
                style={{ overflow: "visible" }}
              >
                <defs>
                  <linearGradient id="strokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0a8c8" />
                    <stop offset="50%" stopColor="#e0608a" />
                    <stop offset="100%" stopColor="#b03460" />
                  </linearGradient>
                  <linearGradient id="fillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0a8c8" />
                    <stop offset="100%" stopColor="#c94077" />
                  </linearGradient>
                  {/* Glow filter */}
                  <filter id="heartGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Soft fill that fades in after drawing completes */}
                <motion.path
                  d={HEART}
                  fill="url(#fillGrad)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.18 }}
                  transition={{ delay: 4.2, duration: 1.2, ease: "easeIn" }}
                />

                {/* Main stroke — draws itself */}
                <motion.path
                  d={HEART}
                  stroke="url(#strokeGrad)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  filter="url(#heartGlow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    pathLength: { delay: 1.3, duration: 2.6, ease: [0.4, 0, 0.2, 1] },
                    opacity: { delay: 1.3, duration: 0.3 },
                  }}
                />

                {/* Tiny glowing nib dot that pulses when drawing finishes */}
                <motion.circle
                  cx="200"
                  cy="82"
                  r="5"
                  fill="#f0a8c8"
                  filter="url(#heartGlow)"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0.6, 0], scale: [0, 1.6, 1.2, 0] }}
                  transition={{ delay: 3.9, duration: 1.4, ease: "easeOut" }}
                />
              </svg>

              {/* Bloom glow behind the heart */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(201,64,119,0.18) 0%, transparent 70%)",
                  transform: "scaleX(1.4) scaleY(1.2)",
                }}
              />
            </motion.div>

            {/* ── Welcome button ── */}
            <motion.button
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.6, duration: 0.9, ease: "easeOut" }}
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 0 48px rgba(201,64,119,0.45), 0 0 16px rgba(201,64,119,0.3)",
              }}
              whileTap={{ scale: 0.97 }}
              onClick={handleEnter}
              className="mt-2 relative overflow-hidden font-display tracking-widest uppercase text-sm text-white/90"
              style={{
                padding: "14px 52px",
                borderRadius: "50px",
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(201,64,119,0.12) 100%)",
                border: "1px solid rgba(240,168,200,0.35)",
                backdropFilter: "blur(18px)",
                letterSpacing: "0.22em",
                boxShadow:
                  "0 0 24px rgba(201,64,119,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              {/* Shimmer sweep on hover */}
              <motion.span
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)",
                  backgroundSize: "200% 100%",
                }}
                animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              Welcome
            </motion.button>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ── After entering ── */}
      <AnimatePresence>
        {enter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="font-script text-purple-200 text-center"
              style={{
                fontSize: "clamp(2.8rem, 9vw, 6.5rem)",
                textShadow: "0 0 60px rgba(196,110,210,0.6)",
                letterSpacing: "0.02em",
              }}
            >
              Welcome, My Queen
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ delay: 1.0, duration: 1 }}
              className="font-body text-white/50 text-sm tracking-widest uppercase"
            >
              scroll to begin
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}