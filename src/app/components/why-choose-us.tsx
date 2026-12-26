import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const FEATURES = [
  {
    title: "Low Maintenance",
    description:
      "Alternative Frames do not need periodic repairing or maintenance. They do not rot, warp or corrode, serving as a more economical option in the long run.",
    image: "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?q=80&w=2940&auto=format&fit=crop", // Modern UPVC windows
  },
  {
    title: "Thermal Insulators",
    description:
      "The Alternative Frames offer thermal insulation, making ventilation extremely effective. It has the option of two-layered glazed glass panels to achieve more from air conditioning and conserve energy.",
    image: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?q=80&w=2940&auto=format&fit=crop", // Energy efficient home with large windows
  },
  {
    title: "Weather Proof",
    description:
      "Resistant to all weather conditions compared to Timber windows. Alternative Frames do not absorb moisture and do not warp under extreme weather conditions.",
    image: "https://images.unsplash.com/photo-1534237710431-e2fc698436d0?q=80&w=2940&auto=format&fit=crop", // Windows in rain/weather
  },
];

function map(x: number, in_min: number, in_max: number, out_min: number, out_max: number) {
  return ((x - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
}

export function WhyChooseUs() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(1);

  useEffect(() => {
    const padding = 200;
    const slidesCount = 3 - 1;

    const handleMouseMove = (e: MouseEvent) => {
      if (!wrapperRef.current) return;

      const rect = wrapperRef.current.getBoundingClientRect();
      const mouseX = Math.min(Math.max(e.clientX - padding, 0), rect.width - padding * 2);
      const rawPercent = map(mouseX, 0, rect.width - padding * 2, 100 - 100 * slidesCount, 100);
      const roundedPercent = Math.round(rawPercent);

      setPercent(roundedPercent);

      if (leftRef.current) {
        leftRef.current.style.transform = `translateX(${roundedPercent}%)`;
      }
      if (centerRef.current) {
        centerRef.current.style.transform = `translateX(${roundedPercent - 100}%)`;
      }
      if (rightRef.current) {
        rightRef.current.style.transform = `translateX(${roundedPercent - 200}%)`;
      }

      // Determine current slide
      if (roundedPercent < -33) setCurrentSlide(0);
      else if (roundedPercent < 33) setCurrentSlide(1);
      else setCurrentSlide(2);
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="why-choose-us"
      style={{
        minHeight: "100vh",
        backgroundColor: "#2e2d31",
        color: "#fafafa",
        padding: "4rem 0 0 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        style={{
          textAlign: "center",
          marginBottom: "4rem",
          padding: "0 2rem",
        }}
      >
        <p
          style={{
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.3em",
            opacity: 0.5,
            marginBottom: "1.5rem",
          }}
        >
          Why Choose Miraii India Products
        </p>
        <h2
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            marginBottom: "2rem",
          }}
        >
          Why Choose{" "}
          <span style={{ color: "var(--accent-color)" }}>Miraii India</span>
        </h2>
        <p
          style={{
            fontSize: "1.125rem",
            lineHeight: 1.7,
            maxWidth: "50rem",
            margin: "0 auto",
            opacity: 0.8,
          }}
        >
          On the other hand we denounce with righteous indignation and dislike
          men who are so beguiled and demoralized by the charms of pleasure of
          the moment, so blinded by desire.
        </p>
      </motion.div>

      {/* 3D Carousel Wrapper */}
      <div
        ref={wrapperRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
        }}
      >
        <div
          style={{
            position: "relative",
            perspective: "250px",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Center Carousel */}
          <div
            style={{
              overflow: "hidden",
              width: "60vw",
              height: "80vh",
            }}
          >
            <div
              ref={centerRef}
              style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",
                height: "100%",
                transition: "all 0.5s ease-out",
                transform: "translateX(-100%)",
              }}
            >
              {FEATURES.map((feature, i) => (
                <div
                  key={i}
                  style={{
                    flexShrink: 0,
                    width: "100%",
                    height: "100%",
                    backgroundImage: `url("${feature.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center 50%",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Left Carousel */}
          <div
            style={{
              position: "absolute",
              overflow: "hidden",
              width: "60vw",
              height: "80vh",
              transformOrigin: "right center",
              transform: "rotateY(100deg)",
              top: 0,
              bottom: 0,
              right: "calc(100%)",
            }}
          >
            <div
              ref={leftRef}
              style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",
                height: "100%",
                transition: "all 0.5s ease-out",
                transform: "translateX(0%)",
              }}
            >
              {FEATURES.map((feature, i) => (
                <div
                  key={i}
                  style={{
                    flexShrink: 0,
                    width: "100%",
                    height: "100%",
                    backgroundImage: `url("${feature.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center 50%",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right Carousel */}
          <div
            style={{
              position: "absolute",
              overflow: "hidden",
              width: "60vw",
              height: "80vh",
              transformOrigin: "left center",
              transform: "rotateY(-100deg)",
              top: 0,
              bottom: 0,
              left: "calc(100%)",
            }}
          >
            <div
              ref={rightRef}
              style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",
                height: "100%",
                transition: "all 0.5s ease-out",
                transform: "translateX(-200%)",
              }}
            >
              {FEATURES.map((feature, i) => (
                <div
                  key={i}
                  style={{
                    flexShrink: 0,
                    width: "100%",
                    height: "100%",
                    backgroundImage: `url("${feature.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center 50%",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Debug Percent */}
      <p
        style={{
          position: "absolute",
          top: "2vh",
          textAlign: "center",
          width: "100%",
          fontSize: "1.10em",
          fontFamily: "sans-serif",
          letterSpacing: "0.1em",
          fontWeight: 200,
          margin: 0,
          marginTop: "10px",
          color: "#fafafaee",
        }}
      >
        {percent}
      </p>

      {/* Feature Info */}
      <motion.div
        key={currentSlide}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: "absolute",
          bottom: "15vh",
          width: "100%",
          textAlign: "center",
          padding: "0 2rem",
          zIndex: 10,
        }}
      >
        <h3
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            fontWeight: 700,
            color: "var(--accent-color)",
            marginBottom: "1rem",
          }}
        >
          {FEATURES[currentSlide]?.title}
        </h3>
        <p
          style={{
            fontSize: "1rem",
            lineHeight: 1.7,
            maxWidth: "40rem",
            margin: "0 auto",
            opacity: 0.8,
          }}
        >
          {FEATURES[currentSlide]?.description}
        </p>
      </motion.div>

      {/* Instruction */}
      <p
        style={{
          position: "absolute",
          bottom: "2vh",
          width: "100%",
          textAlign: "center",
          fontSize: "1.10em",
          fontFamily: "sans-serif",
          letterSpacing: "0.1em",
          fontWeight: 200,
          margin: 0,
          color: "#fafafaee",
        }}
      >
        <br />
        Move your mouse horizontally
      </p>
    </section>
  );
}
