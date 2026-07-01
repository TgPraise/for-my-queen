import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

const LETTER_FONT = "'Dancing Script', cursive";

const paragraphs = [
  {
    type: "body",
    text: "We have an epic love story.",
  },
  {
    type: "body",
    text: "You know, I kinda hoped you'd be the one doing my send-off for school. Never imagined we'd be 3000 miles apart in 4 months...",
  },
  {
    type: "body",
    text: "But I'm not gonna talk about our love story — because I can't. So instead, Imma talk about maths.",
  },
  {
    type: "divider",
  },
  {
    type: "body",
    text: "I'm not a mathematician, but I do know this ",
  },
  {
    type: "indent",
    text: "There are infinite numbers between 0 and 1.",
  },
  {
    type: "indent",
    text: "There is 0.1, 0.12, 0.112... and an infinite collection of others.",
  },
  {
    type: "body",
    text: "Of course, there is a bigger infinity of numbers between 0 and 2, or between 0 and 1,000,000.",
  },
  {
    type: "emphasis",
    text: "Some infinities are simply bigger than other infinities.",
  },
  {
    type: "body",
    text: "A movie we used to love taught me that.",
  },
  {
    type: "divider",
  },
  {
    type: "body",
    text: "But I want more numbers than I'm likely to get.",
  },
  {
    type: "body",
    text: "And God, I want more days with you than what I got.",
  },
  {
    type: "divider",
  },
  {
    type: "address",
    text: "But Mimi, My Queen...",
  },
  {
    type: "body",
    text: "I cannot tell you how thankful I am for our little infinity...",
  },
  {
    type: "body",
    text: "...You gave me a forever, within a number of days...",
  },
  {
    type: "body",
    text: "...and for that, I am eternally grateful.",
  },
  {
    type: "closing",
    text: "I love you so much.",
  },
];

