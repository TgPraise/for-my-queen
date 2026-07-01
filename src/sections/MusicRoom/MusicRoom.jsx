import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Music2 } from "lucide-react";
import { useState } from "react";

const songs = [
  {
    title: "Dusk Till Dawn",
    artist: "ZAYN ft. Sia",
    mood: "Distance means nothing when someone feels like home.",
    spotifyId: "1zQfR3QitInuCPrz4QxwhX",
  },
  {
    title: "Stereo Hearts",
    artist: "Gym Class Heroes ft. Adam Levine",
    mood: "Playful love. Emotional attachment. Soft obsession.",
    spotifyId: "0qOnSQQF0yzuPWsXrQ9paz",
  },
  {
    title: "Dandelions",
    artist: "Ruth B.",
    mood: "Quiet love during changing seasons of life.",
    spotifyId: "2eAvDnpXP5W0cVtiI0PUxV",
  },
  {
    title: "Ocean Eyes",
    artist: "Billie Eilish",
    mood: "The feeling of finally finding your person.",
    spotifyId: "7hDVYcQq6MxkdJGweuCtl9",
  },
];

export default function MusicRoom() {
  const [activeSong, setActiveSong] = useState(null);

  function select(song) {
    setActiveSong((prev) => (prev?.spotifyId === song.spotifyId ? null : song));
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#07050b] py-32 px-6">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-600/10 blur-[200px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img src="/music-room.jpg" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-black/70 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <p className="uppercase tracking-[0.4em] text-purple-300 text-sm mb-6">
            Nuestra Música
          </p>
          <h2 className="text-5xl md:text-7xl font-display leading-tight text-white">
            The Music
            <span className="text-purple-300"> Room.</span>
          </h2>
          <p className="mt-8 text-white/60 text-lg max-w-2xl mx-auto">
            Every love story deserves a soundtrack.
          </p>
        </motion.div>

        <div className="mt-24 grid md:grid-cols-2 gap-12 items-start">

          {/* ── LEFT — Song list ── */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-4"
          >
            {songs.map((song, index) => {
              const isActive = activeSong?.spotifyId === song.spotifyId;
              return (
                <motion.button
                  key={song.spotifyId}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  onClick={() => select(song)}
                  className="w-full text-left rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-3xl p-7 hover:bg-purple-500/10 transition-all"
                  style={{
                    borderColor: isActive ? "rgba(167,139,250,0.5)" : undefined,
                    background: isActive ? "rgba(167,139,250,0.09)" : undefined,
                    boxShadow: isActive ? "0 0 30px rgba(167,139,250,0.1)" : undefined,
                  }}
                >
                  <div className="flex items-center gap-5">

                    {/* Play / Pause icon */}
                    <div
                      className="flex-shrink-0 w-13 h-13 w-12 h-12 rounded-full flex items-center justify-center transition"
                      style={{
                        background: isActive
                          ? "linear-gradient(135deg, #7c3aed, #c94077)"
                          : "rgba(167,139,250,0.12)",
                        border: `1px solid ${isActive ? "transparent" : "rgba(167,139,250,0.2)"}`,
                        boxShadow: isActive ? "0 0 18px rgba(201,64,119,0.4)" : "none",
                        width: "48px", height: "48px",
                      }}
                    >
                      {isActive
                        ? <Pause size={16} strokeWidth={2} style={{ color: "#fff" }} />
                        : <Play  size={16} strokeWidth={2} style={{ color: "#a78bfa", marginLeft: "2px" }} />
                      }
                    </div>

                    {/* Track info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-lg truncate">{song.title}</p>
                      <p className="text-purple-300/70 text-sm mt-0.5 truncate">{song.artist}</p>
                      <p className="text-white/45 text-sm mt-2 leading-relaxed">{song.mood}</p>
                    </div>

                    {/* Active waveform bars */}
                    {isActive && (
                      <div className="flex-shrink-0 flex items-end gap-[3px] h-6">
                        {[0.5, 1, 0.7, 1, 0.4].map((h, i) => (
                          <motion.div
                            key={i}
                            className="w-[3px] rounded-full bg-purple-400"
                            animate={{ scaleY: [h, 1, h * 0.6, 1, h] }}
                            transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
                            style={{ height: "100%", transformOrigin: "bottom" }}
                          />
                        ))}
                      </div>
                    )}

                  </div>
                </motion.button>
              );
            })}

            {/* Idle hint */}
            {!activeSong && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-white/30 text-sm pt-2 tracking-wide flex items-center justify-center gap-2"
              >
                <Music2 size={13} strokeWidth={1.5} />
                Select a song to play
              </motion.p>
            )}
          </motion.div>

          {/* ── RIGHT — Player / vinyl ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="md:sticky md:top-24"
          >
            <AnimatePresence mode="wait">

              {/* Active song — Spotify embed */}
              {activeSong && (
                <motion.div
                  key={activeSong.spotifyId}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-[2.5rem] overflow-hidden border border-white/10"
                  style={{
                    boxShadow: "0 0 80px rgba(167,139,250,0.15), 0 0 30px rgba(201,64,119,0.1)",
                    background: "#0a0612",
                  }}
                >
                  {/* Track label above embed */}
                  <div className="px-8 pt-8 pb-4 flex items-center gap-4">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: "#c94077", boxShadow: "0 0 8px #c94077" }}
                    />
                    <div>
                      <p className="text-white/90 font-semibold">{activeSong.title}</p>
                      <p className="text-purple-300/60 text-sm">{activeSong.artist}</p>
                    </div>
                    {/* Live waveform */}
                    <div className="ml-auto flex items-end gap-[3px] h-5">
                      {[0.6, 1, 0.75, 1, 0.5].map((h, i) => (
                        <motion.div
                          key={i}
                          className="w-[3px] rounded-full bg-purple-400/60"
                          animate={{ scaleY: [h, 1, h * 0.5, 1, h] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
                          style={{ height: "100%", transformOrigin: "bottom" }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Full Spotify embed — 352px shows album art */}
                  <iframe
                    key={activeSong.spotifyId}
                    src={`https://open.spotify.com/embed/track/${activeSong.spotifyId}?utm_source=generator&theme=0`}
                    width="100%"
                    height="352"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    style={{ display: "block" }}
                    title={activeSong.title}
                  />

                  <div className="px-8 py-6">
                    <p className="text-white/40 text-sm italic leading-relaxed">
                      "{activeSong.mood}"
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Idle — vinyl + quote */}
              {!activeSong && (
                <motion.div
                  key="vinyl"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5 }}
                  className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_120px_rgba(168,85,247,0.12)]"
                >
                  <img
                    src="/vinyl.jpg"
                    alt="Vinyl"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-10 md:p-14">
                    <p className="text-white/80 text-3xl md:text-5xl font-display leading-tight max-w-xl">
                      "Even oceans away…
                      <br />
                      I still hear us in every song."
                    </p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}