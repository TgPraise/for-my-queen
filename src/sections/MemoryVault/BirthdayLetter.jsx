import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];
const SCRIPT = '"Great Vibes", "Dancing Script", "Caveat", cursive';
const SERIF = '"Playfair Display", serif';

// ─────────────────────────────────────────────────────────────
// ✏️  YOUR LETTER LIVES HERE. These are draft words to hold the
//     place: replace every line with your own before Dec 1.
//     Add or remove paragraphs freely.
// ─────────────────────────────────────────────────────────────
export const LETTER = {
  title: "Happy Birthday, Mimi",
  greeting: "My Queen,",
  paragraphs: [
    "It’s your day, and I wanted to be the first thing that finds you on it, even from this far away. So I put it here, in a place that only opens when you do.",
    "I won’t pretend the distance doesn’t weigh on me today. I would rather be in the room, watching your face as the day begins. But distance has never changed how I see you. If anything, it has shown me how much of my life is arranged around the thought of you.",
    "You came into my life when it was loud and unfinished, and you stayed. You made me gentler without ever asking me to be anything other than myself. That is a rare thing to be given, and I don’t take it lightly.",
    "So here is what I wish for you this year: ease, in the places where you have carried too much. Rooms that feel like home. People who are good to you. And a love that never leaves you wondering where you stand. I intend to be that, for as long as you will have me.",
  ],
  closing: "Happy birthday, my love.",
  signature: "Yours, always",
  postscript: "", // optional, e.g. "P.S. ..."
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ── Envelope: seal breaks, flap opens, letter rises ──────────
function Envelope() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 1.04 }}
      transition={{ duration: 0.7, ease: EASE }}
      style={{
        position: "relative",
        width: "min(300px, 78vw)",
        aspectRatio: "3 / 2",
        perspective: 900,
      }}
    >
      {/* Back of envelope */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 8,
          background: "linear-gradient(160deg, #f7ecdc, #ead9bf)",
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.55), 0 0 60px rgba(167,139,250,0.18)",
        }}
      />

      {/* Letter peeking out */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: "-34%" }}
        transition={{ delay: 1.6, duration: 0.8, ease: EASE }}
        style={{
          position: "absolute",
          left: "7%",
          right: "7%",
          top: "8%",
          height: "78%",
          zIndex: 1,
          borderRadius: 4,
          background: "#fffaf2",
          boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
          padding: "16px 18px",
        }}
      >
        {[62, 92, 84, 70, 48].map((w, i) => (
          <div
            key={i}
            style={{
              height: 3,
              width: `${w}%`,
              borderRadius: 2,
              marginTop: i ? 10 : 0,
              background: "rgba(91,60,122,0.14)",
            }}
          />
        ))}
      </motion.div>

      {/* Front pocket */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          borderRadius: 8,
          clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)",
          background: "linear-gradient(180deg, #efe0c8, #e6d2b4)",
        }}
      />

      {/* Flap */}
      <motion.div
        initial={{ rotateX: 0, zIndex: 4 }}
        animate={{ rotateX: 180, zIndex: 0 }}
        transition={{
          rotateX: { delay: 1.05, duration: 0.8, ease: [0.4, 0, 0.2, 1] },
          zIndex: { delay: 1.45, duration: 0 },
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "56%",
          transformOrigin: "top center",
          clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          background: "linear-gradient(180deg, #e2cfb1, #efe0c8)",
        }}
      />

      {/* Seal */}
      <motion.div
        initial={{ scale: 1, opacity: 1 }}
        animate={{ scale: [1, 1.15, 0.6], opacity: [1, 1, 0] }}
        transition={{ delay: 0.7, duration: 0.6, times: [0, 0.4, 1] }}
        style={{
          position: "absolute",
          left: "50%",
          top: "56%",
          width: 34,
          height: 34,
          marginLeft: -17,
          marginTop: -17,
          zIndex: 5,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 30%, #7a559c, #5b3c7a 60%, #3d2258)",
          boxShadow: "0 3px 10px rgba(61,34,88,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ead098",
          fontSize: 15,
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        ♡
      </motion.div>
    </motion.div>
  );
}

