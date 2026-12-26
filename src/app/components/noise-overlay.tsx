import { useEffect, useRef } from "react";

export function NoiseOverlay() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const offsets = [
      "translate(0, 0)",
      "translate(-2%, -3%)",
      "translate(-4%, 2%)",
      "translate(2%, -4%)",
      "translate(-2%, 5%)",
      "translate(-4%, 2%)",
      "translate(3%, 0)",
      "translate(0, 3%)",
      "translate(-3%, 0)",
      "translate(2%, 2%)",
      "translate(1%, 0)",
    ];
    let interval: ReturnType<typeof setInterval>;
    interval = setInterval(() => {
      if (ref.current) {
        ref.current.style.transform = offsets[frame % offsets.length];
      }
      frame++;
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        top: "-50%",
        left: "-50%",
        width: "200%",
        height: "200%",
        backgroundImage:
          'url("http://assets.iceable.com/img/noise-transparent.png")',
        backgroundRepeat: "repeat",
        backgroundSize: "300px 300px",
        opacity: 0.9,
        zIndex: 100,
        pointerEvents: "none",
        willChange: "transform",
      }}
    />
  );
}
