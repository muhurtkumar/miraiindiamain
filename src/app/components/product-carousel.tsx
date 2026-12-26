import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Product {
  title: string;
  num: string;
  img: string;
}

const PRODUCTS: Product[] = [
  {
    title: "UPVC Casement",
    num: "01",
    img: "https://media.istockphoto.com/id/949299844/it/foto/vista-prospettica-dellesterno-delledificio-contemporaneo.jpg?s=612x612&w=0&k=20&c=_DR1aRHuTEV3EYBJo1ZXq1pF4SgwB9EVWQLaBj4sC5g=",
  },
  {
    title: "Villa Systems",
    num: "02",
    img: "https://media.istockphoto.com/id/1150545984/it/foto/palazzo-moderno-di-lusso-con-piscina.jpg?s=612x612&w=0&k=20&c=Pbrai_VGc9tUviMCF1UaBErdS1YGyIVWsD29jzMZwTY=",
  },
  {
    title: "Curtain Walls",
    num: "03",
    img: "https://media.istockphoto.com/id/1214351345/it/foto/guardando-direttamente-lo-skyline-del-quartiere-finanziario-nel-centro-di-londra-immagine-di.jpg?s=612x612&w=0&k=20&c=oNNbPzPvcQ-4RA6AeatNIxHQIafBiXmDRtUUY0Ska-I=",
  },
  {
    title: "Facade Glass",
    num: "04",
    img: "https://media.istockphoto.com/id/904390980/it/foto/foto-di-architettura-contemporanea-astratta.jpg?s=612x612&w=0&k=20&c=_P4Wmx5nq5MeDuimpNklKCBlrLovmCyd9lfiMKeJZDs=",
  },
  {
    title: "Pool Enclosures",
    num: "05",
    img: "https://media.istockphoto.com/id/130408311/it/foto/piscina-allesterno-della-casa-moderna-al-crepuscolo.jpg?s=612x612&w=0&k=20&c=ZoVjx7uDjoHKmpM1ayW6UR1SQOoYh_xx-QMG_qeOYs0=",
  },
  {
    title: "Sliding Doors",
    num: "06",
    img: "https://media.istockphoto.com/id/1299954175/it/foto/villa-cubica-moderna.jpg?s=612x612&w=0&k=20&c=DhGhb3c1E3DW_fbrWJ_R_Zh0Lbwu6syFeRLsKlZ9no8=",
  },
  {
    title: "Tower Systems",
    num: "07",
    img: "https://media.istockphoto.com/id/926689776/it/foto/vista-ad-angolo-basso-dei-grattacieli-di-new-york.jpg?s=612x612&w=0&k=20&c=DmEB0Ty7ZwDnBoU5SuA8FNevOp4G1UcECw5aS4vA9A8=",
  },
  {
    title: "Island Villas",
    num: "08",
    img: "https://media.istockphoto.com/id/1191376167/it/foto/villa-dellisola.jpg?s=612x612&w=0&k=20&c=PKslWo4FdbjinohKQlK_oWL34jqAsnzMTdy2bxEAf-I=",
  },
  {
    title: "Commercial",
    num: "09",
    img: "https://media.istockphoto.com/id/184316397/it/foto/londra-edifici-aziendali.jpg?s=612x612&w=0&k=20&c=XqrRxEPzFnwRFk7PQrCiu9-FPfCTPyMe5BKKaxYXCs8=",
  },
  {
    title: "Sky Towers",
    num: "10",
    img: "https://media.istockphoto.com/id/184619832/it/foto/distretto-finanziario-al-crepuscolo-londra.jpg?s=612x612&w=0&k=20&c=RAThrJOBY6vhlT6-kQpu9-9jLEzWToYfdw46S8B0Mu0=",
  },
];

