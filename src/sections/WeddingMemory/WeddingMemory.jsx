import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import wedding1 from "../../Mimi-alubm/wedding-1.jpeg";
import wedding2 from "../../Mimi-alubm/wedding-2.jpeg";
import wedding3 from "../../Mimi-alubm/wedding-3.jpeg";
import wedding4 from "../../Mimi-alubm/wedding-4.jpeg";

const PHOTOS = [
  {
    src: wedding1,
    top: "0px", left: "10px",
    width: "260px", height: "340px",
    rotate: -4.5, zIndex: 2, delay: 0.1,
  },
  {
    src: wedding2,
    top: "30px", left: "240px",
    width: "230px", height: "195px",
    rotate: 3, zIndex: 4, delay: 0.25,
  },
  {
    src: wedding3,
    top: "230px", left: "170px",
    width: "240px", height: "210px",
    rotate: -2, zIndex: 3, delay: 0.4,
  },
  {
    src: wedding4,
    top: "300px", left: "10px",
    width: "220px", height: "270px",
    rotate: 3.5, zIndex: 1, delay: 0.55,
  },
];

// Collage natural dimensions
const COLLAGE_W = 490;
const COLLAGE_H = 580;

export default function WeddingMemory() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function calc() {
      const available = Math.min(window.innerWidth - 48, 560);
      setScale(Math.min(1, available / COLLAGE_W));
    }
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden py-32 px-6 bg-[#120d08]">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-yellow-500/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute top-20 left-20 w-40 h-40 bg-orange-300/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <p className="uppercase tracking-[0.4em] text-yellow-200/70 text-sm mb-6">
            One Of My Favourite Days
          </p>
          <h2 className="text-5xl md:text-7xl font-display leading-tight text-white">
            The Wedding
            <span className="text-yellow-200"> Memory.</span>
          </h2>
        </motion.div>

        <div className="mt-24 grid md:grid-cols-2 gap-16 items-center">

          {/* ── Scattered collage — works on all screen sizes ── */}
          <div
            style={{
              position: "relative",
              width: "100%",
              // Height scales with the collage so nothing gets cut off
              height: `${COLLAGE_H * scale}px`,
            }}
          >
            {/* Inner collage at natural size, scaled down on small screens */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                transform: `translateX(-50%) scale(${scale})`,
                transformOrigin: "top center",
                width: `${COLLAGE_W}px`,
                height: `${COLLAGE_H}px`,
              }}
            >
              {PHOTOS.map((photo, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: -30, rotate: photo.rotate - 6, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, rotate: photo.rotate, scale: 1 }}
                  whileHover={{
                    scale: 1.07,
                    rotate: 0,
                    zIndex: 20,
                    boxShadow: "0 40px 80px rgba(0,0,0,0.7), 0 0 40px rgba(251,191,36,0.12)",
                    transition: { duration: 0.3, ease: "easeOut" },
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.9,
                    delay: photo.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    position: "absolute",
                    top: photo.top,
                    left: photo.left,
                    width: photo.width,
                    zIndex: photo.zIndex,
                    cursor: "pointer",
                    borderRadius: "14px",
                    overflow: "hidden",
                    boxShadow: "0 20px 50px rgba(0,0,0,0.55), 0 6px 16px rgba(0,0,0,0.4)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    background: "linear-gradient(145deg, rgba(251,191,36,0.15), rgba(255,255,255,0.04))",
                    padding: "2px",
                  }}
                >
                  <div style={{ borderRadius: "12px", overflow: "hidden", position: "relative" }}>
                    <img
                      src={photo.src}
                      alt=""
                      style={{
                        width: "100%",
                        height: photo.height,
                        objectFit: "cover",
                        display: "block",
                        filter: "brightness(0.9) saturate(1.08) contrast(1.04)",
                      }}
                    />
                    <div style={{
                      position: "absolute", inset: 0,
                      background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)",
                      pointerEvents: "none",
                    }} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right text ── */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="backdrop-blur-3xl bg-white/5 border border-white/10 rounded-[3rem] p-12 shadow-[0_0_80px_rgba(255,200,100,0.06)]"
          >
            <div className="space-y-8 text-white/80 text-lg md:text-xl leading-relaxed">
              <p>Do you remember my first reaction when i saw you in that dress?</p>
              <p>I'll explain the feeling for.... for a moment everywhere went silent and I forgot for a slight sec that I was on the road with a friend 
                and i came down and hold you hands, looking at an eligant of bueaty and i was like "wow".
              </p>
              <p>It happened so fast but i don't think I'm every forgetting that day </p>
              <p>Keeping track of all your emotions that days was so easy from the moment you got there, lunch , the wedding event, tropical, the journey back. If i could go back I'll do it just the same.</p>
              <p className="text-yellow-100 font-display text-3xl md:text-4xl leading-tight pt-4">
                Some memories don't fade. They quietly become part of you.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}