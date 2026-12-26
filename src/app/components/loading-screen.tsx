import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

// Pure cream palette
const CREAM     = "#f5f5f0"; // page bg / veil colour
const FRAME_BAR = "#ede8dc"; // frame surround bars
const DOOR_FACE = "#f0ebe0"; // door front surface
const PANEL     = "#e8e0d0"; // recessed panel
const EDGE_D    = "#b0a48e"; // dark edge slab
const EDGE_L    = "#ccc0a8"; // light edge slab
const HINGE     = "#c0b49a"; // hardware

const FRAME = 22; // frame bar thickness px
const D     = 26; // door physical depth px

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 900);   // swing open
    const t2 = setTimeout(() => setPhase(2), 3400);  // walk in
    const t3 = setTimeout(() => { setPhase(3); onComplete(); }, 5800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  if (phase === 3) return null;

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 99999,
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", background: "transparent",
        perspective: "1000px", perspectiveOrigin: "50% 50%",
      }}
    >
      {/* Veil — covers hero before door opens, fades as door swings */}
      <motion.div
        animate={{ opacity: phase >= 1 ? 0 : 1 }}
        transition={{ duration: 1.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
        style={{ position: "absolute", inset: 0, backgroundColor: CREAM, zIndex: 0, pointerEvents: "none" }}
      />

      {/* ─── GATE — scales up for walk-in effect ─── */}
      <motion.div
        animate={{ scale: phase === 2 ? 42 : 1 }}
        transition={phase === 2
          ? { duration: 2.4, ease: [0.3, 0, 0.8, 0.6] }
          : { duration: 0 }}
        style={{
          position: "relative", zIndex: 1, flexShrink: 0,
          transformStyle: "preserve-3d",
          // NO background here — must be transparent so hero shows through opening
        }}
      >
        {/*
          APERTURE — the transparent hole where the door sits.
          box-shadow floods the entire rest of the viewport in cream,
          so the hero is ONLY visible through this rectangle.
          Once the door swings away, hero shows here directly.
        */}
        <div
          style={{
            position: "relative",
            width: "clamp(220px, 22vw, 350px)",
            height: "clamp(460px, 70vh, 880px)",
            background: "transparent",
            // Covers everything OUTSIDE this rect with cream so hero shows only through this hole
            boxShadow: `0 0 0 9999px ${CREAM}`,
            // Perspective here so rotateY on the door child looks correct
            perspective: "1200px",
            perspectiveOrigin: "50% 50%",
            // CRITICAL: clip the rotating door to the aperture bounds so the
            // edge slab doesn't protrude — door "enters the wall" cleanly
            overflow: "hidden",
          }}
        >
          {/* ── SINGLE DOOR ── */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={{ rotateY: phase >= 1 ? -100 : 0 }}
            transition={{ duration: 2.8, ease: [0.08, 1.0, 0.22, 1.0] }}
            style={{
              position: "absolute", inset: 0,
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Door front face */}
            <div style={{
              position: "absolute", inset: 0,
              backgroundColor: DOOR_FACE,
              backgroundImage: "linear-gradient(125deg,#faf6ee 0%,#f0ebe0 45%,#e4dccb 100%)",
              backfaceVisibility: "hidden",
              boxShadow: "inset 10px 0 28px rgba(255,255,255,0.7), inset -10px 0 28px rgba(0,0,0,0.07)",
            }}>
              {/* Outer moulding border */}
              <div style={{
                position: "absolute", top: 14, left: 14, right: 14, bottom: 14,
                border: "1.5px solid rgba(160,148,128,0.18)", borderRadius: 2, pointerEvents: "none",
              }} />

              {/* Arch upper panel */}
              <div style={{
                position: "absolute", top: "6%", left: "11%", right: "11%", height: "38%",
                backgroundColor: PANEL,
                backgroundImage: "linear-gradient(160deg,#ede6d8 0%,#e8e0d0 60%,#ddd4c0 100%)",
                borderRadius: "45% 45% 4px 4px / 15% 15% 4px 4px",
                boxShadow: "inset 0 3px 0 rgba(255,255,255,0.8),inset 0 -3px 0 rgba(0,0,0,0.06),inset 2px 0 6px rgba(255,255,255,0.5),inset -2px 0 6px rgba(0,0,0,0.04),0 2px 10px rgba(0,0,0,0.1)",
              }}>
                <div style={{
                  position: "absolute", top: "8%", left: "8%", right: "8%", bottom: "6%",
                  border: "1px solid rgba(160,148,128,0.2)",
                  borderRadius: "42% 42% 2px 2px / 14% 14% 2px 2px",
                }} />
              </div>

              {/* Lower rectangular panel */}
              <div style={{
                position: "absolute", top: "48%", left: "11%", right: "11%", height: "38%",
                backgroundColor: PANEL,
                backgroundImage: "linear-gradient(160deg,#ede6d8 0%,#e8e0d0 55%,#ddd4c0 100%)",
                borderRadius: 3,
                boxShadow: "inset 0 3px 0 rgba(255,255,255,0.8),inset 0 -3px 0 rgba(0,0,0,0.06),inset 2px 0 6px rgba(255,255,255,0.5),inset -2px 0 6px rgba(0,0,0,0.04),0 2px 10px rgba(0,0,0,0.1)",
              }}>
                <div style={{
                  position: "absolute", inset: "7%",
                  border: "1px solid rgba(160,148,128,0.18)", borderRadius: 2,
                }} />
              </div>

              {/* Lever handle */}
              <div style={{ position: "absolute", right: "13%", top: "59%", transform: "translateY(-50%)" }}>
                <div style={{
                  width: 7, height: 44, backgroundColor: HINGE,
                  backgroundImage: "linear-gradient(to right,#aea090 0%,#ccc0a8 50%,#aea090 100%)",
                  borderRadius: "4px 4px 3px 3px",
                  boxShadow: "1px 2px 6px rgba(0,0,0,0.18),inset 0 1px 2px rgba(255,255,255,0.4)",
                }} />
                <div style={{
                  width: 11, height: 11, borderRadius: "50%",
                  backgroundColor: HINGE,
                  backgroundImage: "linear-gradient(135deg,#ccc0a8 0%,#aea090 100%)",
                  marginTop: 4, marginLeft: -2,
                  boxShadow: "1px 2px 4px rgba(0,0,0,0.2)",
                }} />
              </div>

              {/* Hinge plates × 3 */}
              {[18, 50, 82].map(pct => (
                <div key={pct} style={{
                  position: "absolute", left: 0, top: `${pct}%`, transform: "translateY(-50%)",
                  width: 14, height: 34, backgroundColor: HINGE,
                  backgroundImage: "linear-gradient(to right,#aea090 0%,#ccc0a8 60%,#aea090 100%)",
                  borderRadius: "0 2px 2px 0",
                  boxShadow: "2px 1px 5px rgba(0,0,0,0.14),inset -1px 0 3px rgba(255,255,255,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <div style={{ width: 3, height: 3, borderRadius: "50%", backgroundColor: "rgba(0,0,0,0.18)" }} />
                </div>
              ))}

              {/* Brand nameplate */}
              <div style={{
                position: "absolute", bottom: "3.5%", left: "50%", transform: "translateX(-50%)",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(0.5rem,1vw,0.75rem)", fontWeight: 500, letterSpacing: "0.6em",
                color: "rgba(160,148,128,0.55)", textTransform: "uppercase", whiteSpace: "nowrap",
              }}>
                MIRAII INDIA
              </div>
            </div>

            {/* Door right edge — physical thickness */}
            <div style={{
              position: "absolute", top: 0, left: "100%", width: D, height: "100%",
              backgroundColor: EDGE_D,
              backgroundImage: "linear-gradient(to right,#a09080 0%,#b0a48e 100%)",
              transform: "rotateY(90deg)", transformOrigin: "left center",
              backfaceVisibility: "hidden",
              boxShadow: "inset -6px 0 16px rgba(0,0,0,0.18),inset 4px 0 8px rgba(255,255,255,0.08)",
            }} />

            {/* Door left edge */}
            <div style={{
              position: "absolute", top: 0, right: "100%", width: D, height: "100%",
              backgroundColor: "#988c78",
              backgroundImage: "linear-gradient(to left,#a09080 0%,#988c78 100%)",
              transform: "rotateY(-90deg)", transformOrigin: "right center",
              backfaceVisibility: "hidden",
            }} />

            {/* Door top edge */}
            <div style={{
              position: "absolute", left: 0, right: 0, bottom: "100%", height: D,
              backgroundColor: EDGE_L,
              backgroundImage: "linear-gradient(to top,#b0a48e 0%,#ccc0a8 100%)",
              transform: "rotateX(90deg)", transformOrigin: "bottom center",
              backfaceVisibility: "hidden",
            }} />

            {/* Door bottom edge */}
            <div style={{
              position: "absolute", left: 0, right: 0, top: "100%", height: D,
              backgroundColor: EDGE_D,
              backgroundImage: "linear-gradient(to bottom,#b0a48e 0%,#a09080 100%)",
              transform: "rotateX(-90deg)", transformOrigin: "top center",
              backfaceVisibility: "hidden",
            }} />
          </motion.div>
        </div>

        {/*
          FRAME BARS — cream bars positioned absolutely around the aperture.
          They sit on top of the box-shadow flood, giving a clean frame border.
          When the scale zooms in, these fly off-screen as the opening fills the viewport.
        */}
        {/* Top bar */}
        <div style={{
          position: "absolute",
          left: -FRAME, right: -FRAME, top: -FRAME, height: FRAME,
          backgroundColor: FRAME_BAR,
          backgroundImage: "linear-gradient(to bottom,#f0ebe0 0%,#e8e0d0 100%)",
          boxShadow: "0 -2px 0 rgba(255,255,255,0.5), inset 0 -2px 8px rgba(0,0,0,0.06)",
          borderRadius: "5px 5px 0 0",
        }} />
        {/* Bottom bar */}
        <div style={{
          position: "absolute",
          left: -FRAME, right: -FRAME, bottom: -FRAME, height: FRAME,
          backgroundColor: FRAME_BAR,
          backgroundImage: "linear-gradient(to top,#ddd6c8 0%,#e8e0d0 100%)",
          boxShadow: "0 4px 16px rgba(140,120,90,0.18), inset 0 2px 8px rgba(0,0,0,0.06)",
          borderRadius: "0 0 5px 5px",
        }} />
        {/* Left bar */}
        <div style={{
          position: "absolute",
          top: -FRAME, bottom: -FRAME, left: -FRAME, width: FRAME,
          backgroundColor: FRAME_BAR,
          backgroundImage: "linear-gradient(to right,#ddd6c8 0%,#e8e0d0 100%)",
          boxShadow: "inset 4px 0 10px rgba(0,0,0,0.06)",
        }} />
        {/* Right bar */}
        <div style={{
          position: "absolute",
          top: -FRAME, bottom: -FRAME, right: -FRAME, width: FRAME,
          backgroundColor: FRAME_BAR,
          backgroundImage: "linear-gradient(to left,#ddd6c8 0%,#e8e0d0 100%)",
          boxShadow: "inset -4px 0 10px rgba(0,0,0,0.06)",
        }} />
        {/* Frame inner moulding inset line */}
        <div style={{
          position: "absolute",
          top: -FRAME + 7, left: -FRAME + 7, right: -FRAME + 7, bottom: -FRAME + 7,
          border: "1px solid rgba(160,148,120,0.2)", borderRadius: 3, pointerEvents: "none",
        }} />
      </motion.div>
    </div>
  );
}