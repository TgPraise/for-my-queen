import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const memories = [
  {
    id: 1,
    x: "15%",
    y: "25%",
    title: "The Beginning",
    text: "You appeared during a version of me I was trying hard to explain.",
  },

  {
    id: 2,
    x: "35%",
    y: "40%",
    title: "After",
    text: "Then one movie quietly became the beginning of our story.",
  },

  {
    id: 3,
    x: "55%",
    y: "30%",
    title: "Valentine's Day",
    text: "The day you became my girlfriend.",
  },

  {
    id: 4,
    x: "75%",
    y: "50%",
    title: "The Texts",
    text: "I pretended I didn't care... but I never stopped reading them.",
  },

  {
    id: 5,
    x: "50%",
    y: "70%",
    title: "Wedding Day",
    text: "You were so excited and somehow that made me happier than the event itself.",
  },

  {
    id: 6,
    x: "25%",
    y: "75%",
    title: "Tropical",
    text: "Ice cream. Games. One perfect ending to a beautiful day.",
  },

  {
    id: 7,
    x: "82%",
    y: "20%",
    title: "Mi Reina ⭐",
    text: "Of all the beautiful things that happened to me... you remain my favorite.",
  },
];

export default function Constellation() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="relative min-h-screen overflow-hidden bg-black py-32">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 w-[1000px] h-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[200px]" />
      </div>

      {/* Tiny Stars */}
      {Array.from({ length: 120 }).map((_, index) => (
        <div
          key={index}
          className="absolute w-[2px] h-[2px] bg-white/40 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto">

        <div className="text-center mb-24">

          <p className="uppercase tracking-[0.5em] text-purple-300 text-sm">
            Explore The Sky
          </p>

          <h2 className="text-5xl md:text-7xl text-white mt-6">
            The Constellation Of Us
          </h2>

          <p className="text-white/60 mt-8 max-w-xl mx-auto">
            Every star holds a memory.
          </p>

        </div>

        {/* Constellation Area */}
        <div className="relative h-[800px]">

          {/* Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full">
            <line
              x1="15%"
              y1="25%"
              x2="35%"
              y2="40%"
              stroke="rgba(200,180,255,.2)"
            />

            <line
              x1="35%"
              y1="40%"
              x2="55%"
              y2="30%"
              stroke="rgba(200,180,255,.2)"
            />

            <line
              x1="55%"
              y1="30%"
              x2="75%"
              y2="50%"
              stroke="rgba(200,180,255,.2)"
            />

            <line
              x1="75%"
              y1="50%"
              x2="50%"
              y2="70%"
              stroke="rgba(200,180,255,.2)"
            />
          </svg>

          {memories.map((memory) => (

            <motion.button
              key={memory.id}
              whileHover={{
                scale: 1.3,
              }}
              onClick={() => setSelected(memory)}
              className="
                absolute
                w-5
                h-5
                rounded-full
                bg-purple-300
                shadow-[0_0_25px_rgba(216,180,254,1)]
              "
              style={{
                left: memory.x,
                top: memory.y,
              }}
            />

          ))}

        </div>

      </div>

      {/* Modal */}
      <AnimatePresence>

        {selected && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="
              fixed
              inset-0
              bg-black/80
              backdrop-blur-xl
              z-[999]
              flex
              items-center
              justify-center
              p-6
            "
          >

            <motion.div
              initial={{
                scale: 0.8,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.8,
                opacity: 0,
              }}
              onClick={(e) => e.stopPropagation()}
              className="
                max-w-xl
                rounded-[2rem]
                border
                border-white/10
                bg-[#12091f]
                p-10
              "
            >

              <h3 className="text-3xl text-white">
                {selected.title}
              </h3>

              <p className="mt-6 text-white/70 leading-relaxed">
                {selected.text}
              </p>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}