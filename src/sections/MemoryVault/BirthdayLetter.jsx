import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play } from "lucide-react";


import birthdayVideo  from "../../ssc/birthday-video.mp4";
import birthdayPoster from "../../ssc/birthday-poster.jpg";

const EASE = [0.22, 1, 0.36, 1];
const SCRIPT = '"Great Vibes", "Dancing Script", "Caveat", cursive';
const SERIF = '"Playfair Display", serif';

// ─────────────────────────────────────────────────────────────
// ✉️  THE LETTER
// ─────────────────────────────────────────────────────────────
export const LETTER = {
  title: "Happy Birthday, Mimi",
  greeting: "Happy birthday, my queen. ❤️",
  paragraphs: [
    "Today, I just want to celebrate you. Your beautiful heart, your loyalty, your commitment, and the incredible person you are. I honestly don’t think I tell you enough how much these things mean to me. One of the things I cherish most about you is how you continue to stand by me, even in moments when I don’t have much to say, when I don’t feel like talking, or when I struggle to express what’s going on inside me. Somehow, you still find a way to be there. Your consistency, your patience and the love you show me mean more than words could ever explain.",
    "You make me feel secure, understood and loved in ways I sometimes struggle to put into words. And I hope you never doubt how much I appreciate you. I am genuinely grateful to have someone like you in my life. Someone whose love feels intentional, whose presence brings comfort, and whose loyalty reminds me that I don’t have to face everything alone. I don’t take any of it for granted, and I hope you always feel as cherished and valued as you truly are.",
    "As you step into another year of your beautiful life, I wish you nothing but the very best. May this new chapter bring you happiness that stays, peace that settles in your heart, opportunities that change your life for the better, and success in everything you set your mind to. May you experience financial prosperity, good health, personal growth, beautiful surprises and countless reasons to smile. May the things you’ve quietly wished for begin to find their way into your life, and may every effort you make bring you closer to the life you’ve always dreamed of.",
    "I hope this year is exceptionally kind to you. I hope it brings you more than you imagined, more happiness than you expected, and more beautiful moments than you could ever count. You deserve to experience life in its most beautiful form, and I genuinely hope this new age gives you every good thing your heart desires.",
  ],
  closing:
    "Happy birthday once again, my love. I love you, I cherish you, and I am so grateful that I get to do life with you. ❤️",
  signature: "", // optional, e.g. "Yours, always"
};

export const VIDEO = {
  src: birthdayVideo, 
  poster: birthdayPoster,  
  title: "One more thing…",
  caption: "Trip down memory lane.", 
};

// The video step appears after the letter. In dev it always shows (with a
// placeholder if there is no video yet) so you can see the flow.
const showSecond = Boolean(VIDEO.src) || import.meta.env.DEV;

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
    show: { transition: { staggerChildren: 0.4, delayChildren: 0.45 } },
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
    fontSize: "clamp(0.97rem, 2.7vw, 1.05rem)",
    lineHeight: 1.95,
    color: "#5d4e6b",
    margin: "0 0 1.2rem",
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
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
        padding: "clamp(30px, 6vw, 56px) clamp(22px, 6vw, 56px)",
      }}
    >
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
            fontSize: "clamp(2.3rem, 9vw, 3.6rem)",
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
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#ead098" }} />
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
            fontSize: "clamp(1.6rem, 6vw, 1.95rem)",
            color: "#5b3c7a",
            margin: "0 0 1.2rem",
            lineHeight: 1.25,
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
            ...body,
            fontStyle: "italic",
            fontSize: "clamp(1.02rem, 3vw, 1.15rem)",
            color: "#5b3c7a",
            margin: "1.8rem 0 0",
          }}
        >
          {LETTER.closing}
        </motion.p>

        {LETTER.signature ? (
          <motion.p
            variants={item}
            style={{
              fontFamily: SCRIPT,
              fontSize: "1.5rem",
              color: "#7a6489",
              margin: "0.6rem 0 0",
              lineHeight: 1.3,
            }}
          >
            {LETTER.signature}
          </motion.p>
        ) : null}

        <motion.div variants={item} style={{ textAlign: "center", marginTop: "2.2rem" }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "#5b3c7a",
              color: "#fff",
              border: "none",
              borderRadius: 5,
              minHeight: 44,
              padding: "12px 28px",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.82rem",
              fontWeight: 500,
              letterSpacing: "0.015em",
              cursor: "pointer",
              boxShadow: "0 6px 18px rgba(91,60,122,0.25)",
            }}
          >
            Close letter
          </button>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

