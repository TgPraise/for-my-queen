import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { Heart, Cloud, Moon, ShieldCheck, Play, Pause, RotateCcw, ChevronLeft } from "lucide-react";

const SCRIPT = "'Dancing Script', 'Caveat', cursive";
const BAR_COUNT = 48;

const NOTES = [
  {
    id: "need",
    label: "I miss you",
    title: "Open When You Need Me",
    caption: "For when you just need to hear my voice.",
    src: "/voice/open-when-you-need-me.mp3",
    Icon: Heart,
    grad: ["#7c3aed", "#c94077"],
    glow: "rgba(201,64,119,0.4)",
    barTop: "rgba(167,139,250,0.9)",
    barBot: "rgba(201,64,119,0.95)",
  },
  {
    id: "miss",
    label: "I'm overthinking",
    title: "Open When You Miss Me",
    caption: "For when the distance feels too heavy.",
    src: "/voice/9c72-94b6-4c88-972e-5559567741d8.mp3",
    Icon: Cloud,
    grad: ["#be185d", "#f43f5e"],
    glow: "rgba(244,63,94,0.4)",
    barTop: "rgba(251,113,133,0.9)",
    barBot: "rgba(190,24,93,0.95)",
  },
  {
    id: "sleep",
    label: "I can't sleep",
    title: "Open When You Can't Sleep",
    caption: "For the quiet 3am moments.",
    src: "/voice/b9fe-5789-482e-99cc-e841b0726720.mp3",
    Icon: Moon,
    grad: ["#1d4ed8", "#6d28d9"],
    glow: "rgba(109,40,217,0.4)",
    barTop: "rgba(147,197,253,0.9)",
    barBot: "rgba(109,40,217,0.95)",
  },
  {
    id: "reassurance",
    label: "I need reassurance",
    title: "Open When You Need Reassurance",
    caption: "Listen carefully. No distance, timezone, or country could make me stop choosing you.",
    src: "/voice/reassurance.mp3",
    Icon: ShieldCheck,
    grad: ["#059669", "#0d9488"],
    glow: "rgba(13,148,136,0.4)",
    barTop: "rgba(110,231,183,0.9)",
    barBot: "rgba(13,148,136,0.95)",
  },
];

const BAR_DNA = Array.from({ length: BAR_COUNT }, (_, i) => {
  const center = BAR_COUNT / 2;
  const base = 1 - (Math.abs(i - center) / center) * 0.55;
  return {
    base,
    speed: 0.85 + Math.random() * 0.9,
    offset: (i / BAR_COUNT) * Math.PI * 2 + Math.random() * 0.5,
    variance: 0.28 + Math.random() * 0.55,
  };
});

