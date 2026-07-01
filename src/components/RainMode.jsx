import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function RainMode() {
  return (
    <div className="fixed inset-0 z-[999] pointer-events-none overflow-hidden">

      {/* Rain overlay */}
      <div className="absolute inset-0 bg-[url('/rain.gif')] opacity-20" />

      {/* Floating hearts */}
      {Array.from({ length: 25 }).map((_, index) => (
        <motion.div
          key={index}
          initial={{
            y: "100vh",
            x: Math.random() * window.innerWidth,
            opacity: 0,
          }}
          animate={{
            y: "-20vh",
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
          className="absolute"
        >
          <Heart
            size={20 + Math.random() * 14}
            style={{ color: `rgba(240,130,180,${0.4 + Math.random() * 0.5})`, fill: "currentColor" }}
          />
        </motion.div>
      ))}

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 rounded-full bg-black/50 backdrop-blur-2xl border border-white/10 px-8 py-5"
      >
        <p className="text-white text-center text-lg">
          What made you think about me while it was raining, mi amor?
        </p>
      </motion.div>

    </div>
  );
}