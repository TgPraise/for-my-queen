import { motion, AnimatePresence } from "framer-motion";
import { Heart, Crown, MapPin } from "lucide-react";
import dpImage from "../../Mimi-alubm/dp.jpeg";
import { useEffect, useState } from "react";

const START = new Date("2026-02-14T00:00:00");

const QUOTES = [
  "Distance changes places, not people.",
  "You are still my favourite place.",
  "Love survives oceans when it's real.",
  "Somewhere in the UK, my Queen exists.",
];

function getLive() {
  const now = new Date();
  const fmt = (tz) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now);
  return {
    lagos: fmt("Africa/Lagos"),
    london: fmt("Europe/London"),
    days: Math.floor((now - START) / 86400000),
  };
}

/* ── Blinking clock display ── */
function LiveClock({ label, tz, time, accent }) {
  const [h, m, s] = time.split(":");
  return (
    <div
      style={{
        background: "rgba(8,4,15,0.72)",
        backdropFilter: "blur(20px)",
        border: `1px solid ${accent}30`,
        borderRadius: "14px",
        padding: "12px 18px",
        minWidth: "130px",
      }}
    >
      <p
        style={{
          color: `${accent}99`,
          fontSize: "0.68rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          marginBottom: "6px",
          fontFamily: "Inter, sans-serif",
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
      >
        <MapPin
          size={10}
          strokeWidth={2}
          style={{ color: accent, opacity: 0.7 }}
        />
        {label}
      </p>
      <div
        style={{
          fontFamily: "Playfair Display, serif",
          color: "#fff",
          fontSize: "1.7rem",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          display: "flex",
          alignItems: "baseline",
          gap: "1px",
        }}
      >
        <span>{h}</span>
        <motion.span
          style={{ color: accent }}
          animate={{ opacity: [1, 0.15, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        >
          :
        </motion.span>
        <span>{m}</span>
        <span
          style={{
            fontSize: "1rem",
            color: "rgba(255,255,255,0.35)",
            marginLeft: "3px",
          }}
        >
          {s}
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [live, setLive] = useState(getLive);

  useEffect(() => {
    const q = setInterval(
      () => setQuoteIdx((p) => (p + 1) % QUOTES.length),
      4500,
    );
    const t = setInterval(() => setLive(getLive()), 1000);
    return () => {
      clearInterval(q);
      clearInterval(t);
    };
  }, []);

  const letters = "QUEEN".split("");

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ padding: "5rem 4vw" }}
    >
      {/* ── Aurora background ── */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: "-10%",
            left: "-5%",
            width: "60%",
            height: "70%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(108,59,255,0.13) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          style={{
            position: "absolute",
            bottom: "-10%",
            right: "-5%",
            width: "55%",
            height: "65%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(201,64,119,0.11) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid md:grid-cols-[1fr_auto] gap-10 md:gap-14 items-center">
        {/* ══════════ LEFT ══════════ */}
        <div
          className="flex flex-col"
          style={{ gap: "clamp(1rem, 2.5vh, 1.6rem)" }}
        >
          {/* "For My" whisper */}
          <motion.p
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            style={{
              fontFamily: "Caveat, cursive",
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              color: "rgba(201,64,119,0.85)",
              letterSpacing: "0.03em",
              lineHeight: 1,
            }}
          >
            For My
          </motion.p>

          {/* "QUEEN" — letter by letter detonation */}
          <div
            aria-label="QUEEN"
            style={{
              display: "flex",
              gap: "clamp(2px, 0.6vw, 10px)",
              overflow: "visible",
            }}
          >
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 70, rotateX: -60 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: 0.15 + i * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontWeight: 700,
                  fontSize: "clamp(4.5rem, 13vw, 10rem)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.03em",
                  background:
                    "linear-gradient(135deg, #f8f4f0 0%, #e8c4d4 38%, #c084fc 75%, #a78bfa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 28px rgba(201,64,119,0.28))",
                  display: "inline-block",
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Decorative rule */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              originX: 0,
              transformOrigin: "left",
            }}
          >
            <div
              style={{
                width: "100px",
                height: "1px",
                background:
                  "linear-gradient(90deg, rgba(201,64,119,0.9), transparent)",
              }}
            />
            <Crown
              size={14}
              strokeWidth={1.5}
              style={{ color: "rgba(201,64,119,0.5)" }}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.55 }}
            style={{
              fontFamily: "Inter, sans-serif",
              color: "rgba(255,255,255,0.5)",
              fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)",
              lineHeight: 1.75,
              maxWidth: "440px",
            }}
          >
            A world built from memories, reassurance,
            <br />
            late-night emotions, and a love too stubborn to disappear.
          </motion.p>

          {/* Rotating quote */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.75, duration: 0.8 }}
            style={{ minHeight: "2.2rem", position: "relative" }}
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={quoteIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55 }}
                style={{
                  position: "absolute",
                  fontFamily: "Caveat, cursive",
                  fontStyle: "italic",
                  fontSize: "clamp(1rem, 2.2vw, 1.4rem)",
                  color: "rgba(212,168,199,0.85)",
                  letterSpacing: "0.01em",
                }}
              >
                "{QUOTES[quoteIdx]}"
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Days-together pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.7 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              alignSelf: "flex-start",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.055), rgba(201,64,119,0.09))",
              border: "1px solid rgba(201,64,119,0.28)",
              borderRadius: "50px",
              padding: "9px 22px",
              backdropFilter: "blur(14px)",
              marginTop: "0.3rem",
            }}
          >
            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ display: "flex" }}
            >
              <Heart size={14} strokeWidth={2} style={{ color: "#f472b6" }} />
            </motion.span>
            <span
              style={{
                fontFamily: "Playfair Display, serif",
                color: "rgba(255,255,255,0.8)",
                fontSize: "0.9rem",
                letterSpacing: "0.04em",
              }}
            >
              {live.days} days together
            </span>
          </motion.div>
        </div>

        {/* ══════════ RIGHT ══════════ */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            width: "clamp(280px, 35vw, 420px)",
            flexShrink: 0,
          }}
        >
          {/* ── Photo frame ── */}
          <div style={{ position: "relative" }}>
            {/* Gradient border shell */}
            <div
              style={{
                borderRadius: "22px",
                background:
                  "linear-gradient(145deg, rgba(167,139,250,0.55), rgba(201,64,119,0.55), rgba(108,59,255,0.4))",
                padding: "2px",
                transform: "rotate(-1.2deg)",
                boxShadow:
                  "0 0 60px rgba(201,64,119,0.22), 0 0 120px rgba(108,59,255,0.12), 0 24px 60px rgba(0,0,0,0.5)",
              }}
            >
              <div
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "clamp(350px, 52vh, 540px)",
                    backgroundImage: `url(${dpImage})`,
                    backgroundSize: "contain",
                    backgroundRepeat: "repeat",
                    backgroundPosition: "center top",
                    filter: "brightness(0.88) saturate(1.15)",
                  }}
                />
                {/* Bottom vignette */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(8,4,15,0.75) 0%, rgba(8,4,15,0.1) 45%, transparent 70%)",
                  }}
                />
                {/* Clocks floating over photo */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "14px",
                    left: "14px",
                    right: "14px",
                    display: "flex",
                    gap: "10px",
                  }}
                >
                  <LiveClock
                    label="Lagos, Nigeria"
                    tz="WAT (UTC+1)"
                    time={live.lagos}
                    accent="#a78bfa"
                  />
                  <LiveClock
                    label="London, UK"
                    tz="BST (UTC+1)"
                    time={live.london}
                    accent="#f472b6"
                  />
                </div>
              </div>
            </div>

            {/* Crown label — top right corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.1, duration: 0.5, ease: "backOut" }}
              style={{
                position: "absolute",
                top: "-12px",
                right: "-12px",
                background: "linear-gradient(135deg, #c94077, #7c3aed)",
                borderRadius: "50%",
                width: "46px",
                height: "46px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 20px rgba(201,64,119,0.5)",
                border: "2px solid rgba(255,255,255,0.12)",
              }}
            >
              <Crown size={20} strokeWidth={1.5} style={{ color: "white" }} />
            </motion.div>
          </div>

          {/* ── Emotional status card ── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.7 }}
            style={{
              background:
                "linear-gradient(135deg, rgba(108,59,255,0.1), rgba(201,64,119,0.08))",
              border: "1px solid rgba(167,139,250,0.22)",
              borderRadius: "16px",
              padding: "14px 18px",
              backdropFilter: "blur(16px)",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.18, 1] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ flexShrink: 0, display: "flex" }}
            >
              <Heart
                size={22}
                strokeWidth={1.4}
                style={{ color: "#c084fc", fill: "rgba(192,132,252,0.2)" }}
              />
            </motion.div>
            <div>
              <p
                style={{
                  color: "rgba(167,139,250,0.65)",
                  fontSize: "0.68rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontFamily: "Inter, sans-serif",
                  marginBottom: "3px",
                }}
              >
                Emotional Status
              </p>
              <p
                style={{
                  fontFamily: "Caveat, cursive",
                  color: "rgba(255,255,255,0.88)",
                  fontSize: "1.15rem",
                }}
              >
                Probably missing you right now.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