// ── Second surprise: the video ───────────────────────────────
function VideoSurprise({ onBack, onClose }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [failed, setFailed] = useState(false);
  const noSrc = !VIDEO.src;

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    setStarted(true);
    const attempt = v.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => setStarted(false));
    }
  };

  const linkBtn = {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "Inter, sans-serif",
    fontSize: "0.82rem",
    color: "rgba(255,255,255,0.6)",
    textDecoration: "underline",
    textUnderlineOffset: 4,
    minHeight: 44,
    padding: "8px 14px",
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      onClick={(e) => e.stopPropagation()}
      style={{ width: "100%", maxWidth: "min(820px, 100%)", textAlign: "center" }}
    >
      <h2
        style={{
          margin: "0 0 20px",
          fontFamily: SCRIPT,
          fontWeight: 400,
          fontSize: "clamp(2.2rem, 8vw, 3.2rem)",
          lineHeight: 1.15,
          color: "#f3e6d4",
          textShadow: "0 0 40px rgba(167,139,250,0.35)",
        }}
      >
        {VIDEO.title}
      </h2>

      <div
        style={{
          position: "relative",
          borderRadius: 14,
          overflow: "hidden",
          background: "#000",
          border: "1px solid rgba(234,208,152,0.3)",
          boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 80px rgba(124,58,237,0.2)",
        }}
      >
        {noSrc ? (
          <div
            style={{
              aspectRatio: "16 / 9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
              fontFamily: "Inter, sans-serif",
              fontSize: "0.85rem",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.6)",
              border: "1px dashed rgba(234,208,152,0.35)",
              borderRadius: 14,
            }}
          >
            Your video will play here. Add it in BirthdayLetter.jsx (STEP 1 and STEP 2).
          </div>
        ) : (
          <video
            ref={videoRef}
            src={VIDEO.src}
            poster={VIDEO.poster || undefined}
            preload="auto"
            playsInline
            controls={started}
            controlsList="nodownload"
            onError={() => setFailed(true)}
            onWaiting={() => setBuffering(true)}
            onPlaying={() => setBuffering(false)}
            onCanPlay={() => setBuffering(false)}
            style={{
              display: "block",
              width: "100%",
              maxHeight: "72vh",
              objectFit: "contain",
              background: "#000",
            }}
          />
        )}

        {/* Play button over the poster */}
        <AnimatePresence>
          {!noSrc && !started && !failed && (
            <motion.button
              key="play"
              type="button"
              aria-label="Play video"
              onClick={start}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                position: "absolute",
                inset: 0,
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                  "linear-gradient(180deg, rgba(8,3,20,0.05), rgba(8,3,20,0.35))",
              }}
            >
              <span
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: "50%",
                  background: "rgba(91,60,122,0.92)",
                  border: "1px solid rgba(234,208,152,0.6)",
                  boxShadow:
                    "0 0 0 8px rgba(234,208,152,0.12), 0 10px 40px rgba(0,0,0,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Play size={28} strokeWidth={1.6} style={{ color: "#fff", marginLeft: 4 }} />
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Buffering ring */}
        {started && buffering && !failed ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: "2px solid rgba(255,255,255,0.2)",
                borderTopColor: "#ead098",
              }}
            />
          </div>
        ) : null}

        {failed ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
              background: "rgba(8,3,20,0.92)",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.85rem",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.7,
            }}
          >
            The video couldn’t load. Check your connection and try again in a moment.
          </div>
        ) : null}
      </div>

      {VIDEO.caption ? (
        <p
          style={{
            margin: "20px 0 0",
            fontFamily: SERIF,
            fontStyle: "italic",
            fontSize: "0.98rem",
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.65)",
          }}
        >
          {VIDEO.caption}
        </p>
      ) : null}

      <div
        style={{
          marginTop: 20,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 4,
        }}
      >
        <button type="button" onClick={onBack} style={linkBtn}>
          ← Back to the letter
        </button>
        <button type="button" onClick={onClose} style={linkBtn}>
          Close
        </button>
      </div>
    </motion.section>
  );
}

// ── Overlay ──────────────────────────────────────────────────
export default function BirthdayLetter({ onClose }) {
  const [reduce] = useState(prefersReducedMotion);
  const [phase, setPhase] = useState(reduce ? "letter" : "envelope");
  const [letterSeen, setLetterSeen] = useState(false);
  const scrollRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Closing the letter (X, Escape, tapping outside, or "Close letter")
  // reveals the second surprise. Closing the video closes everything.
  const requestClose = () => {
    if (phase === "envelope") setPhase("letter");
    else if (phase === "letter" && showSecond) {
      setLetterSeen(true);
      setPhase("video");
    } else onClose();
  };
  const requestCloseRef = useRef(requestClose);
  requestCloseRef.current = requestClose;

  // Envelope plays for a few seconds, then the letter takes over
  useEffect(() => {
    if (phase !== "envelope") return undefined;
    const t = setTimeout(() => setPhase("letter"), 2800);
    return () => clearTimeout(t);
  }, [phase]);

  // Every new stage starts at the top
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [phase]);

  // Scroll lock, Escape, initial focus
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") requestCloseRef.current();
    };
    window.addEventListener("keydown", onKey);
    closeBtnRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <motion.div
      ref={scrollRef}
      role="dialog"
      aria-modal="true"
      aria-label="Birthday letter"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      onClick={requestClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        overflowY: "auto",
        WebkitOverflowScrolling: "touch",
        background:
          "radial-gradient(ellipse at 50% 25%, rgba(60,28,110,0.55), rgba(4,2,12,0.96) 70%)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        aria-label={phase === "video" ? "Close" : "Close letter"}
        onClick={(e) => {
          e.stopPropagation();
          requestClose();
        }}
        style={{
          position: "fixed",
          top: 14,
          right: 14,
          zIndex: 2,
          width: 44,
          height: 44,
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

      <div style={{ minHeight: "100%", display: "flex", padding: "64px 14px 40px" }}>
        <div
          style={{
            margin: "auto",
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <AnimatePresence mode="wait">
            {phase === "envelope" && <Envelope key="envelope" />}
            {phase === "letter" && (
              <Letter
                key="letter"
                reduce={reduce || letterSeen}
                onClose={requestClose}
              />
            )}
            {phase === "video" && (
              <VideoSurprise
                key="video"
                onBack={() => setPhase("letter")}
                onClose={onClose}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}