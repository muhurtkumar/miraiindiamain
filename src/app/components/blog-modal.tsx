import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { BlogPost } from "./blog-section";

interface BlogModalProps {
  post: BlogPost;
  onClose: () => void;
}

export function BlogModal({ post, onClose }: BlogModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Gallery array for the blog modal
  const GALLERY = [
    post.image || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000",
    "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1000"
  ];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#080d1a",
        fontFamily: "'Courier Prime', monospace"
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        
        .brutalist-fullscreen {
          --bg: #080d1a;
          --fg: #e8e4dc;
          --accent: #1a3fff;
          --border: #1e2640;
          
          position: absolute;
          inset: 0;
          background: var(--bg);
          color: var(--fg);
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
          overflow-y: auto;
        }

        .brutalist-fullscreen::-webkit-scrollbar {
          width: 8px;
        }
        .brutalist-fullscreen::-webkit-scrollbar-track {
          background: var(--bg);
          border-left: 1px solid var(--border);
        }
        .brutalist-fullscreen::-webkit-scrollbar-thumb {
          background: var(--fg);
        }
      `}</style>

      <motion.div 
        layoutId={`blog-${post.title}`}
        className="brutalist-fullscreen"
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.7, ease: [0.2, 1, 0.2, 1] }}
        data-lenis-prevent="true"
      >
        {/* Top Header Row */}
        <div style={{ 
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "1.5rem 3rem", borderBottom: "1px solid var(--border)",
          position: "sticky", top: 0, backgroundColor: "rgba(8, 13, 26, 0.9)",
          backdropFilter: "blur(10px)", zIndex: 100
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "2rem", width: "100%" }}>
            <span style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.2em", color: "var(--fg)", fontWeight: "bold" }}>
              ARCHITECTURAL INSIGHTS // LATEST TRENDS
            </span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border)" }} />
          </div>
          <button 
            onClick={onClose}
            style={{ 
              background: "transparent", border: "none", color: "var(--fg)", 
              fontSize: "2rem", cursor: "pointer", marginLeft: "2rem", fontFamily: "inherit",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "transform 0.2s"
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = "rotate(90deg)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "rotate(0deg)"}
          >
            ✕
          </button>
        </div>

        {/* Main Split Layout */}
        <div style={{ display: "flex", flex: 1, flexWrap: "wrap", minHeight: "80vh" }}>
          
          {/* Left Column: Typography & Content */}
          <div style={{ 
            flex: "1 1 500px", padding: "4rem 3rem", display: "flex", flexDirection: "column",
            borderRight: "1px solid var(--border)", position: "relative", zIndex: 10
          }}>
            <div style={{ marginBottom: "2rem" }}>
              <span style={{ padding: "0.5rem 1rem", border: "1px solid var(--accent)", color: "var(--accent)", fontSize: "0.85rem", fontWeight: "bold", letterSpacing: "0.1em" }}>
                {post.date}
              </span>
            </div>

            <h1 style={{ 
              fontFamily: "'Bebas Neue', sans-serif", 
              fontSize: "clamp(4rem, 8vw, 8rem)", 
              lineHeight: "0.9", 
              letterSpacing: "-0.02em",
              margin: "0 0 3rem 0",
              fontWeight: "normal",
              color: "var(--fg)"
            }}>
              {post.title}
            </h1>

            <p style={{ 
              fontSize: "1.2rem", lineHeight: 1.8, color: "rgba(232, 228, 220, 0.7)", 
              maxWidth: "600px", marginBottom: "3rem" 
            }}>
              {post.excerpt}
            </p>

            <div style={{ display: "flex", flexDirection: "column", marginBottom: "auto", gap: "1rem" }}>
              <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--fg)" }}>
                The integration of advanced fenestration systems is rapidly evolving. High-end modern architectures increasingly demand seamless transitions between indoor and outdoor spaces without compromising on thermal or acoustic performance. 
              </p>
              <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--fg)" }}>
                This shift has driven significant innovations in material sciences, particularly in the structural reinforcement of UPVC profiles and the implementation of sophisticated multi-chamber designs.
              </p>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "1.5rem", marginTop: "4rem" }}>
              <button style={{
                flex: 1, backgroundColor: "var(--fg)", color: "var(--bg)",
                border: "none", padding: "1.5rem", fontSize: "1rem",
                fontWeight: "bold", cursor: "pointer", fontFamily: "inherit",
                textTransform: "uppercase", letterSpacing: "0.1em",
                transition: "transform 0.2s", maxWidth: "300px"
              }}
              onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Share Article
              </button>
              <button style={{
                flex: 1, backgroundColor: "transparent", color: "var(--fg)",
                border: "1px solid var(--border)", padding: "1.5rem", fontSize: "1rem",
                cursor: "pointer", fontFamily: "inherit", textTransform: "uppercase",
                letterSpacing: "0.1em", transition: "all 0.2s", maxWidth: "300px"
              }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "var(--fg)"; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.borderColor = "var(--border)"; }}
              >
                Download PDF
              </button>
            </div>
          </div>

          {/* Right Column: Image Carousel */}
          <div style={{ 
            flex: "1 1 500px", position: "relative", overflow: "hidden", 
            backgroundColor: "rgba(30, 38, 64, 0.1)", display: "flex", 
            alignItems: "center", justifyContent: "center", minHeight: "60vh"
          }}>
            <AnimatePresence mode="wait">
              <motion.img
                key={`blog-img-${activeIndex}`}
                src={GALLERY[activeIndex]}
                alt="Blog visual"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0, zIndex: 5 }}
              />
            </AnimatePresence>

            {/* Carousel Navigation (Arrows) */}
            <div style={{ position: "absolute", top: "3rem", right: "3rem", display: "flex", gap: "1rem", zIndex: 20 }}>
              <button 
                onClick={() => setActiveIndex(prev => prev === 0 ? GALLERY.length - 1 : prev - 1)}
                style={{ 
                  width: "60px", height: "60px", borderRadius: "50%", 
                  backgroundColor: "rgba(8, 13, 26, 0.8)", border: "1px solid var(--border)", 
                  color: "var(--fg)", fontSize: "1.5rem", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  backdropFilter: "blur(5px)", transition: "all 0.2s"
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "var(--fg)"; e.currentTarget.style.color = "var(--bg)"; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "rgba(8, 13, 26, 0.8)"; e.currentTarget.style.color = "var(--fg)"; }}
              >
                ←
              </button>
              <button 
                onClick={() => setActiveIndex(prev => prev === GALLERY.length - 1 ? 0 : prev + 1)}
                style={{ 
                  width: "60px", height: "60px", borderRadius: "50%", 
                  backgroundColor: "rgba(8, 13, 26, 0.8)", border: "1px solid var(--border)", 
                  color: "var(--fg)", fontSize: "1.5rem", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  backdropFilter: "blur(5px)", transition: "all 0.2s"
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "var(--fg)"; e.currentTarget.style.color = "var(--bg)"; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "rgba(8, 13, 26, 0.8)"; e.currentTarget.style.color = "var(--fg)"; }}
              >
                →
              </button>
            </div>

            {/* Carousel Dots */}
            <div style={{ position: "absolute", bottom: "4.5rem", left: "3rem", display: "flex", gap: "0.75rem", zIndex: 20 }}>
              {GALLERY.map((_, i) => (
                <div 
                  key={i} 
                  style={{ 
                    width: "8px", height: "8px", borderRadius: "50%", 
                    backgroundColor: i === activeIndex ? "var(--accent)" : "rgba(232, 228, 220, 0.3)",
                    transition: "all 0.3s"
                  }} 
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