export function ProductCarousel({ onViewAll }: { onViewAll?: () => void }) {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const items = PRODUCTS.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const startX = useRef(0);

  const next = useCallback(() => setActive((a) => (a + 1) % items), [items]);
  const prev = useCallback(() => setActive((a) => (a - 1 + items) % items), [items]);

  // Auto move
  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 3000);
    return () => clearInterval(interval);
  }, [next]);

  // Keyboard
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    startX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    const diff = e.clientX - startX.current;
    if (Math.abs(diff) > 40) {
      if (diff < 0) next();
      else prev();
    }
  };

  return (
    <section
      id="product"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "relative",
        height: "100vh",
        overflow: "hidden",
        background: "linear-gradient(135deg, #2b4c7e, #0a1128)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Section Title */}
      <motion.div
        initial={{ y: 40, opacity: 0, filter: "blur(5px)" }}
        whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: "absolute",
          top: "5vh",
          left: 0,
          width: "100%",
          textAlign: "center",
          zIndex: 5,
        }}
      >
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: "9px",
            textTransform: "uppercase",
            letterSpacing: "0.3em",
            marginBottom: "8px",
          }}
        >
          Miraii India
        </p>
        <h2
          style={{
            color: "#fff",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          Our Product Range
        </h2>
      </motion.div>

      {/* Layout side text */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "90px",
            width: "10px",
            height: "100%",
            borderLeft: "1px solid rgba(255,255,255,0.15)",
            borderRight: "1px solid rgba(255,255,255,0.15)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "30px",
            left: "30px",
            color: "#fff",
            transformOrigin: "0% 10%",
            transform: "rotate(-90deg)",
            fontSize: "9px",
            lineHeight: 1.4,
            textTransform: "uppercase",
            opacity: 0.4,
            whiteSpace: "nowrap",
          }}
        >
          Premium UPVC &amp; Aluminium
          <br />
          Window Systems &amp; Doors
          <br />
          Built for Indian Architecture
        </div>
      </div>

      {/* Cards container */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{
          position: "relative",
          width: "clamp(150px, 30vw, 300px)",
          height: "clamp(200px, 40vw, 400px)",
          cursor: "grab",
          zIndex: 2,
        }}
      >
        {PRODUCTS.map((product, i) => {
          const offset = ((i - active + items) % items) / items;
          const zIndex = items - Math.round(offset * items);
          const activeVal = offset <= 0.5 ? offset : offset - 1;
          const x = activeVal * 800;
          const y = activeVal * 200;
          const rot = activeVal * 120;
          const opacity = Math.max(0, (zIndex / items) * 3 - 2);

          return (
            <motion.div
              key={product.num}
              animate={{
                x: `${x}%`,
                y: `${y}%`,
                rotate: rot,
                zIndex,
              }}
              transition={{ duration: 0.8, ease: [0, 0.02, 0, 1] }}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 10px 50px 10px rgba(0,0,0,0.5)",
                background: "black",
                transformOrigin: "0% 100%",
                userSelect: "none",
              }}
              onClick={() => {
                if (i !== active) {
                  setActive(i);
                } else {
                  const slug = product.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                  window.history.pushState({}, "", `/products/${slug}`);
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  opacity,
                  transition: "opacity 0.8s cubic-bezier(0, 0.02, 0, 1)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background:
                      "linear-gradient(to bottom, rgba(0,0,0,0.3), transparent 30%, transparent 50%, rgba(0,0,0,0.5))",
                    zIndex: 1,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    zIndex: 1,
                    color: "#fff",
                    bottom: "20px",
                    left: "20px",
                    fontSize: "clamp(16px, 2.5vw, 24px)",
                    textShadow: "0 4px 4px rgba(0,0,0,0.1)",
                    fontWeight: 700,
                  }}
                >
                  {product.title}
                </div>
                <div
                  style={{
                    position: "absolute",
                    zIndex: 1,
                    color: "#fff",
                    top: "10px",
                    left: "20px",
                    fontSize: "clamp(20px, 8vw, 64px)",
                    fontWeight: 700,
                    opacity: 0.4,
                  }}
                >
                  {product.num}
                </div>
                <img
                  src={product.img}
                  alt={product.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    pointerEvents: "none",
                  }}
                  draggable={false}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        style={{
          position: "absolute",
          left: "clamp(20px, 5vw, 80px)",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 5,
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.2)",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255,215,0,0.15)";
          e.currentTarget.style.borderColor = "rgba(255,215,0,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.05)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        onClick={next}
        style={{
          position: "absolute",
          right: "clamp(20px, 5vw, 80px)",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 5,
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.2)",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255,215,0,0.15)";
          e.currentTarget.style.borderColor = "rgba(255,215,0,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.05)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Nav dots */}
      <div
        style={{
          position: "absolute",
          bottom: "4vh",
          display: "flex",
          gap: "8px",
          zIndex: 5,
        }}
      >
        {PRODUCTS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              width: i === active ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background: i === active ? "var(--accent-color)" : "rgba(255,255,255,0.3)",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* View All Products Button */}
      <motion.button
        onClick={() => {
          if (onViewAll) {
            onViewAll();
          } else {
            window.history.pushState({}, "", "/products");
            window.dispatchEvent(new PopStateEvent("popstate"));
          }
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: "absolute",
          bottom: "3vh",
          padding: "0.75rem 2rem",
          border: "2px solid rgba(255,255,255,0.3)",
          backgroundColor: "rgba(255,255,255,0.05)",
          color: "#fff",
          fontSize: "0.875rem",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          cursor: "pointer",
          backdropFilter: "blur(5px)",
          zIndex: 5,
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#3b6998";
          e.currentTarget.style.borderColor = "#3b6998";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
        }}
      >
        View All Products
      </motion.button>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.8)",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 100,
              padding: "2rem",
            }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              style={{
                backgroundColor: "var(--offwhite)",
                color: "var(--offblack)",
                padding: "3rem",
                borderRadius: "20px",
                maxWidth: "600px",
                width: "100%",
                position: "relative",
                border: "2px solid var(--offblack)",
                boxShadow: "12px 12px 0 rgba(58, 58, 56, 0.3)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  position: "absolute",
                  top: "1.5rem",
                  right: "1.5rem",
                  background: "none",
                  border: "none",
                  fontSize: "1.5rem",
                  cursor: "pointer",
                  color: "var(--offblack)",
                }}
              >
                ✕
              </button>
              
              <div style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
                <img 
                  src={selectedProduct.img} 
                  alt={selectedProduct.title} 
                  style={{ 
                    width: "200px", 
                    height: "300px", 
                    objectFit: "cover", 
                    borderRadius: "10px",
                    border: "1px solid rgba(0,0,0,0.1)"
                  }} 
                />
                <div>
                  <span style={{ 
                    fontSize: "0.75rem", 
                    textTransform: "uppercase", 
                    letterSpacing: "0.2em", 
                    color: "var(--accent-color)",
                    fontWeight: 700,
                    display: "block",
                    marginBottom: "0.5rem"
                  }}>
                    Product {selectedProduct.num}
                  </span>
                  <h3 style={{ 
                    fontSize: "2rem", 
                    fontWeight: 700, 
                    marginBottom: "1.5rem",
                    letterSpacing: "-0.02em"
                  }}>
                    {selectedProduct.title}
                  </h3>
                  <p style={{ 
                    fontSize: "1rem", 
                    lineHeight: "1.6", 
                    opacity: 0.8,
                    marginBottom: "1.5rem",
                    fontWeight: 400
                  }}>
                    Premium fenestration solution engineered for durability and aesthetic excellence. Designed to withstand diverse weather conditions while providing superior thermal insulation and noise reduction.
                  </p>
                  <div style={{ display: "flex", gap: "1rem" }}>
                    <span style={{ fontSize: "0.875rem", background: "rgba(0,0,0,0.05)", padding: "0.25rem 0.75rem", borderRadius: "4px", fontWeight: 500 }}>UPVC</span>
                    <span style={{ fontSize: "0.875rem", background: "rgba(0,0,0,0.05)", padding: "0.25rem 0.75rem", borderRadius: "4px", fontWeight: 500 }}>Aluminium</span>
                  </div>
                  <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                    <button
                      onClick={() => {
                        const idx = PRODUCTS.findIndex(p => p.num === selectedProduct.num);
                        const prevIdx = (idx - 1 + PRODUCTS.length) % PRODUCTS.length;
                        setSelectedProduct(PRODUCTS[prevIdx]);
                      }}
                      style={{
                        padding: "0.6rem 1.2rem",
                        borderRadius: "8px",
                        border: "1px solid var(--offblack)",
                        background: "none",
                        color: "var(--offblack)",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontSize: "0.85rem"
                      }}
                    >
                      ← Previous Product
                    </button>
                    <button
                      onClick={() => {
                        const idx = PRODUCTS.findIndex(p => p.num === selectedProduct.num);
                        const nextIdx = (idx + 1) % PRODUCTS.length;
                        setSelectedProduct(PRODUCTS[nextIdx]);
                      }}
                      style={{
                        padding: "0.6rem 1.2rem",
                        borderRadius: "8px",
                        border: "1px solid var(--offblack)",
                        background: "var(--offblack)",
                        color: "var(--offwhite)",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontSize: "0.85rem"
                      }}
                    >
                      Next Product →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}