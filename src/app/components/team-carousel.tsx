import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Mr Abhishek Tiwari",
    role: "Director",
    image: "https://shrishyamggroup.com/images/Team/Leader1.png",
  },
  {
    name: "Mr Shivanand Shukla",
    role: "Vice President (Marketing & Sales)",
    image: "https://shrishyamggroup.com/images/Team/Leader2.png",
  },
  {
    name: "Mr Abhinav Tiwari",
    role: "Sales Head",
    image: "https://shrishyamggroup.com/images/Team/Leader4.png",
  },
];

export function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const updateCarousel = (newIndex: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((newIndex + TEAM_MEMBERS.length) % TEAM_MEMBERS.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const getCardPosition = (index: number) => {
    const total = TEAM_MEMBERS.length;
    const diff = index - currentIndex;
    let offset = ((diff % total) + total) % total;
    if (offset > total / 2) {
      offset -= total;
    }

    if (offset === 0) return "center";
    if (offset === 1) return "right-1";
    if (offset === 2) return "right-2";
    if (offset === -1) return "left-1";
    if (offset === -2) return "left-2";
    return "hidden";
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") updateCarousel(currentIndex - 1);
      if (e.key === "ArrowRight") updateCarousel(currentIndex + 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      updateCarousel(currentIndex + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, isAnimating]);

  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  return (
    <div style={{ width: "100%", position: "relative", overflow: "hidden", padding: isMobile ? "2rem 0" : "0" }}>
      {/* Title */}
      <h1
        style={{
          fontSize: isMobile ? "clamp(2.5rem, 8vw, 4rem)" : "clamp(4rem, 7.5vw, 7.5rem)",
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
          textAlign: "center",
          marginBottom: isMobile ? "2rem" : "5rem",
          background: "linear-gradient(to bottom, rgba(58, 58, 56, 0.35) 30%, rgba(255, 255, 255, 0) 76%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          fontFamily: "'Arial Black', 'Arial Bold', Arial, sans-serif",
        }}
      >
        Our Team
      </h1>

      {/* Carousel Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          height: isMobile ? "320px" : "450px",
          position: "relative",
          perspective: isMobile ? "600px" : "1000px",
          margin: "0 auto",
        }}
      >
        {/* Cards */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            transformStyle: "preserve-3d",
          }}
        >
          {TEAM_MEMBERS.map((member, index) => {
            const position = getCardPosition(index);
            return (
              <Card
                key={index}
                member={member}
                position={position}
                onClick={() => updateCarousel(index)}
              />
            );
          })}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => updateCarousel(currentIndex - 1)}
          style={{
            position: "absolute",
            top: "50%",
            left: isMobile ? "5px" : "20px",
            transform: "translateY(-50%)",
            background: "rgba(58, 58, 56, 0.6)",
            color: "white",
            width: isMobile ? "32px" : "40px",
            height: isMobile ? "32px" : "40px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 20,
            fontSize: isMobile ? "1.2rem" : "1.5rem",
            border: "none",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(0, 0, 0, 0.8)";
            e.currentTarget.style.transform = "translateY(-50%) scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(58, 58, 56, 0.6)";
            e.currentTarget.style.transform = "translateY(-50%)";
          }}
        >
          ‹
        </button>
        <button
          onClick={() => updateCarousel(currentIndex + 1)}
          style={{
            position: "absolute",
            top: "50%",
            right: isMobile ? "5px" : "20px",
            transform: "translateY(-50%)",
            background: "rgba(58, 58, 56, 0.6)",
            color: "white",
            width: isMobile ? "32px" : "40px",
            height: isMobile ? "32px" : "40px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 20,
            fontSize: isMobile ? "1.2rem" : "1.5rem",
            border: "none",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(0, 0, 0, 0.8)";
            e.currentTarget.style.transform = "translateY(-50%) scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(58, 58, 56, 0.6)";
            e.currentTarget.style.transform = "translateY(-50%)";
          }}
        >
          ›
        </button>
      </div>

      {/* Member Info */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          style={{
            textAlign: "center",
            marginTop: isMobile ? "15px" : "20px",
          }}
        >
          <h2
            style={{
              color: "var(--offblack)",
              fontSize: "clamp(1.4rem, 4vw, 2.5rem)",
              fontWeight: 700,
              marginBottom: "10px",
              position: "relative",
              display: "inline-block",
            }}
          >
            <span
              style={{
                position: "absolute",
                left: isMobile ? "-35px" : "-50px",
                top: "50%",
                width: isMobile ? "25px" : "40px",
                height: "2px",
                background: "var(--accent-color)",
              }}
            />
            {TEAM_MEMBERS[currentIndex].name}
            <span
              style={{
                position: "absolute",
                right: isMobile ? "-35px" : "-50px",
                top: "50%",
                width: isMobile ? "25px" : "40px",
                height: "2px",
                background: "var(--accent-color)",
              }}
            />
          </h2>
          <p
            style={{
              color: "#848696",
              fontSize: "clamp(0.9rem, 2.5vw, 1.3rem)",
              fontWeight: 500,
              opacity: 0.8,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              padding: "5px 0",
              marginTop: "5px",
            }}
          >
            {TEAM_MEMBERS[currentIndex].role}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Dots Indicator - Small Scaled Circular Dots */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: isMobile ? "6px" : "8px",
          marginTop: isMobile ? "12px" : "30px",
          marginBottom: isMobile ? "8px" : "0",
        }}
      >
        {TEAM_MEMBERS.map((_, index) => (
          <button
            key={index}
            className="team-dot-btn"
            onClick={() => updateCarousel(index)}
            style={{
              width: isMobile ? "8px" : "10px",
              height: isMobile ? "8px" : "10px",
              minHeight: "0px",
              minWidth: "0px",
              borderRadius: "50%",
              backgroundColor: index === currentIndex ? "var(--accent-color, #3b6998)" : "rgba(58, 58, 56, 0.25)",
              cursor: "pointer",
              transition: "all 0.25s ease",
              border: "none",
              padding: 0,
              display: "inline-block",
              boxSizing: "border-box"
            }}
          />
        ))}
      </div>
    </div>
  );
}

