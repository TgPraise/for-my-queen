import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";
import { X, Download, ZoomIn, ChevronLeft, ChevronRight, Upload, Heart, Sparkles } from "lucide-react";
import { createClient } from "@supabase/supabase-js";

const CLOUD_NAME    = "dcxflaczj";
const UPLOAD_PRESET = "TGpreset";
const SUPABASE_URL  = "https://tkxqiushnfbcnvwfxrzo.supabase.co";
const SUPABASE_KEY  = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRreHFpdXNobmZiY252d2Z4cnpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI0NzI0MjIsImV4cCI6MjA5ODA0ODQyMn0.3HSTeay09YiJkCr6XkjInMHK0jE_61UXsnaGjzhYtw4";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// ── Preloaded album images ──
import _1        from "../../Mimi-alubm/1.jpg";
import _a1       from "../../Mimi-alubm/a1.jpeg";
import _i1       from "../../Mimi-alubm/i1.jpeg";
import _wedding4 from "../../Mimi-alubm/wedding-4.jpeg";
import _b1       from "../../Mimi-alubm/b1.jpg";
import _b2       from "../../Mimi-alubm/b2.jpg";
import _b3       from "../../Mimi-alubm/b3.jpg";
import _i2       from "../../Mimi-alubm/i2.jpeg";
import _g1       from "../../Mimi-alubm/g1.jpg";
import _b4       from "../../Mimi-alubm/b4.jpg";
import _g2       from "../../Mimi-alubm/g2.jpg";
import _b5       from "../../Mimi-alubm/b5.jpg";

const PRELOADED = [
  { src: _1,        rotate: -3.5, h: "260px" },
  { src: _a1,       rotate:  2.5, h: "210px" },
  { src: _i1,       rotate: -2,   h: "310px" },
  { src: _wedding4, rotate:  3,   h: "200px" },
  { src: _b1,       rotate: -4,   h: "250px" },
  { src: _b2,       rotate:  2,   h: "240px" },
  { src: _b3,       rotate: -3,   h: "280px" },
  { src: _i2,       rotate:  1.5, h: "215px" },
  { src: _g1,       rotate: -2.5, h: "265px" },
  { src: _b4,       rotate:  3.5, h: "235px" },
  { src: _g2,       rotate: -1.5, h: "290px" },
  { src: _b5,       rotate:  2.5, h: "225px", objPos: "top" },
];

const ROTATIONS = [-3.5, 2.5, -2, 3, -4, 2, -3, 1.5, -2.5, 3.5, -1.5, 2.5];
const HEIGHTS   = ["260px","210px","310px","200px","250px","240px","280px","215px","265px","235px","290px","225px"];

function buildCols(items, count) {
  const cols = Array.from({ length: count }, () => []);
  items.forEach((item, i) => cols[i % count].push({ ...item, idx: i }));
  return cols;
}

async function downloadPhoto(src) {
  try {
    const res = await fetch(src);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = src.split("/").pop(); a.click();
    URL.revokeObjectURL(url);
  } catch { window.open(src, "_blank"); }
}

