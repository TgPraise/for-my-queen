import { MapContainer, TileLayer, Marker, Polyline, useMap, Circle } from "react-leaflet";
import L from "leaflet";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import { MapPin, Plane, Navigation, ZoomIn, ZoomOut, Maximize2, X, Route, Clock, Wind, ArrowLeftRight } from "lucide-react";
import "leaflet/dist/leaflet.css";

const TG_POS   = [6.4281, 3.4219];
const TG_LABEL = "Lagos, Nigeria";

function toRad(d) { return (d * Math.PI) / 180; }
function toDeg(r) { return (r * 180) / Math.PI; }

function greatCirclePoints(start, end, n = 100) {
  const [la1, lo1] = start.map(toRad);
  const [la2, lo2] = end.map(toRad);
  return Array.from({ length: n + 1 }, (_, i) => {
    const f = i / n;
    const A = Math.sin((1 - f) * Math.PI) / Math.sin(Math.PI);
    const B = Math.sin(f * Math.PI) / Math.sin(Math.PI);
    const x = A * Math.cos(la1) * Math.cos(lo1) + B * Math.cos(la2) * Math.cos(lo2);
    const y = A * Math.cos(la1) * Math.sin(lo1) + B * Math.cos(la2) * Math.sin(lo2);
    const z = A * Math.sin(la1) + B * Math.sin(la2);
    return [toDeg(Math.atan2(z, Math.sqrt(x*x + y*y))), toDeg(Math.atan2(y, x))];
  });
}

function haversine([lat1, lon1], [lat2, lon2]) {
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2)**2;
  return Math.round(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
}

function midpoint([lat1, lon1], [lat2, lon2]) {
  const [φ1, λ1] = [toRad(lat1), toRad(lon1)];
  const [φ2, λ2] = [toRad(lat2), toRad(lon2)];
  const Bx = Math.cos(φ2) * Math.cos(λ2 - λ1);
  const By = Math.cos(φ2) * Math.sin(λ2 - λ1);
  const φm = Math.atan2(Math.sin(φ1) + Math.sin(φ2), Math.sqrt((Math.cos(φ1) + Bx)**2 + By**2));
  const λm = λ1 + Math.atan2(By, Math.cos(φ1) + Bx);
  return [toDeg(φm), toDeg(λm)];
}

function makeIcon(color, label) {
  return L.divIcon({
    className: "",
    iconAnchor: [18, 48],
    html: `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">
      <div style="background:${color};width:36px;height:36px;border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;
        box-shadow:0 0 20px ${color}88;border:2px solid rgba(255,255,255,0.3);">
        <div style="transform:rotate(45deg);width:9px;height:9px;border-radius:50%;background:white;opacity:0.9"></div>
      </div>
      <div style="background:rgba(6,3,14,0.88);border:1px solid ${color}55;border-radius:20px;
        padding:3px 10px;color:${color};font-size:10.5px;font-family:Inter,sans-serif;
        white-space:nowrap;letter-spacing:0.05em;backdrop-filter:blur(10px);">${label}</div>
    </div>`,
  });
}

function makeMidIcon() {
  return L.divIcon({
    className: "",
    iconAnchor: [14, 14],
    html: `<div style="width:28px;height:28px;border-radius:50%;
      background:linear-gradient(135deg,rgba(124,58,237,0.5),rgba(201,64,119,0.5));
      border:2px solid rgba(216,180,254,0.5);
      display:flex;align-items:center;justify-content:center;
      box-shadow:0 0 16px rgba(167,139,250,0.4);">
      <div style="width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,0.9)"></div>
    </div>`,
  });
}

const tgIcon   = makeIcon("#f472b6", "TG · Lagos");
const mimiIcon = makeIcon("#a78bfa", "Mimi");
const midIcon  = makeMidIcon();

