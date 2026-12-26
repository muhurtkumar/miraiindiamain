import { motion } from "motion/react";
import { PosterCarousel3D } from "./poster-carousel-3d";

const vpBlur = {
  hidden: { y: 80, opacity: 0, filter: "blur(5px)" },
  visible: { y: 0, opacity: 1, filter: "blur(0px)" },
};
const vpScale = {
  hidden: { scale: 0, opacity: 0, filter: "blur(8px)" },
  visible: { scale: 1, opacity: 1, filter: "blur(0px)" },
};

const TEXTURE_URL =
  "https://cdn.cosmos.so/00c1aedd-73e6-4e74-a278-2252a626bbff?format=jpeg";

const ABOUT_IMG =
  "https://media.istockphoto.com/id/1299954175/it/foto/villa-cubica-moderna.jpg?s=612x612&w=0&k=20&c=DhGhb3c1E3DW_fbrWJ_R_Zh0Lbwu6syFeRLsKlZ9no8=";

// Product images for 3D carousel
const PRODUCT_IMAGES = [
  "https://media.istockphoto.com/id/949299844/it/foto/vista-prospettica-dellesterno-delledificio-contemporaneo.jpg?s=612x612&w=0&k=20&c=_DR1aRHuTEV3EYBJo1ZXq1pF4SgwB9EVWQLaBj4sC5g=",
  "https://media.istockphoto.com/id/1150545984/it/foto/palazzo-moderno-di-lusso-con-piscina.jpg?s=612x612&w=0&k=20&c=Pbrai_VGc9tUviMCF1UaBErdS1YGyIVWsD29jzMZwTY=",
  "https://media.istockphoto.com/id/1214351345/it/foto/guardando-direttamente-lo-skyline-del-quartiere-finanziario-nel-centro-di-londra-immagine-di.jpg?s=612x612&w=0&k=20&c=oNNbPzPvcQ-4RA6AeatNIxHQIafBiXmDRtUUY0Ska-I=",
  "https://media.istockphoto.com/id/904390980/it/foto/foto-di-architettura-contemporanea-astratta.jpg?s=612x612&w=0&k=20&c=_P4Wmx5nq5MeDuimpNklKCBlrLovmCyd9lfiMKeJZDs=",
  "https://media.istockphoto.com/id/130408311/it/foto/piscina-allesterno-della-casa-moderna-al-crepuscolo.jpg?s=612x612&w=0&k=20&c=ZoVjx7uDjoHKmpM1ayW6UR1SQOoYh_xx-QMG_qeOYs0=",
  "https://media.istockphoto.com/id/926689776/it/foto/vista-ad-angolo-basso-dei-grattacieli-di-new-york.jpg?s=612x612&w=0&k=20&c=DmEB0Ty7ZwDnBoU5SuA8FNevOp4G1UcECw5aS4vA9A8=",
  "https://media.istockphoto.com/id/1299954175/it/foto/villa-cubica-moderna.jpg?s=612x612&w=0&k=20&c=DhGhb3c1E3DW_fbrWJ_R_Zh0Lbwu6syFeRLsKlZ9no8=",
  "https://media.istockphoto.com/id/1191376167/it/foto/villa-dellisola.jpg?s=612x612&w=0&k=20&c=PKslWo4FdbjinohKQlK_oWL34jqAsnzMTdy2bxEAf-I=",
  "https://media.istockphoto.com/id/184316397/it/foto/londra-edifici-aziendali.jpg?s=612x612&w=0&k=20&c=XqrRxEPzFnwRFk7PQrCiu9-FPfCTPyMe5BKKaxYXCs8=",
  "https://media.istockphoto.com/id/184619832/it/foto/distretto-finanziario-al-crepuscolo-londra.jpg?s=612x612&w=0&k=20&c=RAThrJOBY6vhlT6-kQpu9-9jLEzWToYfdw46S8B0Mu0=",
];