// ── Photo card ──
function PhotoCard({ photo, onOpen }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: photo.rotate - 5 }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.8, delay: (photo.idx % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 40, transition: { duration: 0.2 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        position: "relative", borderRadius: "10px", overflow: "hidden",
        boxShadow: hovered
          ? "0 28px 60px rgba(0,0,0,0.75), 0 0 24px rgba(167,139,250,0.12)"
          : "0 12px 35px rgba(0,0,0,0.55)",
        cursor: "pointer", flexShrink: 0,
        zIndex: hovered ? 40 : photo.idx + 1,
        transition: "box-shadow 0.25s ease",
      }}
    >
      <img src={photo.src} alt=""
        style={{
          width: "100%", height: photo.h, objectFit: "cover", display: "block",
          filter: "brightness(0.92) saturate(1.05)",
          objectPosition: photo.objPos || "center",
        }}
      />
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            style={{
              position: "absolute", inset: 0,
              background: "rgba(4,2,14,0.52)",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
            }}
          >
            {[
              { Icon: ZoomIn,   onClick: () => onOpen(photo.idx), sz: 19 },
              { Icon: Download, onClick: e => { e.stopPropagation(); downloadPhoto(photo.src); }, sz: 17 },
            ].map(({ Icon, onClick, sz }, i) => (
              <motion.button key={i}
                initial={{ scale: 0.75 }} animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.93 }}
                onClick={onClick}
                style={{
                  width: "42px", height: "42px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.14)", backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.28)",
                  display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                }}>
                <Icon size={sz} strokeWidth={1.5} style={{ color: "white" }} />
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Upload card — always last on the wall ──
function UploadCard({ onUpload, uploading }) {
  const inputRef = useRef();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => !uploading && inputRef.current?.click()}
      style={{
        borderRadius: "10px",
        border: "1.5px dashed rgba(167,139,250,0.35)",
        background: "linear-gradient(145deg, rgba(124,58,237,0.06), rgba(201,64,119,0.04))",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "24px 18px", gap: "14px",
        cursor: uploading ? "wait" : "pointer",
        minHeight: "260px",
        transition: "border-color 0.25s, background 0.25s",
        boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "rgba(167,139,250,0.65)";
        e.currentTarget.style.background = "linear-gradient(145deg, rgba(124,58,237,0.1), rgba(201,64,119,0.07))";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "rgba(167,139,250,0.35)";
        e.currentTarget.style.background = "linear-gradient(145deg, rgba(124,58,237,0.06), rgba(201,64,119,0.04))";
      }}
    >
      <input ref={inputRef} type="file" accept="image/*" multiple style={{ display: "none" }}
        onChange={e => onUpload(Array.from(e.target.files))} />

      {/* Icon */}
      <motion.div
        animate={uploading ? { rotate: 360 } : { rotate: 0 }}
        transition={uploading ? { duration: 1, repeat: Infinity, ease: "linear" } : {}}
        style={{
          width: "48px", height: "48px", borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(201,64,119,0.15))",
          border: "1px solid rgba(167,139,250,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <Upload size={22} strokeWidth={1.5} style={{ color: "rgba(167,139,250,0.8)" }} />
      </motion.div>

      {/* Caption */}
      <p style={{
        fontFamily: "'Dancing Script', 'Caveat', cursive",
        fontSize: "1.05rem",
        color: "rgba(216,180,254,0.75)",
        textAlign: "center",
        lineHeight: 1.6,
        letterSpacing: "0.01em",
      }}>
        {uploading
          ? "Uploading your memory..."
          : "This wall has unlimited space. This is your chance to share every moment of your journey with me, and keep it in a safe place."
        }
      </p>

      {/* CTA label */}
      {!uploading && (
        <span style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "0.7rem",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(167,139,250,0.55)",
          marginTop: "4px",
        }}>
          Tap to Upload
        </span>
      )}
    </motion.div>
  );
}