// ── The letter itself ────────────────────────────────────────
function Letter({ reduce, onClose }) {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.5, delayChildren: 0.45 } },
  };
  const item = {
    hidden: { opacity: 0, y: 14, filter: "blur(4px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1, ease: EASE },
    },
  };

  const body = {
    fontFamily: SERIF,
    fontSize: "1.02rem",
    lineHeight: 1.95,
    color: "#5d4e6b",
    margin: "0 0 1.2rem",
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.9, ease: EASE }}
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 620,
        background: "#fefaf3",
        borderRadius: 10,
        border: "1px solid rgba(186,166,198,0.3)",
        boxShadow:
          "0 40px 100px rgba(0,0,0,0.6), 0 0 80px rgba(124,58,237,0.18)",
        padding: "clamp(32px, 6vw, 56px) clamp(24px, 6vw, 56px)",
      }}
    >
      {/* Inner hairline frame */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 10,
          borderRadius: 6,
          border: "1px solid rgba(201,162,74,0.22)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        variants={container}
        initial={reduce ? "show" : "hidden"}
        animate="show"
        style={{ position: "relative" }}
      >
        <motion.h2
          variants={item}
          style={{
            margin: 0,
            textAlign: "center",
            fontFamily: SCRIPT,
            fontWeight: 400,
            fontSize: "clamp(2.4rem, 8vw, 3.6rem)",
            lineHeight: 1.1,
            padding: "0.05em 0.15em 0.14em",
            background: "linear-gradient(180deg, #6b4791 0%, #553475 52%, #3d2258 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {LETTER.title}
        </motion.h2>

        <motion.div
          variants={item}
          aria-hidden="true"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            margin: "10px 0 28px",
          }}
        >
          <span
            style={{
              width: 64,
              height: 1,
              background: "linear-gradient(90deg, transparent, rgba(114,90,138,0.3))",
            }}
          />
          <span
            style={{ width: 5, height: 5, borderRadius: "50%", background: "#ead098" }}
          />
          <span
            style={{
              width: 64,
              height: 1,
              background: "linear-gradient(90deg, rgba(114,90,138,0.3), transparent)",
            }}
          />
        </motion.div>

        <motion.p
          variants={item}
          style={{
            fontFamily: SCRIPT,
            fontSize: "1.9rem",
            color: "#5b3c7a",
            margin: "0 0 1rem",
            lineHeight: 1.2,
          }}
        >
          {LETTER.greeting}
        </motion.p>

        {LETTER.paragraphs.map((text, i) => (
          <motion.p key={i} variants={item} style={body}>
            {text}
          </motion.p>
        ))}

        <motion.p
          variants={item}
          style={{
            fontFamily: SCRIPT,
            fontSize: "1.9rem",
            color: "#5b3c7a",
            margin: "1.8rem 0 0.2rem",
            lineHeight: 1.3,
          }}
        >
          {LETTER.closing}
        </motion.p>

        <motion.p
          variants={item}
          style={{
            fontFamily: SCRIPT,
            fontSize: "1.5rem",
            color: "#7a6489",
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          {LETTER.signature}
        </motion.p>

        {LETTER.postscript ? (
          <motion.p
            variants={item}
            style={{ ...body, fontStyle: "italic", fontSize: "0.92rem", margin: "1.6rem 0 0" }}
          >
            {LETTER.postscript}
          </motion.p>
        ) : null}

        <motion.div variants={item} style={{ textAlign: "center", marginTop: "2.2rem" }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.78rem",
              color: "rgba(91,60,122,0.6)",
              textDecoration: "underline",
              textUnderlineOffset: 4,
              padding: "8px 12px",
            }}
          >
            Close letter
          </button>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

// ── Overlay ──────────────────────────────────────────────────
export default function BirthdayLetter({ onClose }) {
  const [reduce] = useState(prefersReducedMotion);
  const [phase, setPhase] = useState(reduce ? "letter" : "envelope");
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Envelope plays for a few seconds, then the letter takes over
  useEffect(() => {
    if (phase !== "envelope") return undefined;
    const t = setTimeout(() => setPhase("letter"), 2800);
    return () => clearTimeout(t);
  }, [phase]);

  // Scroll lock, Escape to close, focus the close button
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Birthday letter"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      // Tap anywhere to skip the envelope; tap the backdrop to close the letter
      onClick={() => (phase === "envelope" ? setPhase("letter") : onClose())}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        overflowY: "auto",
        background:
          "radial-gradient(ellipse at 50% 25%, rgba(60,28,110,0.55), rgba(4,2,12,0.96) 70%)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
      }}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close letter"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        style={{
          position: "fixed",
          top: 18,
          right: 18,
          zIndex: 2,
          width: 42,
          height: 42,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.14)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <X size={18} strokeWidth={1.8} style={{ color: "white" }} />
      </button>

      <div style={{ minHeight: "100%", display: "flex", padding: "72px 20px 48px" }}>
        <div
          style={{
            margin: "auto",
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <AnimatePresence mode="wait">
            {phase === "envelope" ? (
              <Envelope key="envelope" />
            ) : (
              <Letter key="letter" reduce={reduce} onClose={onClose} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
