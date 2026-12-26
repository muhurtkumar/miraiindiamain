export function MiraiiSVG({ className }: { className?: string }) {
  return (
    <div className={className} style={{ position: "relative", overflow: "hidden" }}>
      <svg
        style={{ width: "100%", height: "auto", display: "block" }}
        viewBox="0 0 520 60"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g>
          {/* MIRAII - in offblack */}
          <g fill="var(--offblack)">
            {/* M */}
            <path d="M0 58V2h8.4l16.8 36h.4L42.4 2h8.4v56h-7V18h-.4L30.2 50h-4.4L12.6 18h-.4l-.2 40H0z" />
            {/* I */}
            <path d="M62 58V2h7.6v56H62z" />
            {/* R */}
            <path d="M82 58V2h18.4c9.2 0 14.8 4.8 14.8 13.2 0 6.4-3.6 11-9.6 12.6l11.2 30.2h-8.4l-10-28.4H89.6V58H82zm7.6-34.4h9.8c5 0 8-2.4 8-7.2s-3-7.2-8-7.2h-9.8v14.4z" />
            {/* A */}
            <path d="M126.4 58l17.2-56h8.8l17.2 56h-8.2l-4-14h-19l-4 14h-8zm14.6-20.4h14.8L149 12.8h-.4l-7.6 24.8z" />
            {/* I */}
            <path d="M178 58V2h7.6v56H178z" />
            {/* I */}
            <path d="M198 58V2h7.6v56H198z" />
          </g>
          {/* INDIA - in accent color (gold) */}
          <g fill="var(--accent-color)">
            {/* I */}
            <path d="M240 58V2h7.6v56H240z" />
            {/* N */}
            <path d="M260 58V2h7.2l22 40h.4V2h7.2v56h-7.2l-22-40h-.4v40H260z" />
            {/* D */}
            <path d="M308 58V2h16c14 0 22.4 8.8 22.4 28s-8.4 28-22.4 28h-16zm7.6-6.4h8c10 0 14.8-7.2 14.8-21.6s-4.8-21.6-14.8-21.6h-8v43.2z" />
            {/* I */}
            <path d="M358 58V2h7.6v56H358z" />
            {/* A */}
            <path d="M376.4 58l17.2-56h8.8l17.2 56h-8.2l-4-14h-19l-4 14h-8zm14.6-20.4h14.8L399 12.8h-.4l-7.6 24.8z" />
          </g>
        </g>
      </svg>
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
  );
}

export function FooterSVG() {
  return (
    <svg
      style={{ width: "100%", height: "auto", display: "block" }}
      viewBox="0 0 420 60"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        {/* MIRAII - in offblack */}
        <g fill="var(--offblack)">
          {/* M */}
          <path d="M0 58V2h8.4l16.8 36h.4L42.4 2h8.4v56h-7V18h-.4L30.2 50h-4.4L12.6 18h-.4l-.2 40H0z" />
          {/* I */}
          <path d="M62 58V2h7.6v56H62z" />
          {/* R */}
          <path d="M82 58V2h18.4c9.2 0 14.8 4.8 14.8 13.2 0 6.4-3.6 11-9.6 12.6l11.2 30.2h-8.4l-10-28.4H89.6V58H82zm7.6-34.4h9.8c5 0 8-2.4 8-7.2s-3-7.2-8-7.2h-9.8v14.4z" />
          {/* A */}
          <path d="M126.4 58l17.2-56h8.8l17.2 56h-8.2l-4-14h-19l-4 14h-8zm14.6-20.4h14.8L149 12.8h-.4l-7.6 24.8z" />
          {/* I */}
          <path d="M178 58V2h7.6v56H178z" />
          {/* I */}
          <path d="M198 58V2h7.6v56H198z" />
        </g>
        {/* INDIA - in accent color */}
        <g fill="var(--accent-color)">
          {/* I */}
          <path d="M240 58V2h7.6v56H240z" />
          {/* N */}
          <path d="M260 58V2h7.2l22 40h.4V2h7.2v56h-7.2l-22-40h-.4v40H260z" />
          {/* D */}
          <path d="M308 58V2h16c14 0 22.4 8.8 22.4 28s-8.4 28-22.4 28h-16zm7.6-6.4h8c10 0 14.8-7.2 14.8-21.6s-4.8-21.6-14.8-21.6h-8v43.2z" />
          {/* I */}
          <path d="M358 58V2h7.6v56H358z" />
          {/* A */}
          <path d="M376.4 58l17.2-56h8.8l17.2 56h-8.2l-4-14h-19l-4 14h-8zm14.6-20.4h14.8L399 12.8h-.4l-7.6 24.8z" />
        </g>
      </g>
    </svg>
  );
}
