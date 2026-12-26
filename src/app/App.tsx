import { useState, useEffect, type CSSProperties } from "react";
import { motion, AnimatePresence } from "motion/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

import { ScrollIndicator } from "./components/scroll-indicator";
import { MiraiiSVG, FooterSVG } from "./components/miraii-svg";
import { ProductCarousel } from "./components/product-carousel";
import { AboutSection } from "./components/about-section";
import { FeaturesSection } from "./components/features-section";
import { ScrollingBelt } from "./components/scrolling-belt";
import { LoadingScreen } from "./components/loading-screen";
import { ContactSection } from "./components/contact-section";
import { GallerySection } from "./components/gallery-section";
import { GreenWorldSection } from "./components/green-world-section";
import { TeamCarousel } from "./components/team-carousel";
import { ProductsPage } from "./components/products-page";
import { RingTransition } from "./components/ring-transition";
import logoImage from "../imports/TM-1.webp";

// Product images
const HERO_IMG = "/herosection.png";

const GALLERY_IMAGES = [
  "https://media.istockphoto.com/id/1150545984/it/foto/palazzo-moderno-di-lusso-con-piscina.jpg?s=612x612&w=0&k=20&c=Pbrai_VGc9tUviMCF1UaBErdS1YGyIVWsD29jzMZwTY=",
  "https://media.istockphoto.com/id/1214351345/it/foto/guardando-direttamente-lo-skyline-del-quartiere-finanziario-nel-centro-di-londra-immagine-di.jpg?s=612x612&w=0&k=20&c=oNNbPzPvcQ-4RA6AeatNIxHQIafBiXmDRtUUY0Ska-I=",
  "https://media.istockphoto.com/id/904390980/it/foto/foto-di-architettura-contemporanea-astratta.jpg?s=612x612&w=0&k=20&c=_P4Wmx5nq5MeDuimpNklKCBlrLovmCyd9lfiMKeJZDs=",
  "https://media.istockphoto.com/id/130408311/it/foto/piscina-allesterno-della-casa-moderna-al-crepuscolo.jpg?s=612x612&w=0&k=20&c=ZoVjx7uDjoHKmpM1ayW6UR1SQOoYh_xx-QMG_qeOYs0=",
  "https://media.istockphoto.com/id/926689776/it/foto/vista-ad-angolo-basso-dei-grattacieli-di-new-york.jpg?s=612x612&w=0&k=20&c=DmEB0Ty7ZwDnBoU5SuA8FNevOp4G1UcECw5aS4vA9A8=",
];

const TEXTURE_URL =
  "https://cdn.cosmos.so/00c1aedd-73e6-4e74-a278-2252a626bbff?format=jpeg";

const cssVars: Record<string, string> = {
  "--accent-color": "#1B365D",
  "--offwhite": "#f5f5f0",
  "--offblack": "#3a3a38",
};

const vpBlur = {
  hidden: { y: 80, opacity: 0, filter: "blur(5px)" },
  visible: { y: 0, opacity: 1, filter: "blur(0px)" },
};
const vpScale = {
  hidden: { scale: 0, opacity: 0, filter: "blur(8px)" },
  visible: { scale: 1, opacity: 1, filter: "blur(0px)" },
};
const vpClip = (i: number) => ({
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: {
    clipPath: "inset(0% 0 0 0)",
    transition: {
      duration: 1.2,
      delay: i * 0.12,
      ease: [0.4, 0, 0.2, 1],
    },
  },
});
const vpUp = {
  hidden: { y: 60, opacity: 0, filter: "blur(8px)" },
  visible: { y: 0, opacity: 1, filter: "blur(0px)" },
};

