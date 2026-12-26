import { motion } from "motion/react";
import { type CSSProperties } from "react";

const ECO_FACTS = [
  {
    num: "01",
    label: "THERMAL INTEGRITY",
    stat: "-35% A/C LOAD",
    title: "Reduced Carbon Footprint",
    desc: "Multi-chamber uPVC window systems form a non-conductive thermal barrier. By keeping ambient heat out, air-conditioning demand is cut by over a third, directly curbing long-term operational carbon emissions.",
    badge: "ENERGY CONSERVATION"
  },
  {
    num: "02",
    label: "CIRCULAR ECONOMY",
    stat: "100% RECYCLABLE",
    title: "Zero Waste Product Lifecycle",
    desc: "Unlike timber or aluminum composites that end up in landfills or consume massive energy during reprocessing, Miraii uPVC profiles are 100% recyclable and repurposed into next-generation architectural components.",
    badge: "SUSTAINABLE MATERIAL"
  },
  {
    num: "03",
    label: "STRUCTURAL LIFESPAN",
    stat: "50+ YEARS",
    title: "Lifetime Weather Immunity",
    desc: "German-formulated UV stabilization resists severe tropical weather, coastal humidity, and atmospheric oxidation. Zero rotting, warping, or termite infestation removes the waste of premature replacements.",
    badge: "ZERO LOGGING IMPACT"
  },
  {
    num: "04",
    label: "PRODUCTION ECO-SPEC",
    stat: "LEAD FREE",
    title: "Closed-Loop Manufacturing",
    desc: "Extruded using non-toxic lead-free stabilizers in a zero-discharge closed-loop manufacturing facility. Conserving water and eliminating hazardous industrial runoff into natural ecosystems.",
    badge: "ECO CERTIFIED"
  }
];

export function GreenWorldSection() {
  return (
    <section
      id="green-world"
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
        
        {/* Architectural Header */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "4rem",
          alignItems: "flex-end",
          marginBottom: "6rem"
        }}>
          <div>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.8rem",
              padding: "0.4rem 0.9rem",
              border: "1px solid var(--offblack, #111111)",
              backgroundColor: "rgba(59, 105, 152, 0.08)",
              marginBottom: "1.5rem"
            }}>
              <span style={{ width: "8px", height: "8px", backgroundColor: "var(--accent-color, #3b6998)" }} />
              <span style={{
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                fontWeight: 700,
                color: "var(--offblack, #111111)"
              }}>
                SUSTAINABILITY // GREEN WORLD POSITIONING
              </span>
            </div>

            <h2 style={{
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              textTransform: "uppercase",
              margin: 0
            }}>
              ECO-FRIENDLY <br />
              <span style={{ color: "var(--accent-color, #3b6998)" }}>RESPONSIBILITY.</span>
            </h2>
          </div>

          <div>
            <p style={{
              fontSize: "1.15rem",
              lineHeight: 1.6,
              opacity: 0.8,
              margin: 0,
              fontWeight: 400,
              maxWidth: "540px"
            }}>
              uPVC is marketed as the leading sustainable-living solution for modern architecture. Engineered to dramatically cut building carbon footprints, prevent deforestation, and deliver a 100% recyclable lifecycle.
            </p>
          </div>
        </div>

        {/* Minimalist Brutalist Grid Cards - 2 Column Pair Layout on Mobile */}
        <div
          className="grid-cols-2-mobile"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem"
          }}
        >
          {ECO_FACTS.map((fact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                border: "2px solid var(--offblack, #111111)",
                backgroundColor: "var(--offwhite, #f7f5f0)",
                padding: "2.5rem",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "6px 6px 0px var(--offblack, #111111)",
                transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease",
                cursor: "pointer"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "10px 10px 0px var(--offblack, #111111)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0px)";
                e.currentTarget.style.boxShadow = "6px 6px 0px var(--offblack, #111111)";
              }}
            >
              <div>
                {/* Header row: Index & Stat */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid var(--offblack, #111111)",
                  paddingBottom: "1rem",
                  marginBottom: "1.5rem"
                }}>
                  <span style={{ fontSize: "1rem", fontWeight: 800, fontFamily: "monospace", opacity: 0.6 }}>
                    SYS // {fact.num}
                  </span>
                  <span style={{
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    letterSpacing: "0.15em",
                    color: "var(--accent-color, #3b6998)",
                    backgroundColor: "rgba(59, 105, 152, 0.1)",
                    padding: "0.3rem 0.6rem",
                    border: "1px solid rgba(59, 105, 152, 0.3)"
                  }}>
                    {fact.stat}
                  </span>
                </div>

                <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.2em", opacity: 0.5, marginBottom: "0.5rem" }}>
                  {fact.label}
                </div>

                <h3 style={{
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  marginBottom: "1rem",
                  textTransform: "uppercase",
                  lineHeight: 1.1
                }}>
                  {fact.title}
                </h3>

                <p style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  opacity: 0.85,
                  margin: 0,
                  fontWeight: 400
                }}>
                  {fact.desc}
                </p>
              </div>

              {/* Bottom Tag */}
              <div style={{
                marginTop: "2.5rem",
                paddingTop: "1rem",
                borderTop: "1px dashed rgba(0,0,0,0.2)",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}>
                <span style={{ width: "6px", height: "6px", backgroundColor: "var(--accent-color, #3b6998)" }} />
                <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", opacity: 0.7 }}>
                  {fact.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Workstation Specification Statement Banner */}
        <div
          className="green-banner-mobile"
          style={{
            marginTop: "6rem",
            border: "2px solid var(--offblack, #111111)",
            backgroundColor: "var(--offblack, #111111)",
            color: "var(--offwhite, #f7f5f0)",
            padding: "3rem",
            boxShadow: "10px 10px 0px var(--accent-color, #3b6998)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "2rem"
          }}
        >
          <div>
            <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", color: "#64b5f6", display: "block", marginBottom: "0.5rem" }}>
              ENVIRONMENTAL IMPACT SPECIFICATION
            </span>
            <div style={{ fontSize: "clamp(1.4rem, 2.5vw, 2.2rem)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              100% Recyclable uPVC &amp; Zero Landfill Waste. <br />
              <span style={{ opacity: 0.85 }}>Preserving Forests for Generations to Come.</span>
            </div>
          </div>

          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              padding: "1.1rem 2.2rem",
              backgroundColor: "var(--accent-color, #3b6998)",
              color: "#ffffff",
              border: "2px solid #ffffff",
              fontWeight: 800,
              fontSize: "0.85rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "pointer",
              boxShadow: "4px 4px 0px #ffffff",
              transition: "all 0.2s ease"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translate(-2px, -2px)";
              e.currentTarget.style.boxShadow = "6px 6px 0px #ffffff";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translate(0px, 0px)";
              e.currentTarget.style.boxShadow = "4px 4px 0px #ffffff";
            }}
          >
            [ EXPLORE ECO SPECIFICATIONS ]
          </button>
        </div>

      </div>
    </section>
  );
}
