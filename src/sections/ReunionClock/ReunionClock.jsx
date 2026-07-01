import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const START    = new Date("2026-02-14T00:00:00");
const REUNION  = new Date("2026-12-15T00:00:00");

function getElapsed() {
  const diff = Math.max(0, Date.now() - START.getTime());
  const s = Math.floor(diff / 1000);
  return {
    days:    Math.floor(s / 86400),
    hours:   Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

function getCountdown() {
  const diff = Math.max(0, REUNION.getTime() - Date.now());
  const s = Math.floor(diff / 1000);
  return {
    days:    Math.floor(s / 86400),
    hours:   Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/* ── Single animated digit ── */
function Digit({ value }) {
  return (
    <div className="relative overflow-hidden" style={{ width: "0.62em", height: "1.1em" }}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0 flex items-end justify-center"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function FlipNumber({ value, pad = 2, size = "clamp(3rem, 8vw, 6.5rem)" }) {
  const str = String(value).padStart(pad, "0");
  return (
    <div className="flex items-end justify-center font-display text-white"
      style={{ fontSize: size, lineHeight: 1, letterSpacing: "-0.02em" }}>
      {str.split("").map((d, i) => <Digit key={i} value={d} />)}
    </div>
  );
}

function TimeBlock({ value, label, pad, accent, pulse, size }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex flex-col items-center gap-4"
    >
      <div className="relative flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
          border: `1px solid ${accent}35`,
          borderRadius: "1.5rem",
          padding: "clamp(1rem, 3vw, 1.8rem) clamp(1.2rem, 3.5vw, 2.4rem)",
          backdropFilter: "blur(20px)",
          boxShadow: `0 0 40px ${accent}18, inset 0 1px 0 rgba(255,255,255,0.06)`,
          minWidth: "clamp(85px, 16vw, 155px)",
        }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}50, transparent)` }} />

        <FlipNumber value={value} pad={pad} size={size} />

        {pulse && (
          <motion.div className="absolute inset-0 rounded-[1.5rem] pointer-events-none"
            animate={{ boxShadow: [`0 0 0px ${accent}00`, `0 0 18px ${accent}40`, `0 0 0px ${accent}00`] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }} />
        )}
      </div>

      <p className="uppercase tracking-[0.3em] text-xs font-body" style={{ color: `${accent}cc` }}>
        {label}
      </p>
    </motion.div>
  );
}

function Separator() {
  return (
    <div className="hidden md:flex flex-col gap-3 items-center self-center pb-8">
      {[0, 0.3].map((delay, i) => (
        <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-white/25"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay }} />
      ))}
    </div>
  );
}

function ClockRow({ time, pad, colors, pulse, size }) {
  const units = [
    { key: "days",    label: "Days",    pad: pad ?? 3, accent: colors[0] },
    { key: "hours",   label: "Hours",   pad: 2,        accent: colors[1] },
    { key: "minutes", label: "Minutes", pad: 2,        accent: colors[2] },
    { key: "seconds", label: "Seconds", pad: 2,        accent: colors[3], pulse: true },
  ];
  return (
    <div className="flex flex-wrap items-start justify-center gap-3 md:gap-5 w-full">
      {units.map((u, i) => (
        <>
          <TimeBlock key={u.key} value={time[u.key]} label={u.label}
            pad={u.pad} accent={u.accent} pulse={u.pulse} size={size} />
          {i < 3 && <Separator key={`sep-${i}`} />}
        </>
      ))}
    </div>
  );
}

export default function ReunionClock() {
  const [elapsed,   setElapsed]   = useState(getElapsed);
  const [countdown, setCountdown] = useState(getCountdown);

  useEffect(() => {
    const id = setInterval(() => {
      setElapsed(getElapsed());
      setCountdown(getCountdown());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center px-6 py-24"
      style={{ background: "radial-gradient(ellipse at 50% 40%, #1a0b30 0%, #08040f 60%, #000 100%)" }}>

      {/* Ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(108,59,255,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,64,119,0.10) 0%, transparent 70%)" }} />

      <div className="relative z-10 flex flex-col items-center gap-20 max-w-5xl w-full">

        {/* ── Section 1: Time Together ── */}
        <div className="flex flex-col items-center gap-10 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.9 }}
            className="text-center flex flex-col gap-4">
            <p className="uppercase tracking-[0.5em] text-sm font-body"
              style={{ color: "rgba(216,150,200,0.7)" }}>
              Together since February 14, 2026
            </p>
            <h2 className="font-script text-white/95 leading-none"
              style={{ fontSize: "clamp(2.6rem, 7vw, 5.5rem)", textShadow: "0 0 80px rgba(201,64,119,0.45)" }}>
              Our Time Together
            </h2>
            <Divider />
          </motion.div>

          <ClockRow
            time={elapsed}
            colors={["#a78bfa", "#c084fc", "#e879a0", "#f472b6"]}
            size="clamp(2.6rem, 7vw, 5.5rem)"
          />

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.4, duration: 1 }}
            className="font-script text-center"
            style={{ fontSize: "clamp(1.1rem, 3vw, 1.7rem)", color: "rgba(240,168,200,0.7)",
              textShadow: "0 0 30px rgba(201,64,119,0.3)" }}>
            Every second with you is a gift, my love.
          </motion.p>
        </div>

        {/* ── Divider between the two clocks ── */}
        <motion.div initial={{ opacity: 0, scaleX: 0 }} whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }}
          className="w-full max-w-md flex items-center gap-5">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,64,119,0.4))" }} />
          <Heart size={16} strokeWidth={1.5} style={{ color: "rgba(251,113,133,0.5)" }} />
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(201,64,119,0.4), transparent)" }} />
        </motion.div>

        {/* ── Section 2: Reunion Countdown ── */}
        <div className="flex flex-col items-center gap-10 w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.9 }}
            className="text-center flex flex-col gap-4">
            <p className="uppercase tracking-[0.5em] text-sm font-body"
              style={{ color: "rgba(167,210,255,0.65)" }}>
              She returns December 15, 2026
            </p>
            <h2 className="font-script text-white/95 leading-none"
              style={{ fontSize: "clamp(2.6rem, 7vw, 5.5rem)", textShadow: "0 0 80px rgba(80,130,255,0.4)" }}>
              Until We're Together Again
            </h2>
            <Divider color="rgba(80,130,255,0.5)" />
          </motion.div>

          <ClockRow
            time={countdown}
            colors={["#60a5fa", "#818cf8", "#a78bfa", "#c084fc"]}
            size="clamp(2.6rem, 7vw, 5.5rem)"
          />

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.4, duration: 1 }}
            className="font-script text-center"
            style={{ fontSize: "clamp(1.1rem, 3vw, 1.7rem)", color: "rgba(160,200,255,0.65)",
              textShadow: "0 0 30px rgba(80,130,255,0.3)" }}>
            Every second less is one step closer to you.
          </motion.p>
        </div>

      </div>
    </section>
  );
}

function Divider({ color = "rgba(201,64,119,0.5)" }) {
  return (
    <div className="flex items-center gap-4 justify-center mt-1">
      <div className="h-px w-14" style={{ background: `linear-gradient(90deg, transparent, ${color})` }} />
      <Heart size={12} strokeWidth={1.5} style={{ color }} />
      <div className="h-px w-14" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </div>
  );
}