export default function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentPath(path);

      // Dynamic Route-Based SEO Titles
      if (path.startsWith("/products")) {
        document.title = "Product Catalog | Miraii India — uPVC & System Aluminium Windoors";
      } else if (path === "/gallery") {
        document.title = "Realized Architectural Gallery | Miraii India";
      } else {
        document.title = "Miraii India — uPVC & System Aluminium Windoors | Japanese Engineering";
      }
    };

    handlePopState();
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });
    (window as any).__lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <style>{`
        ::-webkit-scrollbar {
          display: none !important;
        }
        html, body {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
          overflow-x: hidden;
        }
      `}</style>

      {!loadingComplete && (
        <LoadingScreen onComplete={() => setLoadingComplete(true)} />
      )}

      {isTransitioning && (
        <RingTransition
          onComplete={() => {
            setIsTransitioning(false);
            window.history.pushState({}, "", "/products");
            window.dispatchEvent(new PopStateEvent("popstate"));
          }}
        />
      )}

      {/*
        opacity is always 1 — the LoadingScreen sits on z-index 9999
        and covers the page with its own cream background. When the door
        swings, that cream fades to 0, revealing the hero that's already
        live beneath it. No opacity flicker, no delayed paint.
      */}
      <div
        style={{
          ...cssVars,
          fontFamily: "'PP Neue Montreal', sans-serif",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          WebkitFontSmoothing: "antialiased",
          backgroundColor: "var(--offwhite)",
          color: "var(--offblack)",
          overflowX: "hidden",
          opacity: 1,                   // ← was: loadingComplete ? 1 : 0
          //    transition removed entirely
        } as CSSProperties}
      >

        {currentPath === "/products" || currentPath.startsWith("/products/") || currentPath.startsWith("/product/") ? (
          <ProductsPage />
        ) : currentPath === "/gallery" ? (
          <>
            <Header />
            <GallerySection />
            <FooterSection />
          </>
        ) : (
          <>
            <Header />
            <HeroSection />
            <AboutSection />
            <GreenWorldSection />
            <FeaturesSection />
            <ProductCarousel onViewAll={() => setIsTransitioning(true)} />
            <TeamCarousel />
            <ScrollingBelt text="Premium Quality • Trusted Excellence • Innovation in Design" speed={25} />
            <GallerySection />
            <ContactSection />
            <FooterSection />
          </>
        )}
      </div>
    </>
  );
}

