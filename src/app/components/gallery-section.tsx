import { motion } from "motion/react";
import { type CSSProperties } from "react";

export interface GalleryProject {
  id: string;
  title: string;
  category: "RESIDENTIAL VILLAS" | "COMMERCIAL FACADES" | "ATRIUMS & SKYLIGHTS" | "SPECIALTY SYSTEMS";
  location: string;
  img: string;
  aspectRatio: string;
  specCode: string;
  description: string;
}

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "proj-1",
    title: "The Skycrest Penthouse Facade",
    category: "RESIDENTIAL VILLAS",
    location: "Bandra West, Mumbai",
    img: "https://media.istockphoto.com/id/1150545984/it/foto/palazzo-moderno-di-lusso-con-piscina.jpg?s=612x612&w=0&k=20&c=Pbrai_VGc9tUviMCF1UaBErdS1YGyIVWsD29jzMZwTY=",
    aspectRatio: "3/4",
    specCode: "MI054 88mm Multi-Track",
    description: "Floor-to-ceiling panoramic uPVC sliding systems engineered to withstand coastal wind loads up to 2500 Pa with zero water infiltration."
  },
  {
    id: "proj-2",
    title: "Minimalist Villa Sliding Monorail",
    category: "RESIDENTIAL VILLAS",
    location: "Jubilee Hills, Hyderabad",
    img: "https://media.istockphoto.com/id/1299954175/it/foto/villa-cubica-moderna.jpg?s=612x612&w=0&k=20&c=DhGhb3c1E3DW_fbrWJ_R_Zh0Lbwu6syFeRLsKlZ9no8=",
    aspectRatio: "4/3",
    specCode: "MI001 / MI006 Casement",
    description: "Custom architectural monorail sliders featuring concealed drainage channels and flush floor transitions for seamless indoor-outdoor living."
  },
  {
    id: "proj-3",
    title: "Corporate Atrium & Motorized Enclosure",
    category: "ATRIUMS & SKYLIGHTS",
    location: "Whitefield, Bengaluru",
    img: "https://media.istockphoto.com/id/130408311/it/foto/piscina-allesterno-della-casa-moderna-al-crepuscolo.jpg?s=612x612&w=0&k=20&c=ZoVjx7uDjoHKmpM1ayW6UR1SQOoYh_xx-QMG_qeOYs0=",
    aspectRatio: "1/1",
    specCode: "Retractable Climate System",
    description: "Automated structural glass roof structure integrated with rain and wind sensors, maintaining optimal natural illumination and thermal efficiency."
  },
  {
    id: "proj-4",
    title: "Zero-Post Corner Glazing Villa",
    category: "RESIDENTIAL VILLAS",
    location: "DLF Phase 5, Gurugram",
    img: "https://media.istockphoto.com/id/949299844/it/foto/vista-prospettica-dellesterno-delledificio-contemporaneo.jpg?s=612x612&w=0&k=20&c=_DR1aRHuTEV3EYBJo1ZXq1pF4SgwB9EVWQLaBj4sC5g=",
    aspectRatio: "4/5",
    specCode: "MI-AL Corner Glass",
    description: "Structural silicone-jointed 90-degree corner glazing without vertical support columns, delivering unobstructed 270-degree landscape vistas."
  },
  {
    id: "proj-5",
    title: "Alibaug Coastal Infinity Residence",
    category: "RESIDENTIAL VILLAS",
    location: "Alibaug, Maharashtra",
    img: "https://media.istockphoto.com/id/904390980/it/foto/foto-di-architettura-contemporanea-astratta.jpg?s=612x612&w=0&k=20&c=_P4Wmx5nq5MeDuimpNklKCBlrLovmCyd9lfiMKeJZDs=",
    aspectRatio: "16/9",
    specCode: "MI051 Marine Anodized",
    description: "High UV anti-weathering uPVC window profiles specifically formulated to resist saline atmospheric corrosion in beachfront environments."
  },
  {
    id: "proj-6",
    title: "Aerocity Glass Curtain Wall Tower",
    category: "COMMERCIAL FACADES",
    location: "Aerocity, New Delhi",
    img: "https://media.istockphoto.com/id/1214351345/it/foto/guardando-direttamente-lo-skyline-del-quartiere-finanziario-nel-centro-di-londra-immagine-di.jpg?s=612x612&w=0&k=20&c=oNNbPzPvcQ-4RA6AeatNIxHQIafBiXmDRtUUY0Ska-I=",
    aspectRatio: "3/4",
    specCode: "Unitized Curtain Wall",
    description: "Unitized structural facade panels with double-silver Low-E solar control glazing, achieving outstanding energy efficiency and LEED Gold rating."
  },
  {
    id: "proj-7",
    title: "Koregaon Park Retractable Pool Roof",
    category: "ATRIUMS & SKYLIGHTS",
    location: "Koregaon Park, Pune",
    img: "https://media.istockphoto.com/id/130408311/it/foto/piscina-allesterno-della-casa-moderna-al-crepuscolo.jpg?s=612x612&w=0&k=20&c=ZoVjx7uDjoHKmpM1ayW6UR1SQOoYh_xx-QMG_qeOYs0=",
    aspectRatio: "4/3",
    specCode: "Telescopic Atrium Roof",
    description: "Telescopic motorized glass enclosure allowing 80% open-air exposure during winter months and sealed air-conditioned luxury during monsoon."
  },
  {
    id: "proj-8",
    title: "Edelweiss 88 Triple Track Bi-Fold Suite",
    category: "SPECIALTY SYSTEMS",
    location: "Assagao, Goa",
    img: "https://media.istockphoto.com/id/1150545984/it/foto/palazzo-moderno-di-lusso-con-piscina.jpg?s=612x612&w=0&k=20&c=Pbrai_VGc9tUviMCF1UaBErdS1YGyIVWsD29jzMZwTY=",
    aspectRatio: "1/1",
    specCode: "Edelweiss 88 Bi-Fold",
    description: "Heavy-duty top-hung folding door system capable of spanning 10 meters with smooth finger-touch operation and stainless steel hardware."
  },
  {
    id: "proj-9",
    title: "Tech Park Unitized Facade System",
    category: "COMMERCIAL FACADES",
    location: "HITEC City, Hyderabad",
    img: "https://media.istockphoto.com/id/904390980/it/foto/foto-di-architettura-contemporanea-astratta.jpg?s=612x612&w=0&k=20&c=_P4Wmx5nq5MeDuimpNklKCBlrLovmCyd9lfiMKeJZDs=",
    aspectRatio: "4/5",
    specCode: "Stick-Built Facade",
    description: "Precision engineered structural mullions and transoms supporting triple-glazed acoustic panels for superior urban noise dampening."
  },
  {
    id: "proj-10",
    title: "Himalayan Retreat Tilt & Turn Casement",
    category: "RESIDENTIAL VILLAS",
    location: "Shimla, Himachal Pradesh",
    img: "https://media.istockphoto.com/id/949299844/it/foto/vista-prospettica-dellesterno-delledificio-contemporaneo.jpg?s=612x612&w=0&k=20&c=_DR1aRHuTEV3EYBJo1ZXq1pF4SgwB9EVWQLaBj4sC5g=",
    aspectRatio: "3/4",
    specCode: "MI006 Euro Tilt-Turn",
    description: "Dual-action European tilt-and-turn fenestration providing secure top-ventilation and full inward swing for effortless cleaning at high altitudes."
  },
  {
    id: "proj-11",
    title: "Luxury Hotel Revolving Entrance",
    category: "COMMERCIAL FACADES",
    location: "Nariman Point, Mumbai",
    img: "https://media.istockphoto.com/id/1214351345/it/foto/guardando-direttamente-lo-skyline-del-quartiere-finanziario-nel-centro-di-londra-immagine-di.jpg?s=612x612&w=0&k=20&c=oNNbPzPvcQ-4RA6AeatNIxHQIafBiXmDRtUUY0Ska-I=",
    aspectRatio: "16/9",
    specCode: "Commercial Revolving Suite",
    description: "Radar-activated automated architectural revolving glass door engineered for high pedestrian traffic and climate barrier preservation."
  },
  {
    id: "proj-12",
    title: "Telescopic Concealed Pocket Sliders",
    category: "SPECIALTY SYSTEMS",
    location: "Vasant Vihar, New Delhi",
    img: "https://media.istockphoto.com/id/1299954175/it/foto/villa-cubica-moderna.jpg?s=612x612&w=0&k=20&c=DhGhb3c1E3DW_fbrWJ_R_Zh0Lbwu6syFeRLsKlZ9no8=",
    aspectRatio: "4/3",
    specCode: "MI067 Pocket Slider",
    description: "Multi-panel glass doors that slide completely into architectural cavity walls, turning expansive living rooms into open garden pavilions."
  },
  {
    id: "proj-13",
    title: "Botanical Conservatory Glass Dome",
    category: "ATRIUMS & SKYLIGHTS",
    location: "Ooty, Tamil Nadu",
    img: "https://media.istockphoto.com/id/130408311/it/foto/piscina-allesterno-della-casa-moderna-al-crepuscolo.jpg?s=612x612&w=0&k=20&c=ZoVjx7uDjoHKmpM1ayW6UR1SQOoYh_xx-QMG_qeOYs0=",
    aspectRatio: "3/4",
    specCode: "Custom Skylight Dome",
    description: "Curved thermally broken aluminum rafters with self-cleaning hydrophobic safety glass, engineered for extreme weather resilience."
  },
  {
    id: "proj-14",
    title: "Skyline Commercial Stick-Built Curtain Wall",
    category: "COMMERCIAL FACADES",
    location: "BKC, Mumbai",
    img: "https://media.istockphoto.com/id/904390980/it/foto/foto-di-architettura-contemporanea-astratta.jpg?s=612x612&w=0&k=20&c=_P4Wmx5nq5MeDuimpNklKCBlrLovmCyd9lfiMKeJZDs=",
    aspectRatio: "1/1",
    specCode: "Sky Tower Facade",
    description: "Architectural stick-built curtain wall with integrated LED lighting channels and motorized smoke extraction window actuators."
  },
  {
    id: "proj-15",
    title: "Lonavala Cliffside Villa Bay Windows",
    category: "RESIDENTIAL VILLAS",
    location: "Lonavala, Maharashtra",
    img: "https://media.istockphoto.com/id/1150545984/it/foto/palazzo-moderno-di-lusso-con-piscina.jpg?s=612x612&w=0&k=20&c=Pbrai_VGc9tUviMCF1UaBErdS1YGyIVWsD29jzMZwTY=",
    aspectRatio: "4/5",
    specCode: "MI001 Bay Configuration",
    description: "Projecting faceted bay window structures creating panoramic reading alcoves with multi-point locking security hardware."
  },
  {
    id: "proj-16",
    title: "Acoustic Interior Glass Partitions",
    category: "SPECIALTY SYSTEMS",
    location: "Cyber City, Gurugram",
    img: "https://media.istockphoto.com/id/949299844/it/foto/vista-prospettica-dellesterno-delledificio-contemporaneo.jpg?s=612x612&w=0&k=20&c=_DR1aRHuTEV3EYBJo1ZXq1pF4SgwB9EVWQLaBj4sC5g=",
    aspectRatio: "16/9",
    specCode: "Slimline Acoustic Partition",
    description: "Ultra-slim 25mm aluminum profile office partitions with STC 45 acoustic rated laminated double glazing and drop-down floor seals."
  },
  {
    id: "proj-17",
    title: "Solar Control Low-E Double Glazed Office",
    category: "COMMERCIAL FACADES",
    location: "EON Free Zone, Pune",
    img: "https://media.istockphoto.com/id/1214351345/it/foto/guardando-direttamente-lo-skyline-del-quartiere-finanziario-nel-centro-di-londra-immagine-di.jpg?s=612x612&w=0&k=20&c=oNNbPzPvcQ-4RA6AeatNIxHQIafBiXmDRtUUY0Ska-I=",
    aspectRatio: "3/4",
    specCode: "Low-E Glazing Suite",
    description: "High-performance facade glazing reducing solar heat gain coefficient (SHGC) to 0.22 while maximizing visible daylight transmission."
  },
  {
    id: "proj-18",
    title: "Penthouse Motorized Awning Windows",
    category: "RESIDENTIAL VILLAS",
    location: "Boat Club Road, Chennai",
    img: "https://media.istockphoto.com/id/1299954175/it/foto/villa-cubica-moderna.jpg?s=612x612&w=0&k=20&c=DhGhb3c1E3DW_fbrWJ_R_Zh0Lbwu6syFeRLsKlZ9no8=",
    aspectRatio: "4/3",
    specCode: "Top-Hung Awning Actuators",
    description: "Concealed electric chain actuators allowing remote-controlled ventilation even during heavy tropical monsoons."
  }
];

