import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      {/* Main Cursor */}
      <motion.div
        animate={{
          x: position.x - 10,
          y: position.y - 10,
        }}
        transition={{
          type: "spring",
          damping: 20,
          stiffness: 300,
        }}
        className="
          fixed
          top-0
          left-0
          z-[9999]
          w-5
          h-5
          rounded-full
          bg-purple-300
          pointer-events-none
          shadow-[0_0_25px_rgba(216,180,254,0.9)]
        "
      />

      {/* Outer Ring */}
      <motion.div
        animate={{
          x: position.x - 20,
          y: position.y - 20,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 150,
        }}
        className="
          fixed
          top-0
          left-0
          z-[9998]
          w-10
          h-10
          rounded-full
          border
          border-purple-300/40
          pointer-events-none
        "
      />
    </>
  );
}