// ── Map controls ──
function MapControls({ onFullscreen, fullscreen }) {
  const map = useMap();
  return (
    <div style={{
      position: "absolute", top: "16px", right: "16px", zIndex: 1000,
      display: "flex", flexDirection: "column", gap: "8px",
    }}>
      {[
        { Icon: ZoomIn,    action: () => map.zoomIn(),  title: "Zoom in"      },
        { Icon: ZoomOut,   action: () => map.zoomOut(), title: "Zoom out"     },
        { Icon: Maximize2, action: onFullscreen,        title: "Fullscreen"   },
      ].map(({ Icon, action, title }) => (
        <button key={title} onClick={action} title={title}
          style={{
            width: "38px", height: "38px", borderRadius: "12px",
            background: "rgba(10,5,24,0.88)", backdropFilter: "blur(12px)",
            border: "1px solid rgba(167,139,250,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "rgba(216,180,254,0.8)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
            transition: "background 0.2s, border-color 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(124,58,237,0.25)"; e.currentTarget.style.borderColor = "rgba(167,139,250,0.5)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(10,5,24,0.88)"; e.currentTarget.style.borderColor = "rgba(167,139,250,0.2)"; }}
        >
          <Icon size={16} strokeWidth={1.8} />
        </button>
      ))}
    </div>
  );
}

function FitBounds({ positions }) {
  const map = useMap();
  useEffect(() => {
    if (positions.length === 2) map.fitBounds(L.latLngBounds(positions), { padding: [70, 70] });
  }, [positions, map]);
  return null;
}

function AnimatedArc({ points }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => { i += 2; setN(i); if (i >= points.length) clearInterval(id); }, 16);
    return () => clearInterval(id);
  }, [points.length]);
  return (
    <>
      <Polyline positions={points} pathOptions={{ color: "rgba(167,139,250,0.12)", weight: 3, opacity: 1 }} />
      <Polyline positions={points.slice(0, n)} pathOptions={{ color: "#c084fc", weight: 2.5, dashArray: "8 5", opacity: 0.9 }} />
    </>
  );
}

// ── Stat pill ──
function StatPill({ Icon, accent, label, value, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
        border: `1px solid ${accent}25`,
        borderRadius: "1.4rem", padding: "1.2rem 1.4rem",
        display: "flex", alignItems: "center", gap: "1rem",
        backdropFilter: "blur(16px)",
      }}
    >
      <div style={{
        width: "42px", height: "42px", borderRadius: "13px", flexShrink: 0,
        background: `linear-gradient(135deg, ${accent}28, ${accent}10)`,
        border: `1px solid ${accent}30`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={18} strokeWidth={1.5} style={{ color: accent }} />
      </div>
      <div>
        <p style={{ fontFamily: "Playfair Display, serif", color: "white", fontSize: "1.1rem", lineHeight: 1.1 }}>{value}</p>
        <p style={{ color: "rgba(255,255,255,0.38)", fontSize: "0.75rem", marginTop: "2px", fontFamily: "Inter, sans-serif" }}>{label}</p>
        {sub && <p style={{ color: `${accent}90`, fontSize: "0.7rem", marginTop: "1px", fontFamily: "Inter, sans-serif" }}>{sub}</p>}
      </div>
    </motion.div>
  );
}