function fmt(s) {
  if (!s || isNaN(s)) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

export default function ComfortRoom() {
  const [stage, setStage]       = useState("cards");
  const [note, setNote]         = useState(null);
  const [playing, setPlaying]   = useState(false);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent]   = useState(0);
  const [duration, setDuration] = useState(0);
  const [ended, setEnded]       = useState(false);

  const audioRef    = useRef(null);
  const ctxRef      = useRef(null);
  const analyserRef = useRef(null);
  const canvasRef   = useRef(null);
  const rafRef      = useRef(null);
  const startRef    = useRef(0);

  function ensureCtx() {
    if (ctxRef.current) return;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    const src = ctx.createMediaElementSource(audioRef.current);
    src.connect(analyser); analyser.connect(ctx.destination);
    ctxRef.current = ctx; analyserRef.current = analyser;
  }

  const drawActive = useCallback((n) => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;
    const ctx2 = canvas.getContext("2d");
    const W = canvas.width; const H = canvas.height;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const gapPx = 3;
    const barW = (W - (BAR_COUNT - 1) * gapPx) / BAR_COUNT;
    const t = (Date.now() - startRef.current) / 1000;
    analyser.getByteFrequencyData(data);
    ctx2.clearRect(0, 0, W, H);
    for (let i = 0; i < BAR_COUNT; i++) {
      const dna = BAR_DNA[i];
      const fft = data[Math.floor((i / BAR_COUNT) * data.length * 0.7)] / 255;
      const wave = Math.sin(t * dna.speed + dna.offset) * 0.5 + 0.5;
      const h = Math.max(4, (fft * 0.65 + wave * 0.35) * dna.base * dna.variance * H);
      const x = i * (barW + gapPx); const y = (H - h) / 2;
      const gr = ctx2.createLinearGradient(0, y, 0, y + h);
      gr.addColorStop(0, n.barTop); gr.addColorStop(1, n.barBot);
      ctx2.fillStyle = gr;
      ctx2.beginPath(); ctx2.roundRect(x, y, barW, h, 3); ctx2.fill();
    }
    rafRef.current = requestAnimationFrame(() => drawActive(n));
  }, []);

  const drawIdle = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2 = canvas.getContext("2d");
    const W = canvas.width; const H = canvas.height;
    ctx2.clearRect(0, 0, W, H);
    const gapPx = 3; const barW = (W - (BAR_COUNT - 1) * gapPx) / BAR_COUNT;
    const t = Date.now() / 1000;
    for (let i = 0; i < BAR_COUNT; i++) {
      const dna = BAR_DNA[i];
      const wave = Math.sin(t * 0.55 + dna.offset) * 0.5 + 0.5;
      const h = Math.max(4, wave * 0.18 * dna.base * H);
      const x = i * (barW + gapPx); const y = (H - h) / 2;
      ctx2.fillStyle = "rgba(255,255,255,0.1)";
      ctx2.beginPath(); ctx2.roundRect(x, y, barW, h, 3); ctx2.fill();
    }
    rafRef.current = requestAnimationFrame(drawIdle);
  }, []);

  useEffect(() => {
    if (stage !== "player" || !note) return;
    cancelAnimationFrame(rafRef.current);
    if (playing) { startRef.current = Date.now(); drawActive(note); }
    else drawIdle();
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing, stage, note, drawActive, drawIdle]);

  useEffect(() => {
    if (stage === "player") rafRef.current = requestAnimationFrame(drawIdle);
    return () => cancelAnimationFrame(rafRef.current);
  }, [stage]);

  useEffect(() => {
    if (!note) return;
    setPlaying(false); setProgress(0); setCurrent(0); setEnded(false);
  }, [note?.id]);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    ensureCtx();
    await ctxRef.current.resume();
    if (playing) { audio.pause(); setPlaying(false); }
    else { await audio.play(); setPlaying(true); setEnded(false); }
  }

  function seek(e) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    audio.currentTime = ratio * duration;
    setProgress(ratio);
  }

  function restart() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0; setProgress(0); setCurrent(0); setEnded(false);
  }

  function pickNote(n) { setNote(n); setStage("player"); }

  function goBack() {
    const audio = audioRef.current;
    if (audio) { audio.pause(); audio.currentTime = 0; }
    setPlaying(false); setEnded(false); setProgress(0);
    setNote(null); setStage("cards");
  }

  const subtitle = ended
    ? "I'm always here, Mimi."
    : playing ? "Close your eyes. I'm right here."
    : "Play whenever you need me.";

  const grad = note ? `linear-gradient(135deg, ${note.grad[0]}, ${note.grad[1]})` : "";

  return (
    <section className="relative min-h-screen overflow-hidden py-32 px-6"
      style={{ background: "radial-gradient(ellipse at 50% 45%, #160a2e 0%, #08040f 60%, #000 100%)" }}>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)" }} />
      <motion.div
        animate={{ opacity: playing ? 0.7 : 0.15, scale: playing ? 1.15 : 1 }}
        transition={{ duration: 3 }}
        className="absolute inset-0 pointer-events-none"
        style={{ background: note ? `radial-gradient(ellipse at 50% 45%, ${note.glow} 0%, transparent 60%)` : "none" }}
      />

      <audio
        ref={audioRef}
        src={note?.src}
        onTimeUpdate={(e) => { const a = e.target; setCurrent(a.currentTime); setProgress(a.duration ? a.currentTime / a.duration : 0); }}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={() => { setPlaying(false); setEnded(true); }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">

        <AnimatePresence mode="wait">

          {/* ══════ CARD SELECTION ══════ */}
          {stage === "cards" && (
            <motion.div
              key="cards"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.3 } }}
              className="flex flex-col items-center gap-12"
            >
              <div className="text-center flex flex-col gap-4">
                <p className="uppercase tracking-[0.4em] text-purple-300/60 text-sm">
                  Mama's Comfort Room
                </p>
                <h2 style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "clamp(2.6rem, 6vw, 4.5rem)",
                  color: "white", lineHeight: 1.15,
                }}>
                  A Safe Place <span style={{ color: "#c084fc" }}>For You.</span>
                </h2>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1.05rem" }}>
                  For the nights you miss me a little too much.
                </p>
              </div>

              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                {NOTES.map((n, i) => (
                  <motion.button
                    key={n.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: [0.22,1,0.36,1] }}
                    whileHover={{ scale: 1.025 }} whileTap={{ scale: 0.98 }}
                    onClick={() => pickNote(n)}
                    className="text-left flex items-center gap-4 rounded-[1.6rem] border backdrop-blur-2xl p-6 transition-all"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))",
                      borderColor: "rgba(255,255,255,0.07)",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = `linear-gradient(135deg, ${n.glow.replace('0.4','0.08')}, rgba(255,255,255,0.02))`;
                      e.currentTarget.style.borderColor = n.glow.replace('0.4','0.3');
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                    }}
                  >
                    <div className="flex-shrink-0 w-13 h-13 rounded-full flex items-center justify-center"
                      style={{ width: "52px", height: "52px",
                        background: `linear-gradient(135deg, ${n.grad[0]}, ${n.grad[1]})`,
                        boxShadow: `0 0 22px ${n.glow}` }}>
                      <n.Icon size={22} strokeWidth={1.5} style={{ color: "white" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p style={{ fontFamily: SCRIPT, fontSize: "1.3rem", color: "rgba(255,255,255,0.92)", lineHeight: 1.15 }}>
                        {n.label}
                      </p>
                      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.78rem", marginTop: "3px", fontFamily: "Inter, sans-serif" }}>
                        {n.caption}
                      </p>
                    </div>
                    <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                      <Play size={13} strokeWidth={2} style={{ color: "rgba(255,255,255,0.5)", marginLeft: "2px" }} />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ══════ PLAYER ══════ */}
          {stage === "player" && note && (
            <motion.div
              key={`player-${note.id}`}
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20, transition: { duration: 0.3 } }}
              transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
              className="flex flex-col gap-7"
            >
              <motion.button
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                onClick={goBack}
                className="flex items-center gap-2 self-start transition hover:opacity-70"
                style={{ color: "rgba(255,255,255,0.35)", fontFamily: "Inter, sans-serif", fontSize: "0.8rem", letterSpacing: "0.05em" }}
              >
                <ChevronLeft size={16} strokeWidth={1.5} />
                All Comforts
              </motion.button>

              <div className="text-center flex flex-col gap-1.5">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={subtitle}
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45 }}
                    style={{ fontFamily: SCRIPT, fontSize: "clamp(1.7rem, 5vw, 2.6rem)",
                      color: ended ? "rgba(240,180,210,0.9)" : "rgba(255,255,255,0.92)",
                      textShadow: `0 0 50px ${note.glow}`, lineHeight: 1.3 }}
                  >
                    {subtitle}
                  </motion.p>
                </AnimatePresence>
                <p style={{ color: "rgba(167,139,250,0.4)", fontSize: "0.72rem",
                  letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "Inter, sans-serif" }}>
                  {note.title}
                </p>
              </div>

              <div style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "2rem",
                backdropFilter: "blur(28px)",
                padding: "2.2rem 2rem 2rem",
                boxShadow: `0 0 100px ${note.glow.replace('0.4','0.12')}, 0 24px 60px rgba(0,0,0,0.4)`,
              }}>

                <canvas ref={canvasRef} width={520} height={88}
                  style={{ width: "100%", height: "88px", display: "block", marginBottom: "1.6rem" }} />

                <div onClick={seek} className="relative w-full cursor-pointer mb-2"
                  style={{ height: "6px", borderRadius: "3px", background: "rgba(255,255,255,0.08)" }}>
                  <div style={{
                    position: "absolute", inset: 0, right: `${(1 - progress) * 100}%`,
                    borderRadius: "3px", background: grad,
                    boxShadow: `0 0 10px ${note.glow}`, transition: "right 0.1s linear",
                  }} />
                  <div style={{
                    position: "absolute", top: "50%", transform: "translate(-50%,-50%)",
                    left: `${progress * 100}%`, width: "14px", height: "14px",
                    borderRadius: "50%", background: "white",
                    boxShadow: `0 0 10px ${note.glow}`, transition: "left 0.1s linear",
                  }} />
                </div>

                <div className="flex justify-between mb-7"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "0.72rem", color: "rgba(255,255,255,0.3)" }}>
                  <span>{fmt(current)}</span>
                  <span>{fmt(duration)}</span>
                </div>

                <div className="flex items-center justify-center gap-8">
                  <button onClick={restart} aria-label="Restart"
                    className="transition hover:scale-110 active:scale-95"
                    style={{ color: "rgba(255,255,255,0.25)" }}>
                    <RotateCcw size={20} strokeWidth={1.5} />
                  </button>

                  <motion.button
                    whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.93 }}
                    onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}
                    style={{
                      width: "72px", height: "72px", borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: grad, flexShrink: 0,
                      boxShadow: playing
                        ? `0 0 50px ${note.glow.replace('0.4','0.65')}, 0 0 90px ${note.glow.replace('0.4','0.3')}`
                        : `0 0 25px ${note.glow.replace('0.4','0.3')}`,
                      transition: "box-shadow 0.4s ease",
                    }}
                  >
                    {playing
                      ? <Pause size={26} strokeWidth={1.8} style={{ color: "white" }} />
                      : <Play  size={26} strokeWidth={1.8} style={{ color: "white", marginLeft: "3px" }} />
                    }
                  </motion.button>

                  <motion.div
                    animate={playing ? { scale: [1, 1.22, 1] } : { scale: 1 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{ color: playing ? note.barTop : "rgba(255,255,255,0.18)" }}>
                    <Heart size={20} strokeWidth={1.5} />
                  </motion.div>
                </div>
              </div>

              <AnimatePresence>
                {ended && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    style={{ fontFamily: SCRIPT, textAlign: "center", fontSize: "1.3rem",
                      color: "rgba(216,180,254,0.65)", fontStyle: "italic" }}>
                    "Whenever you need me, I'm just a replay away."
                  </motion.p>
                )}
              </AnimatePresence>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </section>
  );
}