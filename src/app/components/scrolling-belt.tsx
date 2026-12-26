import { motion } from "motion/react";

interface ScrollingBeltProps {
  text: string;
  speed?: number;
}

export function ScrollingBelt({ text, speed = 30 }: ScrollingBeltProps) {
  const repeatedText = Array(20).fill(text).join(" • ");

  return (
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        backgroundColor: "var(--accent-color)",
        padding: "3rem 0",
        position: "relative",
      }}
    >
      <motion.div
        animate={{
          x: [0, -1920],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          fontSize: "clamp(2rem, 5vw, 4rem)",
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
          color: "#e3e3e3ff",
        }}
      >
        {repeatedText}
      </motion.div>
    </div>
  );
}
