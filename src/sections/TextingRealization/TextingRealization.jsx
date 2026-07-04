import { motion } from "framer-motion";
import { Heart, Wifi, Signal, BatteryFull } from "lucide-react";
import { useState, useEffect } from "react";

const messages = [
  "Are you really ignoring me?",
  "Okay fine.",
  "But I'm still not done talking to you.",
  "You know I miss you right?",
  "Reply me.",
  "I'm serious.",
];

function TypingDots() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      className="self-start flex items-center gap-1 px-4 py-3 rounded-3xl"
      style={{ background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.1)" }}
    >
      {[0, 0.15, 0.3].map((delay, i) => (
        <motion.span key={i}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1, repeat: Infinity, delay }}
          style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgba(216,180,254,0.7)" }}
        />
      ))}
    </motion.div>
  );
}

export default function TextingRealization() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= messages.length) return;
    const t = setTimeout(() => setVisible(v => v + 1), visible === 0 ? 600 : 1100);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <section className="relative min-h-screen overflow-hidden py-32 px-6">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-20 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <p className="uppercase tracking-[0.4em] text-purple-300/70 text-sm mb-6">The Realization</p>
          <h2 style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
            color: "white", lineHeight: 1.1,
          }}>
            The Moment<br /><span style={{ color: "#c084fc" }}>I Knew.</span>
          </h2>
          <div className="mt-10 space-y-6 text-white/65 text-lg leading-relaxed">
            <p>I know you never liked the space i gave when I'm upset</p>
            <p>And a regular girl would have actually not bored, but you...</p>
            <p>You're not regular. And I think that's obvious.</p>
            <p>No matter what the problem was you'd keep coming back, You'd not go away, you're not tired of calling...</p>
            <p>I found out you were different and thats what made you special.</p>
            <p style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "clamp(1.6rem, 3vw, 2.3rem)",
              color: "#c084fc", lineHeight: 1.4, paddingTop: "0.5rem",
            }}>
              "But I never got tired of hearing from you."
            </p>
          </div>
        </motion.div>

        {/* PHONE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
          className="flex justify-center"
        >
          <div style={{
            position: "relative", width: "min(340px, 88vw)", height: "680px",
            borderRadius: "3rem", overflow: "hidden",
            background: "linear-gradient(160deg, #0d0a16, #16101f)",
            border: "1px solid rgba(167,139,250,0.18)",
            boxShadow: "0 30px 100px rgba(124,58,237,0.18), 0 10px 40px rgba(0,0,0,0.6)",
          }}>

            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-4 pb-1 text-white/50 text-xs">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <Signal size={11} strokeWidth={2} />
                <Wifi size={11} strokeWidth={2} />
                <BatteryFull size={13} strokeWidth={2} />
              </div>
            </div>

            {/* Top bar — contact */}
            <div className="flex flex-col items-center gap-1 py-4 border-b"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <div style={{
                width: "38px", height: "38px", borderRadius: "50%",
                background: "linear-gradient(135deg, #7c3aed, #c94077)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Heart size={15} strokeWidth={1.5} style={{ color: "white" }} />
              </div>
              <p className="text-white/80 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>Mama</p>
            </div>

            {/* Messages */}
            <div className="p-5 flex flex-col gap-3" style={{ minHeight: "420px" }}>
              {messages.slice(0, visible).map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22,1,0.36,1] }}
                  className="self-start max-w-[78%] px-4 py-3 rounded-3xl"
                  style={{
                    background: "linear-gradient(135deg, rgba(124,58,237,0.22), rgba(201,64,119,0.14))",
                    border: "1px solid rgba(167,139,250,0.15)",
                  }}
                >
                  <p className="text-white/90 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>{msg}</p>
                </motion.div>
              ))}
              {visible < messages.length && visible > 0 && <TypingDots />}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}