export function GallerySection() {
  // Homepage preview shows only top 4 featured projects
  const previewProjects = GALLERY_PROJECTS.slice(0, 4);

  const handleOpenFullGallery = () => {
    window.history.pushState({}, "", "/gallery");
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="gallery"
      style={{
        backgroundColor: "var(--offwhite, #f7f5f0)",
        color: "var(--offblack, #111111)",
        padding: "8rem 2rem",
        position: "relative",
        borderTop: "2px solid var(--offblack, #111111)",
        borderBottom: "2px solid var(--offblack, #111111)",
        fontFamily: "'PP Neue Montreal', Inter, system-ui, sans-serif"
      } as CSSProperties}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Editorial Section Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: "2rem",
          marginBottom: "5rem",
          borderBottom: "2px solid var(--offblack, #111111)",
          paddingBottom: "2rem"
        }}>
          <div>
            <span style={{
              fontSize: "0.8rem",
              textTransform: "uppercase",
              letterSpacing: "0.25em",
              fontWeight: 700,
              color: "var(--offblack, #111111)",
              display: "block",
              marginBottom: "0.5rem"
            }}>
              04 // ARCHITECTURAL FOLIO PREVIEW
            </span>
            <h2 style={{
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              margin: 0,
              color: "var(--offblack, #111111)",
              textTransform: "uppercase"
            }}>
              Selected Installations
            </h2>
          </div>

          <button
            onClick={handleOpenFullGallery}
            style={{
              padding: "1rem 2rem",
              backgroundColor: "var(--offblack, #111111)",
              color: "var(--offwhite, #f7f5f0)",
              border: "2px solid var(--offblack, #111111)",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "6px 6px 0 rgba(17, 17, 17, 0.2)"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "var(--offblack, #111111)";
              e.currentTarget.style.boxShadow = "10px 10px 0 rgba(17, 17, 17, 0.3)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "var(--offblack, #111111)";
              e.currentTarget.style.color = "var(--offwhite, #f7f5f0)";
              e.currentTarget.style.boxShadow = "6px 6px 0 rgba(17, 17, 17, 0.2)";
            }}
          >
            [ VIEW FULL ARCHIVE — 18 PROJECTS ]
          </button>
        </div>

        {/* 4-Column Editorial Preview Grid - 2 Column Pinterest Pair Layout on Mobile */}
        <div
          className="grid-cols-2-mobile"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2.5rem"
          }}
        >
          {previewProjects.map((proj, i) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={handleOpenFullGallery}
              style={{
                border: "2px solid var(--offblack, #111111)",
                backgroundColor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "8px 8px 0 rgba(17, 17, 17, 0.15)"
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
              <div style={{
                position: "relative",
                aspectRatio: "4/3",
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
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
                <div style={{
                  position: "absolute",
                  top: "12px",
                  left: "12px",
                  backgroundColor: "var(--offwhite, #f7f5f0)",
                  color: "var(--offblack, #111111)",
                  border: "1px solid var(--offblack, #111111)",
                  padding: "0.3rem 0.7rem",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase"
                }}>
                  {proj.category.split(" ")[0]}
                </div>
              </div>

              <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
                <span style={{
                  fontSize: "0.75rem",
                  color: "#666",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase"
                }}>
                  LOCATION // {proj.location}
                </span>
                <h3 style={{
                  margin: 0,
                  fontSize: "1.25rem",
                  fontWeight: 800,
                  color: "var(--offblack, #111111)",
                  lineHeight: 1.2
                }}>
                  {proj.title}
                </h3>
                <span style={{
                  marginTop: "auto",
                  paddingTop: "1rem",
                  fontSize: "0.75rem",
                  color: "var(--offblack, #111111)",
                  fontWeight: 700,
                  fontFamily: "monospace"
                }}>
                  SYSTEM // {proj.specCode}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
