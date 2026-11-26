import { motion, AnimatePresence } from "framer-motion";
import { Mic, Mail, Heart, Smartphone, Sparkles, Star, X, Download, ChevronLeft, ChevronRight, Lock, Unlock } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import BirthdayLetter from "./BirthdayLetter";

// ── Screenshot imports from src/mimi-folder/ ──
// Rename your 10 screenshots to 1.jpg – 10.jpg inside src/mimi-folder/
import _ss1  from "../../ssc/ss1.jpg";
import _ss2  from "../../ssc/ss2.jpg";
import _ss3  from "../../ssc/ss3.jpg";
import _ss4  from "../../ssc/ss4.jpg";
import _ss5  from "../../ssc/ss5.jpg";
import _ss6  from "../../ssc/ss6.jpg";
import _ss7  from "../../ssc/ss7.jpg";
import _ss8  from "../../ssc/ss8.jpg";
import _ss9  from "../../ssc/ss9.jpg";
import _ss10 from "../../ssc/ss10.jpg";

const SCREENSHOTS = [_ss1,_ss2,_ss3,_ss4,_ss5,_ss6,_ss7,_ss8,_ss9,_ss10];

// ── Birthday: December 1 ──
function isBirthday() {
  // Dev only: open http://localhost:5173/?birthdayTest=1 to preview the letter
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).get("birthdayTest") === "1") return true;
  const now = new Date();
  return now.getMonth() === 11 && now.getDate() === 1;
}
function useIsBirthday() {
  const [yes, setYes] = useState(isBirthday);
  useEffect(() => {
    const id = setInterval(() => setYes(isBirthday()), 30000);
    return () => clearInterval(id);
  }, []);
  return yes;
}
function getCountdown() {
  const now = new Date();
  let bday  = new Date(now.getFullYear(), 11, 1, 0, 0, 0);
  if (now >= bday) bday = new Date(now.getFullYear() + 1, 11, 1, 0, 0, 0);
  const diff = bday - now;
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000)  / 60000),
    seconds: Math.floor((diff % 60000)    / 1000),
  };
}

// ── Helpers ──
async function downloadImg(src) {
  try {
    const res  = await fetch(src);
    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url; a.download = src.split("/").pop(); a.click();
    URL.revokeObjectURL(url);
  } catch { window.open(src, "_blank"); }
}

