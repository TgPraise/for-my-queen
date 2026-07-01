import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Waves, Sofa, Bed, CloudRain, Home, Heart } from "lucide-react";

const ROOMS = [
  {
    id: "living",
    icon: Sofa,
    name: "The Living Room",
    time: "Evenings",
    desc: "Where we'll argue about what to watch and end up rewatching the same show anyway. Your feet in my lap. The TV mostly ignored.",
    accent: "#a78bfa",
    grad: "linear-gradient(160deg, rgba(124,58,237,0.16), rgba(10,7,20,0.9))",
  },
  {
    id: "pool",
    icon: Waves,
    name: "The Swimming Pool",
    time: "Lazy Afternoons",
    desc: "You can't swim. You'll never admit it, you'll just keep flailing trying to keep up with me anyway. And somehow, even gasping for air mid-stroke, you'll still be the most beautiful thing in the water.",
    accent: "#06b6d4",
    grad: "linear-gradient(160deg, rgba(6,182,212,0.14), rgba(10,7,20,0.9))",
  },
  {
    id: "bedroom",
    icon: Bed,
    name: "The Bedroom",
    time: "Late Nights",
    desc: "No more 8-hour time difference between pillows. Just you, me, and the quiet relief of finally being in the same room. Though let's be honest, neither of us is getting much sleep — we're both a little crazy that way.",
    accent: "#ec4899",
    grad: "linear-gradient(160deg, rgba(236,72,153,0.14), rgba(10,7,20,0.9))",
  },
  {
    id: "balcony",
    icon: CloudRain,
    name: "The Balcony",
    time: "Rainy Days",
    desc: "Two chairs. One blanket. We'll watch the rain we used to watch separately, finally watching it together.",
    accent: "#60a5fa",
    grad: "linear-gradient(160deg, rgba(96,165,250,0.14), rgba(10,7,20,0.9))",
  },
];

function RoomCard({ room, index, active, onClick }) {
  const Icon = room.icon;
  const isActive = active === room.id;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(room.id)}
      style={{
        position: "relative",
        borderRadius: "1.8rem",
        overflow: "hidden",
        cursor: "pointer",
        background: room.grad,
        border: `1px solid ${room.accent}${isActive ? "50" : "1f"}`,
        boxShadow: isActive
          ? `0 30px 70px rgba(0,0,0,0.5), 0 0 50px ${room.accent}25`
          : "0 12px 35px rgba(0,0,0,0.35)",
        transition: "box-shadow 0.4s ease, border-color 0.4s ease",
      }}
    >
      <motion.div
        layout
        style={{ padding: "2rem" }}
      >
        {/* Top row */}
        <div className="flex items-start justify-between mb-6">
          <motion.div
            animate={{ scale: isActive ? 1.1 : 1 }}
            style={{
              width: "54px", height: "54px", borderRadius: "16px",
              background: `linear-gradient(135deg, ${room.accent}35, ${room.accent}15)`,
              border: `1px solid ${room.accent}40`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <Icon size={24} strokeWidth={1.4} style={{ color: room.accent }} />
          </motion.div>

          <span style={{
            fontFamily: "Inter, sans-serif", fontSize: "0.68rem",
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: `${room.accent}99`,
          }}>
            {room.time}
          </span>
        </div>

        <h3 style={{
          fontFamily: "Playfair Display, serif", fontSize: "1.7rem",
          color: "rgba(255,255,255,0.95)", marginBottom: "0.8rem",
        }}>
          {room.name}
        </h3>

        <AnimatePresence>
          {isActive ? (
            <motion.p
              key="full"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "1.25rem", lineHeight: 1.6,
                color: "rgba(255,255,255,0.8)",
              }}
            >
              {room.desc}
            </motion.p>
          ) : (
            <motion.p
              key="preview"
              style={{
                fontFamily: "Inter, sans-serif", fontSize: "0.85rem",
                lineHeight: 1.6, color: "rgba(255,255,255,0.35)",
              }}
            >
              {room.desc.split(".")[0]}...
            </motion.p>
          )}
        </AnimatePresence>

        {!isActive && (
          <p style={{
            marginTop: "1rem", fontFamily: "Inter, sans-serif", fontSize: "0.68rem",
            letterSpacing: "0.1em", textTransform: "uppercase", color: `${room.accent}80`,
          }}>
            Tap to step inside →
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Apartment() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative min-h-screen overflow-hidden py-32 px-6"
      style={{ background: "radial-gradient(ellipse at 50% 30%, #150b28 0%, #07040f 60%, #000 100%)" }}>

      {/* Rain ambiance */}
      <div className="absolute inset-0 bg-[url('/rain.gif')] bg-cover opacity-[0.06] pointer-events-none" />

      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9 }}
          className="text-center mb-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.1, duration: 0.6, ease: "backOut" }}
            className="inline-flex items-center justify-center mb-6"
            style={{
              width: "60px", height: "60px", borderRadius: "18px",
              background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(201,64,119,0.12))",
              border: "1px solid rgba(167,139,250,0.25)",
            }}
          >
            <Home size={26} strokeWidth={1.4} style={{ color: "#c084fc" }} />
          </motion.div>

          <p className="uppercase tracking-[0.5em] text-purple-300/60 text-sm mb-5">
            A Blueprint, Not Yet Built
          </p>
          <h2 style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            color: "white", lineHeight: 1.15,
          }}>
            Our Future <span style={{ color: "#c084fc" }}>Apartment.</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1.05rem", marginTop: "1.2rem",
            maxWidth: "480px", margin: "1.2rem auto 0" }}>
            Four rooms that don't exist yet. A life I'm already living in my head.
          </p>
        </motion.div>

        {/* Room grid */}
        <div className="grid sm:grid-cols-2 gap-5 mt-16">
          {ROOMS.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i}
              active={active} onClick={id => setActive(prev => prev === id ? null : id)} />
          ))}
        </div>

        {/* Closing line */}
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.6, duration: 1 }}
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
            color: "rgba(216,180,254,0.7)",
            textAlign: "center", marginTop: "5rem",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
          }}
        >
          <Heart size={16} strokeWidth={1.5} style={{ color: "#f472b6" }} />
          It's not much yet. But it's ours.
        </motion.p>
      </div>
    </section>
  );
}