/* ===== HEADER ===== */
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lock background body scroll when mobile menu overlay is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: "home", num: "01" },
    { label: "about", num: "02" },
    { label: "product", num: "03" },
    { label: "gallery", num: "04" },
    { label: "contact", num: "05" }
  ];

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          padding: "2rem 0",
          zIndex: 90,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 2rem",
            width: "100%"
          }}
        >
          {/* Brand Logo */}
          <div style={{ display: "flex", alignItems: "center", marginRight: "auto" }}>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                if (window.location.pathname !== "/") {
                  window.history.pushState({}, "", "/");
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              style={{ display: "block", textDecoration: "none", cursor: "pointer", zIndex: 100 }}
            >
              <img
                src={logoImage}
                alt="Miraii India Logo"
                style={{
                  height: "50px",
                  width: "auto",
                  objectFit: "contain",
                  display: "block"
                }}
              />
            </a>
          </div>

          {/* Desktop Navigation & Actions */}
          <div
            className="desktop-only-nav"
            style={{
              display: "flex",
              alignItems: "center",
              marginLeft: "auto",
            }}
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                if (window.location.pathname !== "/") {
                  window.history.pushState({}, "", "/");
                  window.dispatchEvent(new PopStateEvent("popstate"));
                  setTimeout(() => {
                    const target = document.getElementById("contact");
                    if (target) target.scrollIntoView({ behavior: "smooth" });
                  }, 50);
                } else {
                  const target = document.getElementById("contact");
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }
              }}
              style={{
                display: "inline-block",
                backgroundColor: "var(--offblack)",
                color: "#fff",
                padding: "0.5rem 1rem",
                textDecoration: "none",
                fontSize: "0.875rem",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              +GET IN TOUCH
            </a>
            <ScrollIndicator />

            <div
              style={{
                display: "flex",
                gap: "2rem",
                marginLeft: "2rem",
              }}
            >
              {["home", "about", "product", "gallery", "contact"].map((item) => (
                <NavLink key={item} label={item} />
              ))}
            </div>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            className="mobile-burger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            style={{
              display: "none",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              width: "48px",
              height: "48px",
              backgroundColor: "var(--offblack)",
              border: "1px solid var(--offblack)",
              cursor: "pointer",
              zIndex: 100,
              padding: 0,
              boxShadow: "3px 3px 0px var(--accent-color)"
            }}
          >
            <span
              style={{
                width: "22px",
                height: "2px",
                backgroundColor: "#ffffff",
                transition: "transform 0.3s ease, margin 0.3s ease",
                transform: mobileMenuOpen ? "rotate(45deg) translateY(6px)" : "none",
                marginBottom: mobileMenuOpen ? "0px" : "5px"
              }}
            />
            <span
              style={{
                width: "22px",
                height: "2px",
                backgroundColor: "#ffffff",
                transition: "opacity 0.2s ease",
                opacity: mobileMenuOpen ? 0 : 1,
                marginBottom: mobileMenuOpen ? "0px" : "5px"
              }}
            />
            <span
              style={{
                width: "22px",
                height: "2px",
                backgroundColor: "#ffffff",
                transition: "transform 0.3s ease",
                transform: mobileMenuOpen ? "rotate(-45deg) translateY(-6px)" : "none"
              }}
            />
          </button>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at top right)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at top right)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at top right)" }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "var(--offwhite, #f7f5f0)",
              zIndex: 80,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "7rem 2rem 3rem",
              backgroundImage: 'url("/halftone-texture.png")',
              backgroundSize: "240px 240px",
              backgroundRepeat: "repeat",
              backgroundBlendMode: "overlay"
            }}
          >
            {/* Top Brand Subhead */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "2px solid var(--offblack)",
                paddingBottom: "1rem"
              }}
            >
              <span style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent-color)" }}>
                MIRAII INDIA // MENU
              </span>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, fontFamily: "monospace", opacity: 0.6 }}>
                EST. 2012
              </span>
            </motion.div>

            {/* Main Animated Navigation Links Stack */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", margin: "auto 0" }}>
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + idx * 0.08, duration: 0.4, ease: "easeOut" }}
                >
                  <NavLink
                    label={item.label}
                    num={item.num}
                    isMobile={true}
                    onSelect={() => setMobileMenuOpen(false)}
                  />
                </motion.div>
              ))}
            </div>

            {/* Bottom Contact & Quick Action Footer in Menu */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              style={{
                borderTop: "2px solid var(--offblack)",
                paddingTop: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.15em", opacity: 0.6 }}>
                    GET IN TOUCH
                  </div>
                  <a href="mailto:Info@miraiiindia.com" style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--offblack)", textDecoration: "none" }}>
                    Info@miraiiindia.com
                  </a>
                </div>
                <a
                  href="tel:+916306178578"
                  style={{
                    backgroundColor: "var(--offblack)",
                    color: "#ffffff",
                    padding: "0.6rem 1rem",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    textDecoration: "none",
                    textTransform: "uppercase"
                  }}
                >
                  CALL NOW
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({
  label,
  num,
  isMobile,
  onSelect
}: {
  label: string;
  num?: string;
  isMobile?: boolean;
  onSelect?: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onSelect) onSelect();

    if (label === "product") {
      if (window.location.pathname === "/products") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (window.location.pathname === "/") {
        const target = document.getElementById("product");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      } else {
        window.history.pushState({}, "", "/products");
        window.dispatchEvent(new PopStateEvent("popstate"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (label === "gallery") {
      if (window.location.pathname === "/gallery") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (window.location.pathname === "/") {
        const target = document.getElementById("gallery");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      } else {
        window.history.pushState({}, "", "/#gallery");
        window.dispatchEvent(new PopStateEvent("popstate"));
        setTimeout(() => {
          const target = document.getElementById("gallery");
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
      return;
    }

    const targetId = label === "home" ? "hero" : label;

    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
      setTimeout(() => {
        if (label === "home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const target = document.getElementById(targetId);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);
    } else {
      if (label === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  if (isMobile) {
    return (
      <a
        href={`#${label}`}
        onClick={handleClick}
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "1.25rem",
          textDecoration: "none",
          color: "var(--offblack)",
          padding: "0.4rem 0"
        }}
      >
        <span style={{ fontSize: "1rem", fontWeight: 800, fontFamily: "monospace", color: "var(--accent-color)" }}>
          {num}
        </span>
        <span style={{
          fontSize: "clamp(2rem, 8vw, 3rem)",
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: "-0.03em",
          lineHeight: 1
        }}>
          {label}
        </span>
      </a>
    );
  }

  return (
    <a
      href={`#${label}`}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontSize: "1rem",
        textDecoration: "none",
        color: "var(--offblack)",
        textTransform: "lowercase",
        filter: hovered ? "blur(0px)" : "blur(1px)",
        transition: "filter 0.3s ease",
        cursor: "pointer",
      }}
    >
      {label}
    </a>
  );
}

/* ===== HERO SECTION ===== */
function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        zIndex: 1,
        padding: "0 2rem",
      }}
    >
      <div style={{ width: "100%", maxWidth: "100%", margin: "0 auto" }}>
        {/* SVG Row */}
        <div style={{ marginTop: "8rem", marginBottom: "2rem" }}>
          <MiraiiSVG />
        </div>

        {/* Brutalist Magazine Layout */}
        <div
          style={{
            position: "relative",
            width: "100%",
            minHeight: "70vh",
          }}
        >
          {/* Large Hero Image - Full Bleed */}
          <motion.div
            variants={vpScale}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "75%",
              height: "85%",
              overflow: "hidden",
              zIndex: 1,
            }}
          >
            <img
              src={HERO_IMG}
              alt="Miraii Window System"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "100%",
                height: "100%",
                backgroundImage: 'url("/halftone-texture.png")',
                backgroundPosition: "center",
                backgroundSize: "200px 200px",
                backgroundRepeat: "repeat",
                mixBlendMode: "screen",
                opacity: 0.15,
                zIndex: 2,
              }}
            />
          </motion.div>

          {/* Overlapping Text Block - Brutalist Style */}
          <motion.div
            variants={vpBlur}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: "45%",
              backgroundColor: "var(--offwhite)",
              padding: "3rem",
              zIndex: 2,
              border: "2px solid var(--offblack)",
              boxShadow: "12px 12px 0 rgba(58, 58, 56, 0.15)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "120px",
                height: "42px",
                backgroundColor: "var(--accent-color)",
                zIndex: 1,
                display: "flex",
                alignItems: "center",
                paddingLeft: "1.25rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.25em",
                  fontWeight: 800,
                  color: "#ffffff",
                }}
              >
                Est. 2012
              </span>
            </div>
            <div style={{ marginTop: "1.5rem" }} />
            <p
              style={{
                fontSize: "1.125rem",
                lineHeight: 1.5,
                fontWeight: 400,
                color: "var(--offblack)",
              }}
            >
              India's fastest-growing manufacturer of premium UPVC and System
              Aluminium windows and doors — built for durability, designed for
              the way modern spaces live and breathe. Through precision
              engineering and intuitive design, we craft fenestration systems
              that transform how spaces connect with the world outside.
            </p>
            <div
              style={{
                marginTop: "2rem",
                paddingTop: "1.5rem",
                borderTop: "2px solid var(--offblack)",
              }}
            >
              <p
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Each product becomes both structure and statement
              </p>
            </div>
          </motion.div>

          {/* Accent Number - Brutalist Element */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              position: "absolute",
              top: "10%",
              right: "5%",
              fontSize: "clamp(8rem, 15vw, 12rem)",
              fontWeight: 900,
              lineHeight: 0.8,
              color: "var(--accent-color)",
              opacity: 0.15,
              zIndex: 0,
              pointerEvents: "none",
            }}
          >
            01
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ===== FOOTER SECTION ===== */
function FooterSection() {
  return (
    <section
      id="footer"
      style={{
        position: "relative",
        width: "100%",
        minHeight: "35vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        background:
          "linear-gradient(to bottom, rgba(245,245,240,0.1) 0%, rgba(245,245,240,0.7) 40%, var(--offwhite) 100%)",
        zIndex: 10,
        padding: "3rem 0 0 0",
      }}
    >
      {/* Footer Content Columns */}
      <div
        className="footer-content-container"
        style={{
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          position: "relative",
          zIndex: 20,
        }}
      >
        <motion.div
          variants={vpBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          style={{ maxWidth: "360px" }}
        >
          <h4 style={{
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            color: "var(--accent-color)",
            marginBottom: "0.6rem",
            fontWeight: 800
          }}>
            Corporate Office
          </h4>
          <p style={{
            fontSize: "0.92rem",
            lineHeight: "1.6",
            color: "var(--offblack)",
            fontWeight: 500,
            margin: 0
          }}>
            Miraii India LGF 001,<br />
            Beside Saroj Institute Arjunganj,<br />
            Ahmamau Sultanpur Road,<br />
            Lucknow(UP) - 226002
          </p>
        </motion.div>

        <motion.div
          variants={vpBlur}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          style={{ textAlign: "left" }}
        >
          <h4 style={{
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            color: "var(--accent-color)",
            marginBottom: "0.6rem",
            fontWeight: 800
          }}>
            Connect
          </h4>
          <p style={{
            fontSize: "0.92rem",
            lineHeight: "1.6",
            color: "var(--offblack)",
            fontWeight: 500,
            margin: 0
          }}>
            <a href="mailto:Info@miraiiindia.com" style={{ color: "inherit", textDecoration: "none", display: "block" }}>
              Info@miraiiindia.com
            </a>
            <a href="tel:+916306178578" style={{ color: "inherit", textDecoration: "none", display: "block" }}>
              +91 6306178578
            </a>
            <a href="tel:+91980707" style={{ color: "inherit", textDecoration: "none", display: "block" }}>
              +91 980707
            </a>
          </p>
        </motion.div>
      </div>

      {/* Background Hero MIRAII SVG */}
      <div
        className="footer-svg-wrapper"
        style={{
          width: "100%",
          position: "relative",
          marginTop: "2rem",
          overflow: "hidden",
          lineHeight: 0
        }}
      >
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <FooterSVG />
        </motion.div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: 'url("/halftone-texture.png")',
            backgroundPosition: "top left",
            backgroundSize: "220px 220px",
            backgroundRepeat: "repeat",
            mixBlendMode: "screen",
            opacity: 0.65,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
      </div>
    </section>
  );
}