// ── Vault card ──
function VaultCard({ icon: Icon, title, desc, accent, onClick, gradient, delay = 0 }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      onHoverStart={() => setHov(true)}
      onHoverEnd={() => setHov(false)}
      onClick={onClick}
      style={{
        position: "relative", borderRadius: "2rem", overflow: "hidden",
        padding: "2.2rem", cursor: "pointer",
        background: gradient,
        border: `1px solid ${accent}25`,
        boxShadow: hov
          ? `0 24px 60px rgba(0,0,0,0.5), 0 0 40px ${accent}20`
          : `0 8px 30px rgba(0,0,0,0.35)`,
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* Glow orb */}
      <motion.div
        animate={{ opacity: hov ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute", top: "-30%", right: "-20%",
          width: "200px", height: "200px", borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Icon */}
      <motion.div
        animate={{ scale: hov ? 1.12 : 1 }}
        transition={{ duration: 0.25 }}
        style={{
          width: "52px", height: "52px", borderRadius: "16px",
          background: `linear-gradient(135deg, ${accent}30, ${accent}15)`,
          border: `1px solid ${accent}35`,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "1.4rem",
        }}
      >
        <Icon size={24} strokeWidth={1.4} style={{ color: accent }} />
      </motion.div>

      <h3 style={{
        fontFamily: "Playfair Display, serif", fontSize: "1.3rem",
        color: "rgba(255,255,255,0.95)", marginBottom: "0.5rem",
      }}>{title}</h3>

      <p style={{
        fontFamily: "Inter, sans-serif", fontSize: "0.82rem",
        color: "rgba(255,255,255,0.4)", lineHeight: 1.6,
      }}>{desc}</p>

      {/* Arrow cta */}
      <motion.div
        animate={{ x: hov ? 0 : -4, opacity: hov ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{
          marginTop: "1.4rem", display: "flex", alignItems: "center", gap: "6px",
          fontFamily: "Inter, sans-serif", fontSize: "0.72rem",
          letterSpacing: "0.15em", textTransform: "uppercase",
          color: accent,
        }}
      >
        Open →
      </motion.div>
    </motion.div>
  );
}

// ── Screenshots gallery modal ──
function ScreenshotsModal({ onClose }) {
  const [lb, setLb] = useState(null);
  const prev = () => setLb(i => (i - 1 + SCREENSHOTS.length) % SCREENSHOTS.length);
  const next = () => setLb(i => (i + 1) % SCREENSHOTS.length);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = e => {
      if (e.key === "Escape") lb !== null ? setLb(null) : onClose();
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [lb]);

  const cols = [[], [], []];
  SCREENSHOTS.forEach((src, i) => cols[i % 3].push({ src, idx: i }));

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        position: "fixed", inset: 0, zIndex: 998,
        backdropFilter: "blur(28px)", background: "rgba(4,2,12,0.92)",
        display: "flex", flexDirection: "column",
      }}
    >
      {/* Header */}
      <div style={{
        flexShrink: 0, padding: "18px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(8,4,18,0.95)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <p style={{ fontFamily: "Playfair Display, serif", color: "white", fontSize: "1.3rem" }}>Screenshots</p>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.72rem", fontFamily: "Inter, sans-serif", marginTop: "2px" }}>
            {SCREENSHOTS.length} saved moments
          </p>
        </div>
        <button onClick={onClose} style={{
          width: "38px", height: "38px", borderRadius: "50%",
          background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <X size={17} strokeWidth={1.8} style={{ color: "white" }} />
        </button>
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px",
        scrollbarWidth: "thin", scrollbarColor: "rgba(167,139,250,0.25) transparent" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "14px",
          maxWidth: "1000px", margin: "0 auto", alignItems: "start" }}>
          {cols.map((col, ci) => (
            <div key={ci} style={{ display: "flex", flexDirection: "column", gap: "14px",
              marginTop: ci === 1 ? "30px" : ci === 2 ? "60px" : "0" }}>
              {col.map(({ src, idx }) => (
                <motion.div key={idx}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.03, zIndex: 10 }}
                  style={{ position: "relative", borderRadius: "12px", overflow: "hidden",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.5)", cursor: "pointer",
                    border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <img src={src} alt="" style={{ width: "100%", display: "block",
                    filter: "brightness(0.92) saturate(1.05)" }} />
                  <motion.div initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}
                    style={{ position: "absolute", inset: 0, background: "rgba(4,2,14,0.5)",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                    <button onClick={() => setLb(idx)} style={{
                      width: "40px", height: "40px", borderRadius: "50%",
                      background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)",
                      border: "1px solid rgba(255,255,255,0.25)", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <ChevronRight size={18} strokeWidth={1.5} style={{ color: "white" }} />
                    </button>
                    <button onClick={() => downloadImg(src)} style={{
                      width: "40px", height: "40px", borderRadius: "50%",
                      background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)",
                      border: "1px solid rgba(255,255,255,0.25)", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Download size={16} strokeWidth={1.5} style={{ color: "white" }} />
                    </button>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, zIndex: 999, background: "rgba(4,2,12,0.97)",
              display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}
            onClick={() => setLb(null)}>
            <motion.div initial={{ scale: 0.88 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              transition={{ ease: [0.22,1,0.36,1] }}
              onClick={e => e.stopPropagation()}
              style={{ position: "relative", maxWidth: "min(700px,92vw)", width: "100%" }}>
              <img src={SCREENSHOTS[lb]} alt=""
                style={{ width: "100%", maxHeight: "82vh", objectFit: "contain",
                  borderRadius: "12px", boxShadow: "0 40px 100px rgba(0,0,0,0.9)" }} />
              <button onClick={() => setLb(null)} style={{
                position: "absolute", top: "-14px", right: "-14px",
                width: "38px", height: "38px", borderRadius: "50%",
                background: "linear-gradient(135deg,#7c3aed,#c94077)",
                border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 20px rgba(201,64,119,0.5)" }}>
                <X size={16} strokeWidth={2} style={{ color: "white" }} />
              </button>
              {[
                { pos: { left: "-16px" }, onClick: prev, Icon: ChevronLeft },
                { pos: { right: "-16px" }, onClick: next, Icon: ChevronRight },
              ].map(({ pos, onClick, Icon }, i) => (
                <button key={i} onClick={onClick} style={{
                  position: "absolute", top: "50%", transform: "translateY(-50%)", ...pos,
                  width: "38px", height: "38px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.18)", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={18} strokeWidth={1.8} style={{ color: "white" }} />
                </button>
              ))}
              <p style={{ position: "absolute", bottom: "-28px", left: "50%",
                transform: "translateX(-50%)", color: "rgba(255,255,255,0.25)",
                fontSize: "0.7rem", letterSpacing: "0.18em", fontFamily: "Inter,sans-serif",
                whiteSpace: "nowrap" }}>
                {lb + 1} / {SCREENSHOTS.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Birthday notification ──
function BirthdayNotif({ onClose }) {
  const [cd, setCd] = useState(getCountdown());
  useEffect(() => {
    const id = setInterval(() => setCd(getCountdown()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed", bottom: "32px", left: "50%", transform: "translateX(-50%)",
        zIndex: 9999, maxWidth: "420px", width: "calc(100vw - 48px)",
        borderRadius: "24px", overflow: "hidden",
        background: "linear-gradient(135deg, rgba(15,6,40,0.97), rgba(8,3,20,0.97))",
        border: "1px solid rgba(167,139,250,0.3)",
        boxShadow: "0 24px 80px rgba(0,0,0,0.7), 0 0 60px rgba(124,58,237,0.2)",
        backdropFilter: "blur(24px)",
      }}
    >
      {/* Top gradient bar */}
      <div style={{ height: "3px", background: "linear-gradient(90deg, #7c3aed, #c94077, #7c3aed)" }} />

      <div style={{ padding: "22px 24px 24px" }}>
        <button onClick={onClose} style={{
          position: "absolute", top: "14px", right: "14px",
          background: "none", border: "none", cursor: "pointer",
          color: "rgba(255,255,255,0.3)",
        }}>
          <X size={16} strokeWidth={1.8} />
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
          <motion.div
            animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
          >
            <Lock size={18} strokeWidth={1.5} style={{ color: "#a78bfa" }} />
          </motion.div>
          <p style={{ fontFamily: "Playfair Display, serif", color: "white", fontSize: "1rem" }}>
            A Little Surprise
          </p>
        </div>

        <p style={{
          fontFamily: "'Dancing Script', 'Caveat', cursive",
          fontSize: "1.15rem", color: "rgba(216,180,254,0.85)",
          lineHeight: 1.6, marginBottom: "18px",
        }}>
          You can only access this on your birthday, Mimi. Come back December 1st ♡
        </p>

        {/* Countdown */}
        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          {[
            { val: cd.days,    label: "days"    },
            { val: cd.hours,   label: "hours"   },
            { val: cd.minutes, label: "min"     },
            { val: cd.seconds, label: "sec"     },
          ].map(({ val, label }) => (
            <div key={label} style={{
              flex: 1, textAlign: "center",
              background: "rgba(124,58,237,0.12)",
              border: "1px solid rgba(167,139,250,0.2)",
              borderRadius: "12px", padding: "10px 6px",
            }}>
              <p style={{ fontFamily: "Playfair Display, serif", color: "white",
                fontSize: "1.4rem", lineHeight: 1 }}>
                {String(val).padStart(2, "0")}
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", color: "rgba(167,139,250,0.5)",
                fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "4px" }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════════
export default function MemoryVault() {
  // Hooks must live inside the component (this was at module level before, which crashes)
  const birthday = useIsBirthday();

  const [screenshotsOpen, setScreenshotsOpen] = useState(false);
  const [birthdayNotif, setBirthdayNotif]     = useState(false);
  const [birthdayOpen, setBirthdayOpen]       = useState(false);

  function handleVoiceNotes() {
    document.getElementById("open-when-section")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSecretLetter() {
    window.dispatchEvent(new CustomEvent("triggerSecretLetter"));
  }

  function handleMemories() {
    window.dispatchEvent(new CustomEvent("openMemoryWall"));
  }

  function handleSurprise() {
    if (isBirthday()) {
      setBirthdayNotif(false);
      setBirthdayOpen(true);
    } else {
      setBirthdayNotif(true);
    }
  }

  const CARDS = [
    {
      icon: Mic, title: "Voice Notes",
      desc: "Three voice notes recorded just for you. Open when you need to hear me.",
      accent: "#a78bfa",
      gradient: "linear-gradient(145deg, rgba(124,58,237,0.12) 0%, rgba(10,7,25,0.8) 100%)",
      onClick: handleVoiceNotes, delay: 0.1,
    },
    {
      icon: Mail, title: "Secret Letters",
      desc: "Things I struggle to say out loud. Read when you're ready.",
      accent: "#f472b6",
      gradient: "linear-gradient(145deg, rgba(201,64,119,0.12) 0%, rgba(10,7,25,0.8) 100%)",
      onClick: handleSecretLetter, delay: 0.2,
    },
    {
      icon: Heart, title: "Memories",
      desc: "Our memory wall. Every photo, every moment, all in one place.",
      accent: "#e879a0",
      gradient: "linear-gradient(145deg, rgba(232,121,160,0.1) 0%, rgba(10,7,25,0.8) 100%)",
      onClick: handleMemories, delay: 0.3,
    },
    {
      icon: Smartphone, title: "Screenshots",
      desc: "Ten screenshots saved across our conversations. Proof this was real.",
      accent: "#60a5fa",
      gradient: "linear-gradient(145deg, rgba(96,165,250,0.1) 0%, rgba(10,7,25,0.8) 100%)",
      onClick: () => setScreenshotsOpen(true), delay: 0.4,
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#06040f] py-32 px-6">

      {/* Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/10 blur-[160px]" />
        <div className="absolute top-20 right-10 w-64 h-64 bg-pink-500/8 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-violet-500/8 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.5em] text-purple-300/60 text-xs mb-5">Private Archive</p>
          <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
            The Memory<span className="text-purple-300"> Vault.</span>
          </h2>
          <p className="text-white/40 mt-6 max-w-md mx-auto text-base leading-relaxed">
            Some memories deserve more than disappearing chats.
          </p>
        </motion.div>

        {/* ── 2×2 card grid ── */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "18px",
          marginBottom: "18px",
        }}
          className="grid-cols-1 md:grid-cols-2"
        >
          {CARDS.map(c => <VaultCard key={c.title} {...c} />)}
        </div>

        {/* ── Little Surprise — full width ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.5 }}
          onClick={handleSurprise}
          role="button"
          tabIndex={0}
          aria-label={birthday ? "Open your birthday letter" : "A little surprise, unlocks on your birthday"}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSurprise();
            }
          }}
          whileHover={{ y: -4, transition: { duration: 0.25 } }}
          style={{
            position: "relative", borderRadius: "2rem", overflow: "hidden",
            padding: "2.5rem 3rem", cursor: "pointer",
            background: "linear-gradient(135deg, rgba(251,191,36,0.08) 0%, rgba(251,146,60,0.06) 50%, rgba(10,7,25,0.85) 100%)",
            border: birthday
              ? "1px solid rgba(251,191,36,0.45)"
              : "1px solid rgba(251,191,36,0.15)",
            boxShadow: birthday
              ? "0 8px 50px rgba(251,191,36,0.16), 0 0 0 1px rgba(251,191,36,0.06)"
              : "0 8px 40px rgba(0,0,0,0.4)",
            display: "flex", alignItems: "center", gap: "3rem",
            transition: "border-color 0.6s ease, box-shadow 0.6s ease",
          }}
        >
          {/* Ambient glow: slowly breathes once it's unlocked */}
          <motion.div
            animate={birthday ? { opacity: [0.6, 1, 0.6], scale: [1, 1.12, 1] } : { opacity: 1, scale: 1 }}
            transition={birthday ? { duration: 5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
            style={{
              position: "absolute", top: "-40%", left: "10%",
              width: "300px", height: "300px", borderRadius: "50%",
              background: birthday
                ? "radial-gradient(circle, rgba(251,191,36,0.16) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(251,191,36,0.08) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          {/* Lock icon: shakes while locked, gently glows when unlocked */}
          <motion.div
            animate={
              birthday
                ? { rotate: 0, boxShadow: [
                    "0 0 0px rgba(251,191,36,0)",
                    "0 0 28px rgba(251,191,36,0.35)",
                    "0 0 0px rgba(251,191,36,0)",
                  ] }
                : { rotate: [0, -8, 8, -5, 5, 0] }
            }
            transition={
              birthday
                ? { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
                : { duration: 3, repeat: Infinity, repeatDelay: 4 }
            }
            style={{
              flexShrink: 0, width: "72px", height: "72px", borderRadius: "20px",
              background: "linear-gradient(135deg, rgba(251,191,36,0.2), rgba(251,146,60,0.12))",
              border: "1px solid rgba(251,191,36,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            {birthday
              ? <Unlock size={30} strokeWidth={1.4} style={{ color: "rgba(251,191,36,0.95)" }} />
              : <Lock   size={30} strokeWidth={1.4} style={{ color: "rgba(251,191,36,0.9)" }} />}
          </motion.div>

          <div className="flex-1">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: "1.5rem", color: "rgba(255,255,255,0.95)" }}>
                A Little Surprise
              </h3>
              <motion.div
                animate={{ scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
              >
                <Star size={16} strokeWidth={1.4} style={{ color: "rgba(251,191,36,0.7)", fill: "rgba(251,191,36,0.3)" }} />
              </motion.div>
            </div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.85rem",
              color: birthday ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.38)",
              lineHeight: 1.65, transition: "color 0.6s ease" }}>
              {birthday
                ? "It’s today, Mimi. Open it whenever you’re ready."
                : "Something special waits for you — but only on your birthday. Come back on December 1st, Mimi."}
            </p>
          </div>

          <div style={{
            flexShrink: 0, fontFamily: "Inter, sans-serif", fontSize: "0.7rem",
            letterSpacing: "0.15em", textTransform: "uppercase",
            color: birthday ? "rgba(251,191,36,0.9)" : "rgba(251,191,36,0.5)",
            transition: "color 0.6s ease",
          }}>
            {birthday ? "Open →" : "Dec 1 →"}
          </div>
        </motion.div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.6 }}
          className="text-center mt-16 font-display text-2xl md:text-3xl text-white/60 leading-relaxed"
        >
          "Long distance may steal presence…<br />
          but it will never steal our memories."
        </motion.p>
      </div>

      {/* ── Modals ── */}
      <AnimatePresence>
        {screenshotsOpen && <ScreenshotsModal onClose={() => setScreenshotsOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {birthdayNotif && <BirthdayNotif onClose={() => setBirthdayNotif(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {birthdayOpen && <BirthdayLetter onClose={() => setBirthdayOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}