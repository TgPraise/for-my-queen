import { motion } from "framer-motion";
import { Film } from "lucide-react";

export default function HotelStory() {
  return (
    <section className="relative min-h-screen overflow-hidden py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#12091f] to-black" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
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
            <Film size={22} strokeWidth={1.4} style={{ color: "#c084fc" }} />
          </motion.div>
          <p className="uppercase tracking-[0.4em] text-purple-300/70 text-sm mb-6">The Beginning</p>
          <h2 style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
            color: "white", lineHeight: 1.1,
          }}>
            The Story <span style={{ color: "#c084fc" }}>Of Us.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* IMAGE — border/radius/shadow all on same element (fixes the original bug) */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotate: -1.5 }}
            whileInView={{ opacity: 1, x: 0, rotate: -1.5 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            style={{
              borderRadius: "2.5rem",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 30px 80px rgba(168,85,247,0.2), 0 10px 40px rgba(0,0,0,0.5)",
              transition: "transform 0.4s ease",
            }}
          >
            <img
              src="/hotel-story.jpeg"
              alt="Our Story"
              style={{
                display: "block", width: "100%", height: "min(600px, 70vw)",
                objectFit: "cover", filter: "brightness(0.92) saturate(1.08)",
              }}
            />
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22,1,0.36,1] }}
            style={{
              background: "linear-gradient(150deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015))",
              border: "1px solid rgba(167,139,250,0.15)",
              borderRadius: "2.5rem",
              padding: "clamp(2rem, 4vw, 3.2rem)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 0 80px rgba(168,85,247,0.08)",
            }}
          >
            <div className="space-y-6 text-white/75 text-lg leading-relaxed">
              <p>"It's funny how one random conversation can quietly change your entire life."</p>
              <p>"You met me at a version of myself I was trying so hard to explain."</p>
              <p>"And somehow… you stayed long enough to understand me."</p>

              <p style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(1.6rem, 3vw, 2.1rem)",
                color: "#c084fc", lineHeight: 1.4, paddingTop: "0.5rem",
              }}>
                "Then one movie quietly became the beginning of our story."
              </p>

              <div style={{
                marginTop: "2rem", paddingTop: "2rem",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                textAlign: "center",
              }}>
                <p style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "clamp(1.4rem, 3vw, 1.8rem)",
                  color: "rgba(216,180,254,0.85)", lineHeight: 1.5,
                }}>
                  If you could go back in time…
                  <br />
                  would you do it all again?
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}