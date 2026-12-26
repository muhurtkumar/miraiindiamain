import { motion } from "motion/react";
import { useState, type CSSProperties } from "react";

interface MinimalFeature {
  num: string;
  metric: string;
  title: string;
  desc: string;
  specCode: string;
}

const MINIMAL_FEATURES: MinimalFeature[] = [
  {
    num: "01",
    metric: "WIND RATED // 2500 PA",
    title: "World-Class Products",
    desc: "Formulated with UV-stabilized uPVC and architectural aluminium profiles engineered to endure extreme coastal wind loads and decades of Indian solar exposure.",
    specCode: "MI-SYS-01"
  },
  {
    num: "02",
    metric: "PORTFOLIO // 18+ SUITES",
    title: "Wide Collection",
    desc: "From European dual-action tilt-turn casements to expansive 88mm multi-track lift-and-slide walls — a complete architectural range for bespoke residences.",
    specCode: "MI-SYS-02"
  },
  {
    num: "03",
    metric: "ECONOMICS // DIRECT MFG",
    title: "Budget-Friendly Precision",
    desc: "By executing extrusion, CAD-precision fabrication, and testing in-house, we deliver German-standard structural integrity without intermediary markups.",
    specCode: "MI-SYS-03"
  },
  {
    num: "04",
    metric: "LOGISTICS // 18 STATES",
    title: "On-Time Delivery",
    desc: "Synchronized fabrication schedules and dedicated logistics networks across 18 states ensure your architectural fenestration arrives precisely on timeline.",
    specCode: "MI-SYS-04"
  }
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      style={{
        backgroundColor: "var(--offwhite, #f7f5f0)",
        color: "var(--offblack, #111111)",
        padding: "10rem 2rem",
        position: "relative",
        borderTop: "2px solid var(--offblack, #111111)",
        borderBottom: "2px solid var(--offblack, #111111)",
        fontFamily: "'PP Neue Montreal', Inter, system-ui, sans-serif"
      } as CSSProperties}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Minimal Swiss Architectural Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "4rem",
            alignItems: "flex-end",
            marginBottom: "6rem"
          }}
        >
          <div>
            <span
              style={{
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.25em",
                fontWeight: 700,
                color: "var(--offblack, #111111)",
                opacity: 0.6,
                display: "block",
                marginBottom: "1rem"
              }}
            >
              03 // WHY MIRAII INDIA
            </span>
            <h2
              style={{
                fontSize: "clamp(2.8rem, 5.5vw, 4.5rem)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 1.02,
                margin: 0,
                color: "var(--offblack, #111111)"
              }}
            >
              Built different.
              <br />
              Built to last.
            </h2>
          </div>

          <div style={{ maxWidth: "520px" }}>
            <p
              style={{
                margin: 0,
                fontSize: "1.05rem",
                lineHeight: 1.7,
                fontWeight: 400,
                color: "var(--offblack, #111111)",
                opacity: 0.75
              }}
            >
              Four architectural pillars define the Miraii India promise -- each a non-negotiable structural standard that separates our fenestration systems from conventional manufacturing across Bharat.
            </p>
          </div>
        </div>

        {/* Minimal Swiss Architectural Rule Table Grid - 2 Column Pair Layout on Mobile */}
        <div
          className="grid-cols-2-mobile"
          style={{
            borderTop: "2px solid var(--offblack, #111111)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "0"
          }}
        >
          {MINIMAL_FEATURES.map((item, index) => (
            <MinimalColumnCard key={item.num} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MinimalColumnCard({
  item,
  index
}: {
  item: MinimalFeature;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "3rem 2rem 3rem 0",
        marginRight: "2rem",
        borderRight: index < 3 ? "1px solid rgba(17, 17, 17, 0.15)" : "none",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        transition: "all 0.25s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <span
          style={{
            fontSize: "0.8rem",
            fontFamily: "monospace",
            fontWeight: 700,
            color: "var(--offblack, #111111)",
            opacity: 0.4
          }}
        >
          {item.num}
        </span>
        <span
          style={{
            fontSize: "0.7rem",
            fontFamily: "monospace",
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "var(--offblack, #111111)",
            opacity: hovered ? 1 : 0.6,
            transition: "opacity 0.25s ease"
          }}
        >
          {item.metric}
        </span>
      </div>

      <h3
        style={{
          margin: 0,
          fontSize: "1.5rem",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: "var(--offblack, #111111)",
          lineHeight: 1.2
        }}
      >
        {item.title}
      </h3>

      <p
        style={{
          margin: 0,
          fontSize: "0.92rem",
          lineHeight: 1.7,
          fontWeight: 400,
          color: "var(--offblack, #111111)",
          opacity: 0.7
        }}
      >
        {item.desc}
      </p>

      <div
        style={{
          marginTop: "auto",
          paddingTop: "1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(17, 17, 17, 0.1)"
        }}
      >
        <span
          style={{
            fontSize: "0.72rem",
            fontFamily: "monospace",
            fontWeight: 700,
            color: "var(--offblack, #111111)",
            opacity: 0.5
          }}
        >
          REF // {item.specCode}
        </span>
        <span
          style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "var(--offblack, #111111)",
            opacity: hovered ? 1 : 0.3,
            transition: "opacity 0.25s ease"
          }}
        >
          [ + ]
        </span>
      </div>
    </motion.div>
  );
}
