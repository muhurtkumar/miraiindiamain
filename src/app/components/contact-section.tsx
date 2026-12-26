import { useState } from "react";
import { motion } from "motion/react";

export function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "" });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const apiEndpoint = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api/contact";

    try {
      const res = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          userAgent: navigator.userAgent
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Submissions limited to prevent spam. Please try again later.");
      }
    } catch (err) {
      console.warn("Express backend dispatch warning, attempting direct fallback:", err);
      const fallbackUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
      if (fallbackUrl) {
        await fetch(fallbackUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formState, userAgent: navigator.userAgent }),
        }).catch(() => {});
      }
    } finally {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormState({ name: "", email: "", phone: "", message: "" });
      }, 5000);
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "8rem 2rem",
        backgroundColor: "#070c1a",
        color: "#f5f5f0",
        position: "relative",
        zIndex: 2,
        borderTop: "2px solid rgba(255, 255, 255, 0.15)",
        fontFamily: "'PP Neue Montreal', Inter, system-ui, sans-serif"
      }}
    >
      {/* Background Subtle Grid Effect */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none"
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 3 }}>
        {/* Editorial Header */}
        <div style={{ marginBottom: "4rem", borderBottom: "1px solid rgba(255, 255, 255, 0.15)", paddingBottom: "2rem" }}>
          <span style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.25em", color: "#64b5f6", fontWeight: 700, display: "block", marginBottom: "0.75rem" }}>
            05 // ARCHITECTURAL CONSULTATION & INQUIRIES
          </span>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, letterSpacing: "-0.03em", color: "#ffffff", margin: 0, textTransform: "uppercase", lineHeight: 1 }}>
            Start Your Project
          </h2>
        </div>

        <div
          className="contact-grid-container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "4rem",
            alignItems: "start",
          }}
        >
          {/* Left Column - Information & Quick Contacts */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3
              style={{
                fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                marginBottom: "1.75rem",
                color: "#ffffff",
              }}
            >
              Let's build<br />
              something<br />
              <span style={{ color: "#64b5f6", textDecoration: "underline", textDecorationColor: "rgba(100, 181, 246, 0.4)", textUnderlineOffset: "8px" }}>
                extraordinary.
              </span>
            </h3>

            <p
              style={{
                fontSize: "1.1rem",
                lineHeight: 1.65,
                marginBottom: "3rem",
                color: "#cbd5e1",
                fontWeight: 500,
                maxWidth: "500px"
              }}
            >
              Ready to elevate your architectural vision? Connect with our specialist team for engineering consultations, technical CAD drawings, and bespoke quotation.
            </p>

            {/* Direct Lines & HQ Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem", borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: "2rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1.5rem" }}>
                <div>
                  <span style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.15em", color: "#64b5f6", display: "block", marginBottom: "0.5rem" }}>
                    DIRECT LINE
                  </span>
                  <a href="tel:+916306178578" style={{ fontSize: "1.2rem", fontWeight: 700, color: "#ffffff", textDecoration: "none", display: "block", transition: "color 0.2s ease" }} onMouseOver={(e) => e.currentTarget.style.color = "#64b5f6"} onMouseOut={(e) => e.currentTarget.style.color = "#ffffff"}>
                    +91 6306178578
                  </a>
                </div>
                <div>
                  <span style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.15em", color: "#64b5f6", display: "block", marginBottom: "0.5rem" }}>
                    EMAIL SUPPORT
                  </span>
                  <a href="mailto:Info@miraiiindia.com" style={{ fontSize: "1.1rem", fontWeight: 700, color: "#ffffff", textDecoration: "none", display: "block", wordBreak: "break-all", transition: "color 0.2s ease" }} onMouseOver={(e) => e.currentTarget.style.color = "#64b5f6"} onMouseOut={(e) => e.currentTarget.style.color = "#ffffff"}>
                    Info@miraiiindia.com
                  </a>
                </div>
              </div>

              <div style={{ backgroundColor: "rgba(19, 28, 56, 0.6)", border: "1px solid rgba(255, 255, 255, 0.1)", padding: "1.25rem", borderRadius: "4px" }}>
                <span style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.15em", color: "#64b5f6", display: "block", marginBottom: "0.4rem" }}>
                  CORPORATE SHOWROOM
                </span>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.5 }}>
                  Miraii Architectural Systems, Industrial & Commercial Glazing Hub, India.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Architectural Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <form
              onSubmit={handleSubmit}
              style={{
                backgroundColor: "#0d162d",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                padding: "3rem 2.5rem",
                boxShadow: "12px 12px 0 rgba(0, 0, 0, 0.5)",
                display: "flex",
                flexDirection: "column",
                gap: "1.75rem",
                position: "relative",
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                  <div style={{ width: "50px", height: "50px", borderRadius: "50%", background: "#64b5f6", color: "#070c1a", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem auto", fontSize: "1.5rem", fontWeight: 900 }}>
                    ✓
                  </div>
                  <h4 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.5rem" }}>
                    Inquiry Received
                  </h4>
                  <p style={{ color: "#94a3b8", fontSize: "0.95rem" }}>
                    Thank you. Our architectural engineering team will review your specifications and contact you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <label 
                      htmlFor="name" 
                      style={{ 
                        display: "block", 
                        fontSize: "0.72rem", 
                        fontWeight: 800, 
                        textTransform: "uppercase", 
                        letterSpacing: "0.15em", 
                        marginBottom: "0.6rem",
                        color: focusedField === "name" ? "#64b5f6" : "#94a3b8",
                        transition: "color 0.3s ease"
                      }}
                    >
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="e.g. Ar. Vikramaditya Sharma"
                      value={formState.name}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "1rem 1.25rem",
                        border: "2px solid",
                        borderColor: focusedField === "name" ? "#64b5f6" : "rgba(255,255,255,0.15)",
                        backgroundColor: "#070c1a",
                        color: "#ffffff",
                        fontSize: "0.95rem",
                        fontFamily: "inherit",
                        outline: "none",
                        boxShadow: focusedField === "name" ? "4px 4px 0 rgba(100, 181, 246, 0.25)" : "none",
                        transition: "all 0.3s ease",
                      }}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
                    <div>
                      <label 
                        htmlFor="email" 
                        style={{ 
                          display: "block", 
                          fontSize: "0.72rem", 
                          fontWeight: 800, 
                          textTransform: "uppercase", 
                          letterSpacing: "0.15em", 
                          marginBottom: "0.6rem",
                          color: focusedField === "email" ? "#64b5f6" : "#94a3b8",
                          transition: "color 0.3s ease"
                        }}
                      >
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        placeholder="name@firm.com"
                        value={formState.email}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "1rem 1.25rem",
                          border: "2px solid",
                          borderColor: focusedField === "email" ? "#64b5f6" : "rgba(255,255,255,0.15)",
                          backgroundColor: "#070c1a",
                          color: "#ffffff",
                          fontSize: "0.95rem",
                          fontFamily: "inherit",
                          outline: "none",
                          boxShadow: focusedField === "email" ? "4px 4px 0 rgba(100, 181, 246, 0.25)" : "none",
                          transition: "all 0.3s ease",
                        }}
                      />
                    </div>

                    <div>
                      <label 
                        htmlFor="phone" 
                        style={{ 
                          display: "block", 
                          fontSize: "0.72rem", 
                          fontWeight: 800, 
                          textTransform: "uppercase", 
                          letterSpacing: "0.15em", 
                          marginBottom: "0.6rem",
                          color: focusedField === "phone" ? "#64b5f6" : "#94a3b8",
                          transition: "color 0.3s ease"
                        }}
                      >
                        PHONE NUMBER
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        placeholder="+91 Mobile or Office"
                        value={formState.phone}
                        onFocus={() => setFocusedField("phone")}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "1rem 1.25rem",
                          border: "2px solid",
                          borderColor: focusedField === "phone" ? "#64b5f6" : "rgba(255,255,255,0.15)",
                          backgroundColor: "#070c1a",
                          color: "#ffffff",
                          fontSize: "0.95rem",
                          fontFamily: "inherit",
                          outline: "none",
                          boxShadow: focusedField === "phone" ? "4px 4px 0 rgba(100, 181, 246, 0.25)" : "none",
                          transition: "all 0.3s ease",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label 
                      htmlFor="message" 
                      style={{ 
                        display: "block", 
                        fontSize: "0.72rem", 
                        fontWeight: 800, 
                        textTransform: "uppercase", 
                        letterSpacing: "0.15em", 
                        marginBottom: "0.6rem",
                        color: focusedField === "message" ? "#64b5f6" : "#94a3b8",
                        transition: "color 0.3s ease"
                      }}
                    >
                      PROJECT DETAILS & SPECIFICATIONS *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Outline your architectural scope, preferred profile systems, or project location..."
                      value={formState.message}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "1rem 1.25rem",
                        border: "2px solid",
                        borderColor: focusedField === "message" ? "#64b5f6" : "rgba(255,255,255,0.15)",
                        backgroundColor: "#070c1a",
                        color: "#ffffff",
                        fontSize: "0.95rem",
                        fontFamily: "inherit",
                        outline: "none",
                        resize: "vertical",
                        boxShadow: focusedField === "message" ? "4px 4px 0 rgba(100, 181, 246, 0.25)" : "none",
                        transition: "all 0.3s ease",
                      }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.02, backgroundColor: "#ffffff", color: "#070c1a" }}
                    whileTap={{ scale: loading ? 1 : 0.97 }}
                    style={{
                      backgroundColor: loading ? "rgba(100, 181, 246, 0.5)" : "#64b5f6",
                      color: "#070c1a",
                      padding: "1.1rem 2.5rem",
                      border: "none",
                      fontSize: "0.88rem",
                      fontWeight: 900,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      cursor: loading ? "wait" : "pointer",
                      marginTop: "0.5rem",
                      boxShadow: "6px 6px 0 rgba(255,255,255,0.2)",
                      transition: "all 0.25s ease",
                      alignSelf: "stretch",
                      textAlign: "center"
                    }}
                  >
                    {loading ? "TRANSMITTING TO INVENTORY..." : "Send Message →"}
                  </motion.button>
                </>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
