import { useState, useEffect, type CSSProperties } from "react";
import { motion, AnimatePresence } from "motion/react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { GALLERY_PROJECTS, type GalleryProject } from "./gallery-section";

export function GalleryPage() {
  const [filter, setFilter] = useState<string>("ALL");
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories = ["ALL", "RESIDENTIAL VILLAS", "COMMERCIAL FACADES", "ATRIUMS & SKYLIGHTS", "SPECIALTY SYSTEMS"];

  const filteredProjects = filter === "ALL"
    ? GALLERY_PROJECTS
    : GALLERY_PROJECTS.filter(p => p.category === filter);

  const handlePin = (e: React.MouseEvent, proj: GalleryProject) => {
    e.stopPropagation();
    if (pinnedIds.includes(proj.id)) {
      setPinnedIds(pinnedIds.filter(id => id !== proj.id));
      setToastMessage("[ REMOVED FROM BOARD ]");
    } else {
      setPinnedIds([...pinnedIds, proj.id]);
      setToastMessage("[ PINNED TO ARCHITECTURAL BOARD ]");
    }
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = (e: React.MouseEvent, proj: GalleryProject) => {
    e.stopPropagation();
    const url = `${window.location.origin}/gallery`;
    navigator.clipboard.writeText(url);
    setToastMessage(`[ LINK COPIED: ${proj.specCode} ]`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleReturnHome = () => {
    window.history.pushState({}, "", "/");
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (selectedProject) {
      (window as any).__lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      (window as any).__lenis?.start();
      document.body.style.overflow = "auto";
    }
    return () => {
      (window as any).__lenis?.start();
      document.body.style.overflow = "auto";
    };
  }, [selectedProject]);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--offwhite, #f7f5f0)",
        color: "var(--offblack, #111111)",
        padding: "8rem 2rem 6rem 2rem",
        fontFamily: "'PP Neue Montreal', Inter, system-ui, sans-serif",
        position: "relative"
      } as CSSProperties}
    >
      {/* Toast Notification - Editorial Style */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            style={{
              position: "fixed",
              bottom: "3rem",
              right: "3rem",
              zIndex: 10000,
              backgroundColor: "var(--offblack, #111111)",
              color: "var(--offwhite, #f7f5f0)",
              border: "2px solid var(--offblack, #111111)",
              padding: "1rem 2rem",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              boxShadow: "8px 8px 0 rgba(17, 17, 17, 0.3)"
            }}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: "1500px", margin: "0 auto" }}>
        {/* Editorial Top Navigation */}
        <div style={{ marginBottom: "4rem" }}>
          <button
            onClick={handleReturnHome}
            style={{
              padding: "0.8rem 1.5rem",
              backgroundColor: "#ffffff",
              color: "var(--offblack, #111111)",
              border: "2px solid var(--offblack, #111111)",
              fontSize: "0.8rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: "4px 4px 0 rgba(17, 17, 17, 0.15)"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "var(--offblack, #111111)";
              e.currentTarget.style.color = "var(--offwhite, #f7f5f0)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "#ffffff";
              e.currentTarget.style.color = "var(--offblack, #111111)";
            }}
          >
            [ &lt;-- RETURN TO OVERVIEW ]
          </button>
        </div>

        {/* Hero-Style Magazine Folio Header */}
        <div style={{
          borderBottom: "2px solid var(--offblack, #111111)",
          paddingBottom: "3rem",
          marginBottom: "4rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2rem",
          alignItems: "flex-end"
        }}>
          <div>
            <span style={{
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.3em",
              fontWeight: 800,
              color: "var(--offblack, #111111)",
              display: "block",
              marginBottom: "1rem"
            }}>
              MIRAII INDIA // ARCHITECTURAL FOLIO
            </span>
            <h1 style={{
              fontSize: "clamp(3rem, 6vw, 5.5rem)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              margin: 0,
              color: "var(--offblack, #111111)",
              textTransform: "uppercase"
            }}>
              Fenestration Archives
            </h1>
          </div>

          <div style={{
            backgroundColor: "#ffffff",
            padding: "2rem",
            border: "2px solid var(--offblack, #111111)",
            boxShadow: "8px 8px 0 rgba(17, 17, 17, 0.15)"
          }}>
            <p style={{
              margin: 0,
              fontSize: "1.05rem",
              lineHeight: 1.6,
              fontWeight: 400,
              color: "var(--offblack, #111111)"
            }}>
              An exhaustive record of structural fenestration installations across varied climatic zones. Designed with high UV resistance, multi-point acoustic sealing, and architectural precision.
            </p>
          </div>
        </div>

        {/* Editorial Filter Tags Bar */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "4rem"
        }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: "0.8rem 1.6rem",
                border: "2px solid var(--offblack, #111111)",
                backgroundColor: filter === cat ? "var(--offblack, #111111)" : "#ffffff",
                color: filter === cat ? "var(--offwhite, #f7f5f0)" : "var(--offblack, #111111)",
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.2s ease",
                boxShadow: filter === cat ? "6px 6px 0 rgba(17, 17, 17, 0.25)" : "4px 4px 0 rgba(17, 17, 17, 0.1)"
              }}
              onMouseOver={(e) => {
                if (filter !== cat) {
                  e.currentTarget.style.backgroundColor = "rgba(17, 17, 17, 0.08)";
                }
              }}
              onMouseOut={(e) => {
                if (filter !== cat) {
                  e.currentTarget.style.backgroundColor = "#ffffff";
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pinterest Editorial Masonry Grid */}
        <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 1100: 3, 1400: 4 }}>
          <Masonry gutter="2.5rem">
            {filteredProjects.map((proj, i) => {
              const isPinned = pinnedIds.includes(proj.id);
              return (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                  onClick={() => setSelectedProject(proj)}
                  style={{
                    border: "2px solid var(--offblack, #111111)",
                    backgroundColor: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    boxShadow: "8px 8px 0 rgba(17, 17, 17, 0.15)",
                    position: "relative"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow = "14px 14px 0 rgba(17, 17, 17, 0.25)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "8px 8px 0 rgba(17, 17, 17, 0.15)";
                  }}
                >
                  {/* Image Area with Pinterest Aspect Ratio */}
                  <div style={{
                    position: "relative",
                    aspectRatio: proj.aspectRatio,
                    overflow: "hidden",
                    borderBottom: "2px solid var(--offblack, #111111)",
                    backgroundColor: "#111"
                  }}>
                    <img
                      src={proj.img}
                      alt={proj.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        transition: "transform 0.5s ease"
                      }}
                    />

                    {/* Category Tag */}
                    <div style={{
                      position: "absolute",
                      top: "14px",
                      left: "14px",
                      backgroundColor: "var(--offwhite, #f7f5f0)",
                      color: "var(--offblack, #111111)",
                      border: "1px solid var(--offblack, #111111)",
                      padding: "0.35rem 0.8rem",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase"
                    }}>
                      {proj.category.split(" ")[0]}
                    </div>

                    {/* Pin and Share Buttons */}
                    <div style={{
                      position: "absolute",
                      top: "14px",
                      right: "14px",
                      display: "flex",
                      gap: "0.5rem"
                    }}>
                      <button
                        onClick={(e) => handlePin(e, proj)}
                        title="Pin Project"
                        style={{
                          padding: "0.35rem 0.7rem",
                          backgroundColor: isPinned ? "var(--offblack, #111111)" : "var(--offwhite, #f7f5f0)",
                          color: isPinned ? "var(--offwhite, #f7f5f0)" : "var(--offblack, #111111)",
                          border: "1px solid var(--offblack, #111111)",
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          cursor: "pointer",
                          textTransform: "uppercase"
                        }}
                      >
                        {isPinned ? "[ PINNED ]" : "[ PIN ]"}
                      </button>
                      <button
                        onClick={(e) => handleShare(e, proj)}
                        title="Copy Share Link"
                        style={{
                          padding: "0.35rem 0.7rem",
                          backgroundColor: "var(--offwhite, #f7f5f0)",
                          color: "var(--offblack, #111111)",
                          border: "1px solid var(--offblack, #111111)",
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          cursor: "pointer",
                          textTransform: "uppercase"
                        }}
                      >
                        [ SHARE ]
                      </button>
                    </div>
                  </div>

                  {/* Editorial Bottom Info */}
                  <div style={{
                    padding: "1.5rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.6rem"
                  }}>
                    <span style={{
                      fontSize: "0.75rem",
                      color: "#555",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase"
                    }}>
                      LOCATION // {proj.location}
                    </span>
                    <h3 style={{
                      margin: 0,
                      fontSize: "1.3rem",
                      fontWeight: 800,
                      color: "var(--offblack, #111111)",
                      lineHeight: 1.25
                    }}>
                      {proj.title}
                    </h3>
                    <div style={{
                      marginTop: "0.5rem",
                      paddingTop: "0.8rem",
                      borderTop: "1px solid #ddd",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}>
                      <span style={{
                        fontSize: "0.75rem",
                        color: "var(--offblack, #111111)",
                        fontWeight: 700,
                        fontFamily: "monospace"
                      }}>
                        SPEC: {proj.specCode}
                      </span>
                      <span style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "var(--offblack, #111111)",
                        textDecoration: "underline"
                      }}>
                        DETAILS --&gt;
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </Masonry>
        </ResponsiveMasonry>
      </div>

      {/* Lightbox Modal - Hero Section Style */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99999,
              backgroundColor: "rgba(17, 17, 17, 0.85)",
              backdropFilter: "blur(12px)",
              display: "block",
              padding: "3rem 1.5rem 5rem",
              overflowY: "auto",
              WebkitOverflowScrolling: "touch"
            }}
          >
            <motion.div
              data-lenis-prevent="true"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              style={{
                width: "100%",
                maxWidth: "1100px",
                margin: "0 auto",
                backgroundColor: "var(--offwhite, #f7f5f0)",
                border: "3px solid var(--offblack, #111111)",
                boxShadow: "20px 20px 0 rgba(0, 0, 0, 0.8)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))"
              }}
            >
              {/* Left Photo */}
              <div style={{
                position: "relative",
                minHeight: "400px",
                borderRight: "2px solid var(--offblack, #111111)",
                backgroundColor: "#111"
              }}>
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>

              {/* Right Technical Specification */}
              <div style={{
                padding: "3rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
                color: "var(--offblack, #111111)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    backgroundColor: "var(--offblack, #111111)",
                    color: "var(--offwhite, #f7f5f0)",
                    padding: "0.4rem 0.8rem"
                  }}>
                    {selectedProject.category}
                  </span>
                  <button
                    onClick={() => setSelectedProject(null)}
                    style={{
                      padding: "0.5rem 1rem",
                      backgroundColor: "#ffffff",
                      border: "2px solid var(--offblack, #111111)",
                      fontWeight: 800,
                      cursor: "pointer",
                      boxShadow: "3px 3px 0 var(--offblack, #111111)"
                    }}
                  >
                    [ CLOSE X ]
                  </button>
                </div>

                <div>
                  <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#666", textTransform: "uppercase" }}>
                    LOCATION: {selectedProject.location}
                  </span>
                  <h2 style={{
                    margin: "0.5rem 0 1rem 0",
                    fontSize: "2.2rem",
                    fontWeight: 900,
                    lineHeight: 1.1,
                    textTransform: "uppercase"
                  }}>
                    {selectedProject.title}
                  </h2>
                  <p style={{ margin: 0, fontSize: "1.05rem", lineHeight: 1.6, color: "#222" }}>
                    {selectedProject.description}
                  </p>
                </div>

                <div style={{
                  padding: "1.5rem",
                  backgroundColor: "#ffffff",
                  border: "2px solid var(--offblack, #111111)",
                  boxShadow: "6px 6px 0 rgba(17,17,17,0.15)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem"
                }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#555", textTransform: "uppercase" }}>
                    ENGINEERED SYSTEM PROFILE
                  </span>
                  <span style={{ fontSize: "1.25rem", fontWeight: 800, fontFamily: "monospace" }}>
                    {selectedProject.specCode}
                  </span>
                </div>

                <div style={{ marginTop: "auto", display: "flex", gap: "1rem", paddingTop: "1.5rem" }}>
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      window.history.pushState({}, "", "/products");
                      window.dispatchEvent(new PopStateEvent("popstate"));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    style={{
                      flex: 1,
                      padding: "1.2rem",
                      backgroundColor: "var(--offblack, #111111)",
                      color: "var(--offwhite, #f7f5f0)",
                      border: "2px solid var(--offblack, #111111)",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      boxShadow: "6px 6px 0 rgba(17,17,17,0.3)"
                    }}
                  >
                    [ EXPLORE SYSTEM IN CATALOG --&gt; ]
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