export default function OurWorld() {
  const [mimiPos, setMimiPos]   = useState(null);
  const [mimiLabel, setMimiLabel] = useState("Locating...");
  const [locError, setLocError] = useState(false);
  const [distance, setDistance] = useState(null);
  const [arcPoints, setArcPoints] = useState([]);
  const [mid, setMid]           = useState(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [showMid, setShowMid]   = useState(false);

  const km   = distance;
  const mi   = distance ? Math.round(distance * 0.621371) : null;
  const hrs  = distance ? (distance / 900).toFixed(1) : null;
  const tzDiff = 1; // Lagos WAT = UK BST both UTC+1 in summer; in winter UK is UTC+0 so diff = 1

  const setup = useCallback(async (coords) => {
    setMimiPos(coords);
    const d = haversine(TG_POS, coords);
    setDistance(d);
    setArcPoints(greatCirclePoints(TG_POS, coords));
    setMid(midpoint(TG_POS, coords));
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${coords[0]}&lon=${coords[1]}&format=json`);
      const data = await res.json();
      const city = data.address?.city || data.address?.town || data.address?.county || "";
      const country = data.address?.country || "";
      setMimiLabel(city ? `${city}, ${country}` : country || "Your Location");
    } catch { setMimiLabel("Your Location"); }
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) { setup([54.9783, -1.6178]); setMimiLabel("Newcastle, UK"); return; }
    navigator.geolocation.getCurrentPosition(
      pos => setup([pos.coords.latitude, pos.coords.longitude]),
      () => { setLocError(true); setup([54.9783, -1.6178]); setMimiLabel("Newcastle, UK"); },
      { timeout: 8000 }
    );
  }, [setup]);

  const MapContent = (
    <>
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
      />
      <Marker position={TG_POS} icon={tgIcon} />
      {mimiPos && <Marker position={mimiPos} icon={mimiIcon} />}
      {arcPoints.length > 0 && <AnimatedArc points={arcPoints} />}
      {showMid && mid && <Marker position={mid} icon={midIcon} />}
      {showMid && mid && (
        <Circle center={mid} radius={500000}
          pathOptions={{ color: "#c084fc", fillColor: "#c084fc", fillOpacity: 0.04, weight: 1, dashArray: "6 6", opacity: 0.3 }} />
      )}
      {mimiPos && <FitBounds positions={[TG_POS, mimiPos]} />}
      <MapControls onFullscreen={() => setFullscreen(true)} fullscreen={fullscreen} />
    </>
  );

  return (
    <section className="min-h-screen bg-[#08060f] py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.9 }}
          className="text-center mb-16">
          <p className="uppercase tracking-[0.45em] text-purple-300/60 text-sm mb-5">Our World</p>
          <h2 style={{ fontFamily: "Playfair Display, serif",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)", color: "white", lineHeight: 1.1 }}>
            Distance Means <span style={{ color: "#c084fc" }}>Nothing.</span>
          </h2>
          <p className="text-white/45 mt-5 max-w-lg mx-auto text-lg leading-relaxed">
            Different countries. Different skies. One love story.
          </p>
        </motion.div>

        {/* Stat pills */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatPill Icon={Route}          accent="#a78bfa" label="Distance"        value={km ? `${km.toLocaleString()} km` : "—"}  sub={mi ? `${mi.toLocaleString()} miles` : ""} />
          <StatPill Icon={Plane}          accent="#60a5fa" label="Flight time"     value={hrs ? `~${hrs} hrs` : "—"}               sub="at 900 km/h cruise" />
          <StatPill Icon={Clock}          accent="#f472b6" label="Time difference" value={`${tzDiff}h`}                             sub="WAT vs BST (summer)" />
          <StatPill Icon={ArrowLeftRight} accent="#34d399" label="Midpoint"        value={mid ? "Atlantic Ocean" : "—"}            sub={
            <button onClick={() => setShowMid(v => !v)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#34d399",
                fontFamily: "Inter, sans-serif", fontSize: "0.7rem", padding: 0 }}>
              {showMid ? "Hide on map" : "Show on map"}
            </button>
          } />
        </div>

        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 items-start">

          {/* Info card */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
            style={{
              background: "linear-gradient(150deg, rgba(124,58,237,0.1), rgba(255,255,255,0.02))",
              border: "1px solid rgba(167,139,250,0.18)",
              borderRadius: "2.5rem", padding: "clamp(1.8rem, 3vw, 2.6rem)",
              backdropFilter: "blur(20px)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
            }}>

            <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: "1.8rem",
              color: "white", marginBottom: "1.8rem" }}>Until We're Side By Side</h3>

            <div className="space-y-5">
              {[
                { color: "#a78bfa", label: "Mimi", value: mimiLabel, note: locError ? "Using approximate location" : null },
                { color: "#f472b6", label: "TG", value: TG_LABEL, note: null },
              ].map(({ color, label, value, note }) => (
                <div key={label} className="flex items-start gap-3">
                  <div style={{ width: "40px", height: "40px", borderRadius: "12px", flexShrink: 0,
                    background: `linear-gradient(135deg, ${color}28, ${color}10)`,
                    border: `1px solid ${color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <MapPin size={16} strokeWidth={1.5} style={{ color }} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{label}</p>
                    <AnimatePresence mode="wait">
                      <motion.p key={value} initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }}
                        style={{ color: `${color}cc`, fontSize: "0.88rem", marginTop: "2px" }}>{value}</motion.p>
                    </AnimatePresence>
                    {note && <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.7rem", marginTop: "1px" }}>{note}</p>}
                  </div>
                </div>
              ))}

              <div style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

              <div className="flex items-start gap-3">
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", flexShrink: 0,
                  background: "linear-gradient(135deg, rgba(96,165,250,0.2), rgba(59,130,246,0.1))",
                  border: "1px solid rgba(96,165,250,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Plane size={16} strokeWidth={1.5} style={{ color: "#60a5fa" }} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{km ? `${km.toLocaleString()} km · ${mi?.toLocaleString()} miles` : "Calculating..."}</p>
                  <p style={{ color: "rgba(255,255,255,0.38)", fontSize: "0.8rem", marginTop: "2px" }}>~{hrs} hour flight · {tzDiff}h time difference</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", paddingTop: "4px" }}>
                <Navigation size={13} strokeWidth={1.5} style={{ color: mimiPos ? "#34d399" : "rgba(255,255,255,0.3)", flexShrink: 0 }} />
                <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.05rem",
                  color: "rgba(216,180,254,0.7)", lineHeight: 1.4 }}>
                  Every second that passes is one second closer to closing this distance.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22,1,0.36,1] }}
            style={{
              borderRadius: "2.5rem", overflow: "hidden",
              border: "1px solid rgba(167,139,250,0.15)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(124,58,237,0.1)",
              position: "relative",
            }}>
            <MapContainer center={[30, 8]} zoom={2} scrollWheelZoom={false} zoomControl={false}
              style={{ height: "520px", width: "100%", background: "#0d0a1a" }}>
              {MapContent}
            </MapContainer>
          </motion.div>
        </div>
      </div>

      {/* ── Fullscreen lightbox ── */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed", inset: 0, zIndex: 9999,
              background: "rgba(4,2,12,0.96)", backdropFilter: "blur(20px)",
              display: "flex", flexDirection: "column",
            }}>

            {/* Fullscreen header */}
            <div style={{
              flexShrink: 0, padding: "16px 20px",
              background: "rgba(8,4,18,0.95)",
              borderBottom: "1px solid rgba(167,139,250,0.1)",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div className="flex items-center gap-4">
                <p style={{ fontFamily: "Playfair Display, serif", color: "white", fontSize: "1.1rem" }}>
                  Our Distance
                </p>
                {km && (
                  <span style={{
                    background: "rgba(167,139,250,0.12)", border: "1px solid rgba(167,139,250,0.25)",
                    borderRadius: "20px", padding: "3px 12px",
                    color: "#a78bfa", fontSize: "0.78rem", fontFamily: "Inter, sans-serif",
                  }}>
                    {km.toLocaleString()} km · {mi?.toLocaleString()} miles
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setShowMid(v => !v)} style={{
                  padding: "6px 14px", borderRadius: "20px", cursor: "pointer",
                  background: showMid ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.06)",
                  border: `1px solid ${showMid ? "rgba(52,211,153,0.35)" : "rgba(255,255,255,0.1)"}`,
                  color: showMid ? "#34d399" : "rgba(255,255,255,0.5)",
                  fontFamily: "Inter, sans-serif", fontSize: "0.75rem",
                }}>
                  {showMid ? "Hide Midpoint" : "Show Midpoint"}
                </button>
                <button onClick={() => setFullscreen(false)} style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", color: "white",
                }}>
                  <X size={16} strokeWidth={1.8} />
                </button>
              </div>
            </div>

            {/* Fullscreen map */}
            <div style={{ flex: 1, position: "relative" }}>
              <MapContainer center={[30, 8]} zoom={2} scrollWheelZoom={true} zoomControl={false}
                style={{ height: "100%", width: "100%", background: "#0d0a1a" }}>
                {MapContent}
              </MapContainer>
            </div>

            {/* Fullscreen stat bar */}
            <div style={{
              flexShrink: 0, padding: "14px 24px",
              background: "rgba(8,4,18,0.95)",
              borderTop: "1px solid rgba(167,139,250,0.1)",
              display: "flex", justifyContent: "center", gap: "2.5rem",
              flexWrap: "wrap",
            }}>
              {[
                { label: "Kilometres",      val: km ? `${km.toLocaleString()} km`   : "—" },
                { label: "Miles",           val: mi ? `${mi.toLocaleString()} mi`   : "—" },
                { label: "Flight time",     val: hrs ? `~${hrs} hours`              : "—" },
                { label: "Time difference", val: `${tzDiff} hour${tzDiff !== 1 ? "s" : ""}` },
                { label: "Your location",   val: mimiLabel },
              ].map(({ label, val }) => (
                <div key={label} className="text-center">
                  <p style={{ color: "rgba(167,139,250,0.6)", fontSize: "0.65rem",
                    letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "Inter, sans-serif" }}>{label}</p>
                  <p style={{ color: "white", fontFamily: "Playfair Display, serif", fontSize: "1rem", marginTop: "2px" }}>{val}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}