export default function SecretLetter() {
  const [open, setOpen] = useState(false);
  const [glowing, setGlowing] = useState(false);

  useEffect(() => {
    function handleTrigger() {
      setGlowing(true);
      setTimeout(() => { setGlowing(false); setOpen(true); }, 3000);
    }
    window.addEventListener("triggerSecretLetter", handleTrigger);
    return () => window.removeEventListener("triggerSecretLetter", handleTrigger);
  }, []);

  return (
    <>
      {/* Floating trigger dot */}
      <motion.button
        animate={glowing
          ? { scale: [1, 2.8, 2.2, 3, 2.5, 1.8, 2.5, 1],
              boxShadow: [
                "0 0 24px 6px rgba(216,180,254,0.7)",
                "0 0 80px 30px rgba(216,180,254,1)",
                "0 0 60px 20px rgba(201,64,119,0.9)",
                "0 0 100px 40px rgba(216,180,254,1)",
                "0 0 70px 25px rgba(167,139,250,0.9)",
                "0 0 90px 35px rgba(216,180,254,1)",
                "0 0 60px 20px rgba(201,64,119,0.8)",
                "0 0 24px 6px rgba(216,180,254,0.7)",
              ] }
          : { scale: [1, 1.35, 1], opacity: [0.45, 1, 0.45] }
        }
        transition={glowing
          ? { duration: 3, ease: "easeInOut" }
          : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }
        onClick={() => setOpen(true)}
        aria-label="Open secret letter"
        className="fixed bottom-10 right-10 z-[998] w-5 h-5 rounded-full bg-purple-300"
        style={{ boxShadow: "0 0 24px 6px rgba(216,180,254,0.7)" }}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4 md:p-8"
            style={{ backdropFilter: "blur(24px)", background: "rgba(5,2,14,0.85)" }}
            onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
          >
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl max-h-[90vh] flex flex-col"
              style={{
                background: "linear-gradient(160deg, #120920 0%, #0c0618 50%, #0f0b1e 100%)",
                border: "1px solid rgba(216,180,254,0.12)",
                borderRadius: "2rem",
                boxShadow: "0 0 120px rgba(120,60,200,0.15), 0 40px 80px rgba(0,0,0,0.6)",
              }}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-8 pt-7 pb-0 flex-shrink-0">
                <div className="flex flex-col gap-0.5">
                  <p style={{
                    fontFamily: LETTER_FONT,
                    fontSize: "0.85rem",
                    color: "rgba(216,180,254,0.5)",
                    letterSpacing: "0.05em",
                  }}>
                    A letter, just for you
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-white/30 hover:text-white/80 transition p-1"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Decorative line */}
              <div className="mx-8 mt-5 mb-6 flex-shrink-0">
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(216,180,254,0.2), transparent)" }} />
                </div>
              </div>

              {/* Scrollable letter body */}
              <div
                className="overflow-y-auto px-8 pb-10 flex-1"
                style={{ scrollbarWidth: "none" }}
              >
                <div className="flex flex-col" style={{ gap: "1.1rem" }}>
                  {paragraphs.map((p, i) => {
                    if (p.type === "divider") {
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.04, duration: 0.6 }}
                          className="flex items-center gap-4 my-1"
                        >
                          <div className="flex-1 h-px" style={{ background: "rgba(216,180,254,0.08)" }} />
                          <div className="w-1 h-1 rounded-full" style={{ background: "rgba(216,180,254,0.2)" }} />
                          <div className="flex-1 h-px" style={{ background: "rgba(216,180,254,0.08)" }} />
                        </motion.div>
                      );
                    }

                    const styles = {
                      body: {
                        fontFamily: LETTER_FONT,
                        fontSize: "clamp(1.2rem, 2.8vw, 1.5rem)",
                        color: "rgba(240,230,255,0.85)",
                        lineHeight: 1.75,
                        fontWeight: 500,
                      },
                      indent: {
                        fontFamily: LETTER_FONT,
                        fontSize: "clamp(1.15rem, 2.6vw, 1.45rem)",
                        color: "rgba(220,200,255,0.75)",
                        lineHeight: 1.75,
                        fontWeight: 500,
                        paddingLeft: "1.8rem",
                        fontStyle: "italic",
                      },
                      emphasis: {
                        fontFamily: LETTER_FONT,
                        fontSize: "clamp(1.3rem, 3vw, 1.65rem)",
                        color: "rgba(240,180,220,0.9)",
                        lineHeight: 1.7,
                        fontWeight: 600,
                        fontStyle: "italic",
                      },
                      address: {
                        fontFamily: LETTER_FONT,
                        fontSize: "clamp(1.5rem, 3.5vw, 2rem)",
                        color: "rgba(255,220,240,0.95)",
                        lineHeight: 1.5,
                        fontWeight: 700,
                      },
                      closing: {
                        fontFamily: LETTER_FONT,
                        fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
                        color: "rgba(255,255,255,0.95)",
                        lineHeight: 1.5,
                        fontWeight: 700,
                        marginTop: "0.6rem",
                        display: "block",
                        textAlign: "right",
                      },
                    };

                    return (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20px" }}
                        transition={{ delay: i * 0.03, duration: 0.7, ease: "easeOut" }}
                        style={styles[p.type]}
                      >
                        {p.text}
                      </motion.p>
                    );
                  })}

                  {/* Signature */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="flex justify-end pt-4 pb-2"
                  >
                    <div className="text-right">
                      <div className="h-px w-24 ml-auto mb-3" style={{ background: "linear-gradient(90deg, transparent, rgba(216,180,254,0.3))" }} />
                      <p style={{
                        fontFamily: LETTER_FONT,
                        fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)",
                        color: "rgba(216,180,254,0.55)",
                        fontStyle: "italic",
                      }}>
                        Yours, always.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Subtle bottom fade */}
              <div
                className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none rounded-b-[2rem]"
                style={{ background: "linear-gradient(to top, #0c0618, transparent)" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}