export function AboutSection() {
  return (
    <section
      id="about"
      style={{
        position: "relative",
        minHeight: "200vh",
        zIndex: 2,
      }}
    >
      {/* Sticky Container */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ scale: 0.9, borderRadius: "24px", y: 100 }}
          whileInView={{ scale: 1, borderRadius: "0px", y: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            backgroundColor: "var(--offwhite)",
            position: "relative",
            boxShadow: "0 -20px 60px rgba(0, 0, 0, 0.3)",
            transformOrigin: "bottom center",
          }}
        >
          <div
            style={{
              width: "100%",
              padding: "0 4rem",
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gap: "3rem",
              alignItems: "center",
            }}
          >
            {/* Left Side - Text Content */}
            <div style={{ gridColumn: "span 6" }}>
              <motion.div
                variants={vpBlur}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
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
                  About Miraii India
                </p>
                <h2
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3.5rem)",
                    fontWeight: 700,
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    marginBottom: "3rem",
                  }}
                >
                  We don't just manufacture windows. We engineer the{" "}
                  <span style={{ color: "var(--accent-color)" }}>
                    threshold between worlds.
                  </span>
                </h2>

                <p
                  style={{
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.25em",
                    color: "var(--accent-color)",
                    marginBottom: "2rem",
                    fontWeight: 700,
                  }}
                >
                  Est. 2012 — New Delhi
                </p>

                <p
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    fontWeight: 400,
                    marginBottom: "1.5rem",
                  }}
                >
                  Miraii India stands at the forefront of India's fenestration
                  revolution. As the country's fastest-growing manufacturer of
                  premium UPVC and System Aluminium windows and doors, we serve
                  architects, developers, and homeowners who refuse to
                  compromise on quality.
                </p>

                <p
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    fontWeight: 400,
                    marginBottom: "1.5rem",
                  }}
                >
                  Every system we build undergoes rigorous testing against
                  India's diverse climate conditions — from coastal salt spray
                  to desert heat, from monsoon rains to Himalayan cold. Our
                  products don't just meet international standards; they exceed
                  them.
                </p>

                <p
                  style={{
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    fontWeight: 400,
                    opacity: 0.7,
                    marginBottom: "3rem",
                  }}
                >
                  With over 10,000 installations across 200+ cities, Miraii has
                  become synonymous with trust, precision, and the quiet
                  confidence that comes from building things that last.
                </p>

                {/* Stats row */}
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  style={{
                    display: "flex",
                    gap: "3rem",
                    borderTop: "1px solid rgba(58,58,56,0.15)",
                    paddingTop: "2rem",
                  }}
                >
                  {[
                    { num: "10K+", label: "Installations" },
                    { num: "200+", label: "Cities" },
                    { num: "12", label: "Years" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p
                        style={{
                          fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                          fontWeight: 700,
                          lineHeight: 1,
                          color: "var(--accent-color)",
                        }}
                      >
                        {stat.num}
                      </p>
                      <p
                        style={{
                          fontSize: "0.7rem",
                          textTransform: "uppercase",
                          letterSpacing: "0.15em",
                          opacity: 0.5,
                          marginTop: "0.5rem",
                        }}
                      >
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>

            {/* Right Side - Image */}
            <div style={{ gridColumn: "span 6", position: "relative" }}>
              <motion.div
                variants={vpScale}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
                style={{
                  width: "100%",
                  height: "70vh",
                  overflow: "hidden",
                  transformOrigin: "center",
                  position: "relative",
                  borderRadius: "8px",
                }}
              >
                <img
                  src={ABOUT_IMG}
                  alt="Modern Villa with Miraii Systems"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    position: "relative",
                    zIndex: 1,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundImage: `url("${TEXTURE_URL}")`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    mixBlendMode: "screen",
                    opacity: 0.15,
                    zIndex: 2,
                  }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Additional Content Below */}
      <div style={{ padding: "8rem 2rem", backgroundColor: "var(--offwhite)", position: "relative", zIndex: 3 }}>

        {/* 3D Poster Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{
            marginBottom: "8rem",
            position: "relative",
          }}
        >
          <div
            style={{
              marginBottom: "3rem",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.3em",
                opacity: 0.5,
              }}
            >
              Our Portfolio
            </p>
            <h3
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 700,
                marginTop: "1rem",
                letterSpacing: "-0.02em",
              }}
            >
              Projects That Define Excellence
            </h3>
          </div>
          <PosterCarousel3D images={PRODUCT_IMAGES} autoScroll={true} />
        </motion.div>
      </div>
    </section>
  );
}
