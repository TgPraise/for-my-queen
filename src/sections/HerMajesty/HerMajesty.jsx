import { motion } from "framer-motion";
import { Sparkles, Crown } from "lucide-react";
import profile from "../../Mimi-alubm/dp.jpg";

const compliments = [
  "A recep of the first wedding you attended.",
  "A memory vault of our shared moments.",
  "A pre-recorded voice clip made for stormy nights.",
  "A collection of our favorite songs.",
];

export default function HerMajesty() {
  return (
    <section className="relative min-h-screen py-32 px-6 overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 30% 20%, #150b28 0%, #07040f 60%, #000 100%)" }}>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-20 items-center relative z-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.1, ease: "backOut" }}
            className="inline-flex items-center justify-center mb-6"
            style={{
              width: "52px", height: "52px", borderRadius: "16px",
              background: "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(201,64,119,0.15))",
              border: "1px solid rgba(167,139,250,0.3)",
            }}
          >
            <Crown size={22} strokeWidth={1.4} style={{ color: "#c084fc" }} />
          </motion.div>

          <p className="uppercase tracking-[0.4em] text-purple-300/70 text-sm mb-5">Her Majesty</p>
          <h2 style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(2.8rem, 6vw, 5rem)",
            lineHeight: 1.1, color: "white",
          }}>
            Built<br /><span style={{ color: "#c084fc" }}>For Mama.</span>
          </h2>
          <p className="mt-8 text-white/55 text-lg leading-relaxed max-w-md">
            If we're gonna be apart this long, we'll need to house our memories
            <br /><br />
            This are a few content of your emotional paradise amongst many others.
          </p>

          <div className="mt-12 space-y-4">
            {compliments.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22,1,0.36,1] }}
                whileHover={{ x: 6 }}
                style={{
                  background: "linear-gradient(135deg, rgba(167,139,250,0.06), rgba(255,255,255,0.02))",
                  border: "1px solid rgba(167,139,250,0.12)",
                  borderRadius: "1.4rem",
                  padding: "1.1rem 1.3rem",
                  display: "flex", alignItems: "flex-start", gap: "0.8rem",
                  transition: "transform 0.25s ease",
                }}
              >
                <Sparkles size={15} strokeWidth={1.5} className="mt-1 flex-shrink-0"
                  style={{ color: "rgba(192,132,252,0.7)" }} />
                <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.25rem",
                  color: "rgba(216,180,254,0.9)", lineHeight: 1.4 }}>
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22,1,0.36,1] }}
          className="relative flex justify-center"
        >
          <div className="absolute w-[380px] h-[380px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(167,139,250,0.18) 0%, transparent 70%)", filter: "blur(20px)" }} />

          <div style={{
            position: "relative",
            borderRadius: "2.2rem",
            background: "linear-gradient(150deg, rgba(167,139,250,0.5), rgba(201,64,119,0.4))",
            padding: "2px",
            boxShadow: "0 30px 80px rgba(124,58,237,0.25), 0 10px 40px rgba(0,0,0,0.5)",
          }}>
            <div style={{ borderRadius: "2rem", overflow: "hidden", position: "relative" }}>
              <img
                src={profile}
                alt="My Queen"
                style={{
                  width: "min(340px, 80vw)", height: "520px",
                  objectFit: "cover", display: "block",
                  filter: "brightness(0.9) saturate(1.1)",
                }}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(8,4,15,0.85) 0%, transparent 50%)",
              }} />
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-white/45 text-sm mb-2 tracking-wide">Encantado</p>
                <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: "1.9rem", color: "white" }}>
                  My Queen
                </h3>
                <p className="text-purple-200/80 mt-2 text-sm tracking-wide">
                  Softness. Loyalty. Royalty.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}