// ── Full-wall modal ──
function WallModal({ allPhotos, onClose, onOpen, onUpload, uploading, isMobile }) {
  const colCount = isMobile ? 2 : 4;
  const offsets  = isMobile ? ["0px","40px"] : ["0px","55px","20px","75px"];
  // All photos + upload card at end
  const items = [...allPhotos, { isUpload: true, idx: allPhotos.length }];
  const cols  = buildCols(items, colCount);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        position: "fixed", inset: 0, zIndex: 998,
        backdropFilter: "blur(28px)", background: "rgba(6,3,16,0.9)",
        display: "flex", flexDirection: "column",
      }}
    >
      {/* Header */}
      <div style={{
        flexShrink: 0, padding: "18px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,7,18,0.95)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <p style={{ fontFamily: "Playfair Display, serif", color: "white", fontSize: "1.3rem" }}>
            All Memories
          </p>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.72rem",
            fontFamily: "Inter, sans-serif", marginTop: "2px" }}>
            {allPhotos.length} {allPhotos.length === 1 ? "photo" : "photos"}
          </p>
        </div>
        <button onClick={onClose} style={{
          width: "38px", height: "38px", borderRadius: "50%",
          background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <X size={17} strokeWidth={1.8} style={{ color: "white" }} />
        </button>
      </div>

      {/* Scrollable grid */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "24px",
        scrollbarWidth: "thin", scrollbarColor: "rgba(167,139,250,0.25) transparent",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${colCount}, 1fr)`,
          gap: isMobile ? "12px" : "18px",
          alignItems: "start",
          maxWidth: "1200px", margin: "0 auto",
        }}>
          {cols.map((col, colIdx) => (
            <div key={colIdx} style={{
              display: "flex", flexDirection: "column",
              gap: isMobile ? "12px" : "18px",
              marginTop: offsets[colIdx],
            }}>
              {col.map(item =>
                item.isUpload
                  ? <UploadCard key="upload" onUpload={onUpload} uploading={uploading} />
                  : <PhotoCard key={item.idx} photo={item} onOpen={onOpen} />
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ── Lightbox ──
function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        position: "fixed", inset: 0, zIndex: 999,
        background: "rgba(4,2,12,0.96)", backdropFilter: "blur(32px)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: "24px",
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        style={{ position: "relative", maxWidth: "min(740px, 92vw)", width: "100%" }}
      >
        <img src={photos[index].src} alt=""
          style={{ width: "100%", maxHeight: "82vh", objectFit: "contain",
            display: "block", borderRadius: "12px",
            boxShadow: "0 50px 120px rgba(0,0,0,0.85)" }} />

        <button onClick={onClose} style={{
          position: "absolute", top: "-16px", right: "-16px",
          width: "40px", height: "40px", borderRadius: "50%",
          background: "linear-gradient(135deg,#7c3aed,#c94077)",
          border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 20px rgba(201,64,119,0.5)",
        }}>
          <X size={17} strokeWidth={2} style={{ color: "white" }} />
        </button>

        {[
          { pos: { left: "-18px" }, onClick: onPrev, Icon: ChevronLeft },
          { pos: { right: "-18px" }, onClick: onNext, Icon: ChevronRight },
        ].map(({ pos, onClick, Icon }, i) => (
          <button key={i} onClick={onClick} style={{
            position: "absolute", top: "50%", transform: "translateY(-50%)", ...pos,
            width: "40px", height: "40px", borderRadius: "50%",
            background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.18)", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon size={18} strokeWidth={1.8} style={{ color: "white" }} />
          </button>
        ))}

        <button onClick={() => downloadPhoto(photos[index].src)} style={{
          position: "absolute", bottom: "14px", right: "14px",
          width: "38px", height: "38px", borderRadius: "50%",
          background: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.22)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Download size={16} strokeWidth={1.5} style={{ color: "white" }} />
        </button>

        <p style={{
          position: "absolute", bottom: "-30px", left: "50%", transform: "translateX(-50%)",
          color: "rgba(255,255,255,0.28)", fontSize: "0.7rem",
          letterSpacing: "0.18em", fontFamily: "Inter,sans-serif", whiteSpace: "nowrap",
        }}>
          {index + 1} / {photos.length}
        </p>
      </motion.div>
    </motion.div>
  );
}


// ── Toast notification ──
function Toast({ toasts }) {
  return (
    <div style={{
      position: "fixed", bottom: "28px", left: "50%",
      transform: "translateX(-50%)",
      zIndex: 9999,
      display: "flex", flexDirection: "column", alignItems: "center", gap: "10px",
      pointerEvents: "none",
    }}>
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 40, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "relative",
              display: "flex", alignItems: "center", gap: "12px",
              padding: "14px 24px",
              borderRadius: "50px",
              background: "linear-gradient(135deg, rgba(124,58,237,0.18), rgba(201,64,119,0.15))",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(216,180,254,0.25)",
              boxShadow: "0 8px 40px rgba(124,58,237,0.25), 0 2px 12px rgba(0,0,0,0.4)",
              whiteSpace: "nowrap", overflow: "hidden",
            }}
          >
            <motion.div animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ display: "flex", flexShrink: 0 }}>
              <Heart size={16} strokeWidth={1.5} style={{ color: "#f472b6", fill: "rgba(244,114,182,0.3)" }} />
            </motion.div>
            <p style={{
              fontFamily: "Dancing Script, Caveat, cursive",
              fontSize: "1.1rem", color: "rgba(255,255,255,0.92)", letterSpacing: "0.01em",
            }}>{toast.message}</p>
            <motion.div animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ display: "flex", flexShrink: 0 }}>
              <Sparkles size={14} strokeWidth={1.5} style={{ color: "rgba(216,180,254,0.7)" }} />
            </motion.div>
            <motion.div initial={{ scaleX: 1 }} animate={{ scaleX: 0 }}
              transition={{ duration: 3.5, ease: "linear" }}
              style={{
                position: "absolute", bottom: 0, left: "8%", width: "84%",
                height: "2px", borderRadius: "1px",
                background: "linear-gradient(90deg, #7c3aed, #f472b6)",
                transformOrigin: "left",
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

const TOAST_MSGS = [
  "Added to our wall",
  "Your memory is safe with me.",
  "One more moment, saved forever.",
  "Our wall just got more beautiful.",
  "Keeping this one close.",
];

// ══════════════════════════════════════════
//  MAIN COMPONENT
// ══════════════════════════════════════════
export default function MemoryWall() {
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [uploading, setUploading]           = useState(false);
  const [lightbox, setLightbox]             = useState(null);
  const [showModal, setShowModal]           = useState(false);
  const [isMobile, setIsMobile]             = useState(false);
  const [toasts, setToasts]                 = useState([]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check(); window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Listen for MemoryVault triggering the full wall modal
  useEffect(() => {
    function handleOpen() { setShowModal(true); }
    window.addEventListener("openMemoryWall", handleOpen);
    return () => window.removeEventListener("openMemoryWall", handleOpen);
  }, []);

  function showToast(message) {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, message }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000);
  }
  async function fetchUploaded() {
    const { data } = await supabase
      .from("memory_photos")
      .select("url, created_at")
      .order("created_at", { ascending: true });
    if (data) {
      setUploadedPhotos(data.map((row, i) => ({
        src: row.url,
        rotate: ROTATIONS[i % ROTATIONS.length],
        h: HEIGHTS[i % HEIGHTS.length],
      })));
    }
  }

  useEffect(() => {
    fetchUploaded();
    // Real-time subscription — new upload by anyone refreshes all clients
    const channel = supabase
      .channel("memory_photos_changes")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "memory_photos" },
        () => fetchUploaded())
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  // ── Upload: Cloudinary → Supabase ──
  async function handleUpload(files) {
    setUploading(true);
    for (const file of files) {
      try {
        console.log("📤 Uploading to Cloudinary:", file.name);

        const fd = new FormData();
        fd.append("file", file);
        fd.append("upload_preset", UPLOAD_PRESET);

        const res  = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          { method: "POST", body: fd }
        );
        const data = await res.json();
        console.log("☁️ Cloudinary response:", data);

        if (!data.secure_url) {
          console.error("❌ Cloudinary failed — no secure_url:", data);
          continue;
        }

        console.log("✅ Cloudinary URL:", data.secure_url);
        console.log("💾 Saving to Supabase...");

        const { error } = await supabase
          .from("memory_photos")
          .insert({ url: data.secure_url });

        if (error) {
          console.error("❌ Supabase insert failed:", error);
        } else {
          console.log("✅ Saved to Supabase successfully");
          const msg = TOAST_MSGS[Math.floor(Math.random() * TOAST_MSGS.length)];
          showToast(msg);
        }

      } catch (err) {
        console.error("💥 Upload crashed:", err);
      }
    }
    setUploading(false);
  }

  // ── Build photo arrays ──
  const allPhotos = [
    ...PRELOADED,
    ...uploadedPhotos,
  ].map((p, i) => ({ ...p, idx: i }));

  // Wall always shows all 12 preloaded + upload card
  // "View More" appears when there are uploaded photos to show
  const wallPhotos = PRELOADED.map((p, i) => ({ ...p, idx: i }));
  const hasMore    = uploadedPhotos.length > 0;

  const close = useCallback(() => setLightbox(null), []);
  const prev  = useCallback(() => setLightbox(i => (i - 1 + allPhotos.length) % allPhotos.length), [allPhotos.length]);
  const next  = useCallback(() => setLightbox(i => (i + 1) % allPhotos.length), [allPhotos.length]);

  useEffect(() => {
    const onKey = e => {
      if (lightbox === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, prev, next]);

  const colCount = isMobile ? 2 : 4;
  const offsets  = isMobile ? ["0px","40px"] : ["0px","55px","20px","75px"];

  // Main wall: 12 photos + upload card at end
  const wallItems = [...wallPhotos, { isUpload: true, idx: wallPhotos.length }];
  const cols      = buildCols(wallItems, colCount);

  return (
    <section className="relative bg-[#0a0712] overflow-hidden py-28 px-4 md:px-6">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-purple-600/10 blur-[200px]" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-pink-500/8 blur-[140px] rounded-full" />
        <div className="absolute bottom-20 left-10 w-60 h-60 bg-violet-500/8 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[0.5em] text-purple-300/60 text-xs mb-5">Our Moments</p>
          <h2 className="text-5xl md:text-7xl text-white font-display">Memory Wall.</h2>
          {uploadedPhotos.length > 0 && (
            <p className="text-white/30 text-sm mt-3 font-body">
              {allPhotos.length} memories shared
            </p>
          )}
        </motion.div>

        {/* ── Main wall: 12 photos + upload card ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${colCount}, 1fr)`,
          gap: isMobile ? "12px" : "20px",
          alignItems: "start",
        }}>
          {cols.map((col, colIdx) => (
            <div key={colIdx} style={{
              display: "flex", flexDirection: "column",
              gap: isMobile ? "12px" : "20px",
              marginTop: offsets[colIdx],
            }}>
              {col.map(item =>
                item.isUpload
                  ? <UploadCard key="upload" onUpload={handleUpload} uploading={uploading} />
                  : <PhotoCard key={item.idx} photo={item} onOpen={setLightbox} />
              )}
            </div>
          ))}
        </div>

        {/* ── View More — appears when uploaded photos exist ── */}
        <AnimatePresence>
          {hasMore && (
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
              className="flex justify-center mt-14"
            >
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={() => setShowModal(true)}
                style={{
                  padding: "14px 40px", borderRadius: "50px",
                  background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(201,64,119,0.12))",
                  border: "1px solid rgba(167,139,250,0.3)",
                  color: "rgba(255,255,255,0.85)", cursor: "pointer",
                  fontFamily: "Playfair Display, serif", fontSize: "1rem",
                  letterSpacing: "0.06em", backdropFilter: "blur(12px)",
                  boxShadow: "0 0 30px rgba(124,58,237,0.15)",
                }}
              >
                View All {allPhotos.length} Memories
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.6 }}
          className="text-center mt-10 text-white/20 text-xs tracking-[0.2em] uppercase"
        >
          Tap to preview · Download to keep
        </motion.p>
      </div>

      {/* ── Full wall modal ── */}
      <AnimatePresence>
        {showModal && (
          <WallModal
            allPhotos={allPhotos}
            onClose={() => setShowModal(false)}
            onOpen={idx => setLightbox(idx)}
            onUpload={handleUpload}
            uploading={uploading}
            isMobile={isMobile}
          />
        )}
      </AnimatePresence>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            photos={allPhotos}
            index={lightbox}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
      {/* ── Toast notifications ── */}
      <Toast toasts={toasts} />
    </section>
  );
}