interface CardProps {
  member: TeamMember;
  position: string;
  onClick: () => void;
}

function Card({ member, position, onClick }: CardProps) {
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  const getTransform = () => {
    if (isMobile) {
      switch (position) {
        case "center":
          return "scale(1) translateZ(0)";
        case "left-1":
          return "translateX(-110px) scale(0.72) translateZ(-80px)";
        case "left-2":
          return "translateX(-200px) scale(0.6) translateZ(-200px)";
        case "right-1":
          return "translateX(110px) scale(0.72) translateZ(-80px)";
        case "right-2":
          return "translateX(200px) scale(0.6) translateZ(-200px)";
        default:
          return "scale(0.6)";
      }
    }

    switch (position) {
      case "center":
        return "scale(1.1) translateZ(0)";
      case "left-1":
        return "translateX(-200px) scale(0.9) translateZ(-100px)";
      case "left-2":
        return "translateX(-400px) scale(0.8) translateZ(-300px)";
      case "right-1":
        return "translateX(200px) scale(0.9) translateZ(-100px)";
      case "right-2":
        return "translateX(400px) scale(0.8) translateZ(-300px)";
      default:
        return "scale(0.8)";
    }
  };

  const getZIndex = () => {
    switch (position) {
      case "center":
        return 10;
      case "left-1":
      case "right-1":
        return 5;
      default:
        return 1;
    }
  };

  return (
    <div
      onClick={onClick}
      style={{
        position: "absolute",
        width: isMobile ? "200px" : "280px",
        height: isMobile ? "270px" : "380px",
        background: "white",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
        transition: "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        cursor: "pointer",
        transform: getTransform(),
        zIndex: getZIndex(),
        opacity: position === "hidden" ? 0 : position === "center" ? 1 : position.includes("1") ? 0.75 : 0.4,
        pointerEvents: position === "hidden" ? "none" : "auto",
      }}
    >
      <img
        src={member.image}
        alt={member.name}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          filter: position === "center" ? "none" : "grayscale(100%)",
        }}
      />
    </div>
  );
}
