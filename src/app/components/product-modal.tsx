import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Product, slugify } from "./products-page";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onNavigate?: (direction: "prev" | "next") => void;
}

export function ProductModal({ product, onClose, onNavigate }: ProductModalProps) {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "finishes">("overview");
  const [copied, setCopied] = useState<boolean>(false);

  // Dynamic gallery image set
  const GALLERY = [
    product.img,
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
  ];

  useEffect(() => {
    (window as any).__lenis?.stop();
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNextImage();
      if (e.key === "ArrowLeft") handlePrevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      (window as any).__lenis?.start();
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, activeGalleryIndex]);

  const handleNextImage = () => {
    setActiveGalleryIndex((prev) => (prev + 1) % GALLERY.length);
  };

  const handlePrevImage = () => {
    setActiveGalleryIndex((prev) => (prev - 1 + GALLERY.length) % GALLERY.length);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/products/${slugify(product.title)}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const specsList = product.specs || [
    { v: "60mm", l: "SYSTEM DEPTH" },
    { v: "2.3mm", l: "OUTER WALL" },
    { v: "1.5mm", l: "STEEL REINF" },
    { v: "20 Years", l: "WARRANTY" }
  ];

  const featuresList = product.features || [
    "Reinforced uPVC / Aluminium Core Profile",
    "Advanced Multi-Chamber Thermal Break",
    "European Friction Hinge Compatibility",
    "High UV Anti-Weathering Formulation"
  ];

  const finishes = [
    { name: "White", color: "#f8f9fa", type: "Solid" },
    { name: "Anthracite Grey", color: "#343a40", type: "Solid" },
    { name: "Dark Oak", color: "#2b1e16", type: "Woodgrain Foil" },
    { name: "Walnut", color: "#4a3525", type: "Woodgrain Foil" },
    { name: "Golden Oak", color: "#996515", type: "Woodgrain Foil" },
    { name: "Mahogany", color: "#421c19", type: "Woodgrain Foil" }
  ];

  return (
    <motion.div
      data-lenis-prevent="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(5, 9, 18, 0.92)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        fontFamily: "'PP Neue Montreal', Inter, system-ui, sans-serif"
      }}
    >
      <motion.div
        data-lenis-prevent="true"
        layoutId={`card-${product.num}`}
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.96, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: "100%",
          maxWidth: "1480px",
          height: "90vh",
          maxHeight: "90vh",
          backgroundColor: "#070c16",
          backgroundImage: "radial-gradient(circle at 90% 10%, rgba(104, 155, 209, 0.08) 0%, transparent 60%)",
          border: "2px solid rgba(255, 255, 255, 0.18)",
          borderRadius: "24px",
          boxShadow: "0 40px 100px rgba(0, 0, 0, 0.9), 8px 8px 0 rgba(104, 155, 209, 0.35)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
          color: "#f5f5f0"
        }}
      >
        {/* Architectural Control Header */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 2rem",
          borderBottom: "1.5px solid rgba(255, 255, 255, 0.12)",
          backgroundColor: "rgba(7, 12, 22, 0.95)",
          zIndex: 20
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
            <span style={{
              fontSize: "0.75rem",
              fontFamily: "monospace",
              fontWeight: 800,
              color: "#689bd1",
              backgroundColor: "rgba(104, 155, 209, 0.12)",
              padding: "0.3rem 0.75rem",
              borderRadius: "4px",
              border: "1px solid rgba(104, 155, 209, 0.3)",
              letterSpacing: "0.08em"
            }}>
              SYS #{product.num}
            </span>
            <span style={{
              fontSize: "0.85rem",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "0.05em",
              textTransform: "uppercase"
            }}>
              {product.category} ARCHITECTURAL SUITE
            </span>
            {product.profileCode && (
              <span style={{
                fontSize: "0.75rem",
                fontFamily: "monospace",
                color: "rgba(255, 255, 255, 0.6)"
              }}>
                // PROFILE: {product.profileCode}
              </span>
            )}
          </div>

          {/* Header Action Tools */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            {onNavigate && (
              <div style={{ display: "flex", gap: "0.4rem", marginRight: "0.5rem" }}>
                <button
                  onClick={() => onNavigate("prev")}
                  title="Previous Product"
                  style={{
                    padding: "0.45rem 0.85rem",
                    borderRadius: "4px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#fff",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    fontFamily: "monospace",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.15)"; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)"; }}
                >
                  ← PREV
                </button>
                <button
                  onClick={() => onNavigate("next")}
                  title="Next Product"
                  style={{
                    padding: "0.45rem 0.85rem",
                    borderRadius: "4px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#fff",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    fontFamily: "monospace",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.15)"; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)"; }}
                >
                  NEXT →
                </button>
              </div>
            )}

            <button
              onClick={handleCopyLink}
              style={{
                padding: "0.45rem 0.9rem",
                borderRadius: "4px",
                background: copied ? "rgba(46, 213, 115, 0.2)" : "rgba(255,255,255,0.06)",
                border: copied ? "1px solid rgba(46, 213, 115, 0.5)" : "1px solid rgba(255,255,255,0.15)",
                color: copied ? "#2ed573" : "#fff",
                fontSize: "0.75rem",
                fontWeight: 700,
                fontFamily: "monospace",
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
            >
              {copied ? "[ LINK COPIED ]" : "[ COPY LINK ]"}
            </button>

            <button
              onClick={onClose}
              style={{
                padding: "0.45rem 0.9rem",
                borderRadius: "4px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "#fff",
                fontSize: "0.75rem",
                fontWeight: 800,
                fontFamily: "monospace",
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "#fff"; e.currentTarget.style.color = "#070c16"; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#fff"; }}
            >
              CLOSE X
            </button>
          </div>
        </div>

        {/* Modal Workstation Main Grid: 2-Column Split Desktop Layout */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 1fr)",
          gap: "0",
          flex: 1,
          overflow: "hidden",
          height: "100%"
        }}>
          {/* Left Column: Premium High-Definition Image Studio with On-Image Nav Controls */}
          <div style={{
            padding: "2rem",
            backgroundColor: "rgba(0, 0, 0, 0.3)",
            borderRight: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            justifyContent: "center",
            position: "relative"
          }}>
            {/* Interactive Image Frame */}
            <div style={{
              position: "relative",
              width: "100%",
              height: "100%",
              maxHeight: "620px",
              borderRadius: "16px",
              overflow: "hidden",
              border: "1.5px solid rgba(255, 255, 255, 0.15)",
              backgroundColor: "#000",
              boxShadow: "0 25px 60px rgba(0,0,0,0.6)"
            }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeGalleryIndex}
                  src={GALLERY[activeGalleryIndex]}
                  alt={product.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block"
                  }}
                />
              </AnimatePresence>

              {/* On-Image Left Arrow Button */}
              <button
                onClick={handlePrevImage}
                title="Previous Image (Left Arrow Key)"
                style={{
                  position: "absolute",
                  left: "1rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(7, 12, 22, 0.75)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  color: "#ffffff",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 20,
                  transition: "all 0.2s ease"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(104, 155, 209, 0.9)";
                  e.currentTarget.style.transform = "translateY(-50%) scale(1.08)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(7, 12, 22, 0.75)";
                  e.currentTarget.style.transform = "translateY(-50%) scale(1)";
                }}
              >
                ←
              </button>

              {/* On-Image Right Arrow Button */}
              <button
                onClick={handleNextImage}
                title="Next Image (Right Arrow Key)"
                style={{
                  position: "absolute",
                  right: "1rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(7, 12, 22, 0.75)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  color: "#ffffff",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 20,
                  transition: "all 0.2s ease"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(104, 155, 209, 0.9)";
                  e.currentTarget.style.transform = "translateY(-50%) scale(1.08)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(7, 12, 22, 0.75)";
                  e.currentTarget.style.transform = "translateY(-50%) scale(1)";
                }}
              >
                →
              </button>

              {/* Angle Selector Thumbnails Overlay */}
              <div style={{
                position: "absolute",
                bottom: "1rem",
                left: "1rem",
                display: "flex",
                gap: "8px",
                zIndex: 10
              }}>
                {GALLERY.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveGalleryIndex(idx)}
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "8px",
                      overflow: "hidden",
                      border: activeGalleryIndex === idx ? "2px solid #689bd1" : "1px solid rgba(255,255,255,0.3)",
                      padding: 0,
                      cursor: "pointer",
                      opacity: activeGalleryIndex === idx ? 1 : 0.6,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <img src={imgUrl} alt="Thumbnail" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </button>
                ))}
              </div>

              {/* Perspective Indicator Overlay Badge */}
              <div style={{
                position: "absolute",
                top: "1rem",
                left: "1rem",
                backgroundColor: "rgba(7, 12, 22, 0.85)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
                padding: "0.3rem 0.7rem",
                borderRadius: "4px",
                fontSize: "0.65rem",
                fontFamily: "monospace",
                color: "#689bd1",
                fontWeight: 700,
                letterSpacing: "0.08em"
              }}>
                PERSPECTIVE 0{activeGalleryIndex + 1} / 0{GALLERY.length}
              </div>
            </div>
          </div>

          {/* Right Column: Premium Engineering & Technical Specifications Panel */}
          <div
            data-lenis-prevent="true"
            style={{
              padding: "2.5rem 2.5rem 3rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.75rem",
              overflowY: "auto",
              maxHeight: "100%",
              WebkitOverflowScrolling: "touch"
            }}
          >
            {/* Title & Technical Folio Header */}
            <div>
              <span style={{
                fontSize: "0.75rem",
                color: "#689bd1",
                fontWeight: 800,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontFamily: "monospace",
                display: "block",
                marginBottom: "0.4rem"
              }}>
                TECHNICAL SPECIFICATION FOLIO
              </span>
              <h2 style={{
                margin: "0 0 0.6rem 0",
                fontSize: "clamp(1.8rem, 2.5vw, 2.6rem)",
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                textTransform: "uppercase"
              }}>
                {product.title}
              </h2>
              <p style={{
                margin: 0,
                fontSize: "0.95rem",
                color: "rgba(255, 255, 255, 0.75)",
                lineHeight: 1.6,
                fontWeight: 300
              }}>
                {product.description}
              </p>
            </div>

            {/* Segmented Architectural Workstation Tabs */}
            <div style={{
              display: "flex",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              borderRadius: "10px",
              padding: "4px",
              border: "1px solid rgba(255, 255, 255, 0.12)"
            }}>
              {[
                { id: "overview", label: "01 // OVERVIEW" },
                { id: "specs", label: "02 // METRICS" },
                { id: "finishes", label: "03 // FOILS" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  style={{
                    flex: 1,
                    padding: "0.6rem 0.75rem",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: activeTab === tab.id ? "#689bd1" : "transparent",
                    color: activeTab === tab.id ? "#070c16" : "rgba(255,255,255,0.7)",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    fontFamily: "monospace",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Panel 1: System Overview & Core Highlights */}
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
              >
                <span style={{ fontSize: "0.7rem", color: "#689bd1", fontWeight: 800, fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  [ CERTIFIED ARCHITECTURAL HIGHLIGHTS ]
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  {featuresList.map((feat, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.85rem",
                        padding: "0.85rem 1rem",
                        borderRadius: "10px",
                        backgroundColor: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        fontSize: "0.88rem",
                        color: "rgba(255,255,255,0.9)",
                        fontWeight: 500
                      }}
                    >
                      <span style={{
                        color: "#689bd1",
                        fontWeight: 900,
                        fontFamily: "monospace",
                        backgroundColor: "rgba(104, 155, 209, 0.15)",
                        padding: "0.2rem 0.5rem",
                        borderRadius: "4px"
                      }}>
                        +
                      </span>
                      {feat}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Panel 2: Performance Metrics Grid */}
            {activeTab === "specs" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.85rem" }}
              >
                {specsList.map((spec, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "1.1rem 1rem",
                      borderRadius: "12px",
                      backgroundColor: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.3rem"
                    }}
                  >
                    <span style={{ fontSize: "1.4rem", fontWeight: 900, color: "#fff", fontFamily: "monospace" }}>
                      {spec.v}
                    </span>
                    <span style={{ fontSize: "0.7rem", color: "#689bd1", fontWeight: 800, fontFamily: "monospace", letterSpacing: "0.06em" }}>
                      {spec.l}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Panel 3: Woodgrain & Solid Foil Options */}
            {activeTab === "finishes" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.75rem" }}
              >
                {finishes.map((f, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.75rem 0.85rem",
                      borderRadius: "10px",
                      backgroundColor: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.08)"
                    }}
                  >
                    <span style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      backgroundColor: f.color,
                      border: "1.5px solid rgba(255,255,255,0.4)",
                      flexShrink: 0
                    }} />
                    <div>
                      <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#fff" }}>{f.name}</div>
                      <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.4)" }}>{f.type}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Action Bar */}
            <div style={{ display: "flex", gap: "0.85rem", marginTop: "auto", paddingTop: "0.5rem" }}>
              <button
                onClick={() => {
                  onClose();
                  window.history.pushState({}, "", "/#contact");
                  window.dispatchEvent(new PopStateEvent("popstate"));
                  setTimeout(() => {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                style={{
                  flex: 1,
                  padding: "1rem 1.25rem",
                  borderRadius: "12px",
                  backgroundColor: "#689bd1",
                  border: "none",
                  color: "#070c16",
                  fontSize: "0.85rem",
                  fontWeight: 900,
                  fontFamily: "monospace",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  boxShadow: "4px 4px 0 rgba(0,0,0,0.6)",
                  transition: "all 0.2s ease"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#82b1e8";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#689bd1";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                REQUEST CONSULTATION →
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
