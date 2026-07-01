import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useMemo } from "react";

export default function FinalScene() {
  // Stars positioned with % so this is resize-safe — no window.innerWidth dependency
  const stars = useMemo(() => Array.from({ length: 50 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 1.8 + 0.5,
    duration: 3 + Math.random() * 5,
    delay: Math.random() * 4,
  })), []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center px-6">

      <div className="absolute inset-0 bg-gradient-to-b from-[#08060f] via-black to-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-purple-600/10 blur-[180px] rounded-full pointer-events-none" />

      {/* Starfield — percentage based, no resize bugs */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((s, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
            animate={{ opacity: [0.15, 0.9, 0.15], y: [0, -10, 0] }}
            transition={{ duration: s.duration, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22,1,0.36,1] }}
        className="relative z-10 text-center max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.1, ease: "backOut" }}
          className="inline-flex items-center justify-center mb-7"
          style={{
            width: "52px", height: "52px", borderRadius: "16px",
            background: "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(201,64,119,0.15))",
            border: "1px solid rgba(167,139,250,0.3)",
          }}
        >
          <Heart size={22} strokeWidth={1.4} style={{ color: "#c084fc" }} />
        </motion.div>

        <p className="uppercase tracking-[0.4em] text-purple-300/70 text-sm mb-7">Encantado</p>

        <h1 style={{
          fontFamily: "Playfair Display, serif",
          fontSize: "clamp(2.6rem, 8vw, 6.5rem)",
          color: "white", lineHeight: 1.1,
        }}>
          Before You Go…
        </h1>

        <p style={{
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
          color: "rgba(216,180,254,0.85)",
          lineHeight: 1.6, marginTop: "2rem",
        }}>
          No matter how far life takes you,
          <br />
          I hope this place always reminds you
          <br />
          that somewhere in this world,
          <br />
          someone loves you deeply.
        </p>

        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-16 flex justify-center"
        >
          <Heart size={50} strokeWidth={1.2}
            style={{ color: "#c084fc", fill: "rgba(192,132,252,0.25)",
              filter: "drop-shadow(0 0 30px rgba(192,132,252,0.4))" }} />
        </motion.div>

        <p className="mt-12 text-white/35 text-sm tracking-[0.3em] uppercase">
          Mi Reina • Mi Hogar • Mi Persona Favorita
        </p>
      </motion.div>

      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
