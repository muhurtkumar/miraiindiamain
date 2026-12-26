import { useState } from "react";
import { createPortal } from "react-dom";
import { ScrollingBelt } from "./scrolling-belt";
import { BlogModal } from "./blog-modal";
import { AnimatePresence } from "motion/react";

export interface BlogPost {
  title: string;
  date: string;
  excerpt: string;
  image?: string;
}

export const POSTS: BlogPost[] = [
  {
    title: "The Future of UPVC Fenestration in Modern Architecture",
    date: "April 24, 2026",
    excerpt: "How innovative materials are reshaping energy efficiency standards and aesthetic boundaries in premium residential designs.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500"
  },
  {
    title: "Acoustic Insulation: Creating Sanctuaries in Urban Hubs",
    date: "April 15, 2026",
    excerpt: "Exploring the engineering behind multi-chamber profiles and specialized glazing that cut ambient city noise.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=500"
  },
  {
    title: "Sustainable Design: The Green Footprint of Recyclable Profiles",
    date: "April 02, 2026",
    excerpt: "Evaluating the lifecycle analysis of aluminium vs UPVC frameworks for eco-conscious building certifications.",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=500"
  },
];

// Big images for the groups
export const BIG_IMAGES = [
  [
    "https://media.istockphoto.com/id/1401174397/it/foto/vista-dal-basso-del-moderno-edificio-per-uffici-in-vetro-dallesterno.jpg?s=612x612&w=0&k=20&c=k_B_Y-u_U6Z-uS9C0t-K-X-J2P-O6J9X7K-J_X_J-K8=",
    "https://media.istockphoto.com/id/1345516081/it/foto/dettaglio-di-un-moderno-edificio-residenziale-geometrico.jpg?s=612x612&w=0&k=20&c=O9V8I2oO-f-O-y-u-K-X-J2P-O6J9X7K-J_X_J-K8=",
    "https://media.istockphoto.com/id/1358013381/it/foto/moderno-edificio-per-uffici-con-facciata-in-vetro.jpg?s=612x612&w=0&k=20&c=E-X-J2P-O6J9X7K-J_X_J-K8=",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500",
  ],
  [
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=500",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=500",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=500",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=500",
  ],
  [
    "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=500",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=500",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=500",
    "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=500",
  ]
];

export const LITTLE_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=500",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=500",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=500",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=500",
];

export function BlogSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const handleLoveClick = () => {
    const nextIndex = activeIndex + 1 <= POSTS.length - 1 ? activeIndex + 1 : 0;
    setActiveIndex(nextIndex);
  };

  const handleHateClick = () => {
    const nextIndex = activeIndex - 1 >= 0 ? activeIndex - 1 : POSTS.length - 1;
    setActiveIndex(nextIndex);
  };

  return (
    <section
      id="blog"
      style={{
        padding: "8rem 2rem 8rem 2rem",
        backgroundColor: "#0c1530", // Deep naval
        color: "#f5f5f0",
        position: "relative",
        zIndex: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <style>{`
        .card-swiper {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .card-groups,
        .card-group,
        .card {
          aspect-ratio: 5 / 7;
        }
        .card-groups,
        .card-group,
        .big-card {  
          width: clamp(280px, 35vmin, 400px);
        }
        .card-group {
          position: absolute;
          transition: transform 400ms ease;
          transform: translate(-50%, -50%);
          left: 50%;
          top: 45%;
        }
        .card-group[data-status="unknown"] {
          transform: translate(-50%, -50%) scale(0);
          opacity: 0;
          pointer-events: none;
        }
        .card-group[data-status="active"] {
          transform: translate(-50%, -50%) scale(1);
          opacity: 1;
          z-index: 10;
        }
        .card-group[data-status="after"] {
          transform: translate(50%, -50%) scale(0);
          opacity: 0;
          pointer-events: none;
        }
        .card-group[data-status="before"] {
          transform: translate(-150%, -50%) scale(0);
          opacity: 0;
          pointer-events: none;
        }
        .card {
          background-color: rgba(255, 255, 255, 0.05);
          position: absolute;
          transition: transform 800ms cubic-bezier(.05,.43,.25,.95);
          background-position: center;
          background-size: cover;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .big-card {
          border-radius: 1.5vmin;
        }
        .little-card {
          width: 12vmin;
          border-radius: 2vmin;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          box-shadow: -1vmin 1vmin 2vmin rgba(0, 0, 0, 0.25);
          pointer-events: none;
        }
        .big-card:nth-child(2) { transform: translateX(-10%) rotate(-1deg); }
        .big-card:nth-child(4) { transform: rotate(2deg); }
        .big-card:nth-child(6) { transform: translateX(-6%) rotate(-3deg); }
        .big-card:nth-child(8) { transform: translate(10%, 3%) rotate(5deg); }

        .card-group:hover > .big-card:nth-child(2) { transform: translate(-75%, 16%) rotate(-24deg); }
        .card-group:hover > .big-card:nth-child(4) { transform: translate(-25%, 8%) rotate(-8deg); }
        .card-group:hover > .big-card:nth-child(6) { transform: translate(25%, 8%) rotate(8deg); }
        .card-group:hover > .big-card:nth-child(8) { transform: translate(75%, 16%) rotate(24deg); }

        .little-card:nth-child(1) { transform: translate(200%, -160%) rotate(-15deg); }
        .little-card:nth-child(3) { transform: translate(160%, 170%) rotate(15deg); }
        .little-card:nth-child(5) { transform: translate(-200%, -170%) rotate(15deg); }
        .little-card:nth-child(7) { transform: translate(-280%, 140%) rotate(-15deg); }

        .card-swiper-buttons {
          margin-top: 45vmin;
          display: flex;
          gap: 3rem;
          z-index: 20;
        }
        .card-swiper-buttons > button {
          font-size: 1.5rem;
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          color: white;
          background-color: rgba(255,255,255,0.05);
          height: 4rem;
          width: 4rem;
          display: grid;
          place-items: center;
          cursor: pointer;
          backdrop-filter: blur(5px);
          transition: all 0.3s ease;
        }
        .card-swiper-buttons > button:hover {
          background-color: #3b6998;
          border-color: #3b6998;
        }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "6rem", zIndex: 5 }}>
        <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.3em", color: "#3b6998", fontWeight: 700 }}>
          Insights
        </span>
        <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", color: "#f5f5f0", marginTop: "0.5rem" }}>
          Latest Architectural Trends
        </h2>
      </div>

      <div className="card-swiper" style={{ height: "80vh", width: "100%", maxWidth: "600px" }}>
        <div className="card-groups" style={{ position: "relative", width: "100%", height: "100%" }}>
          {POSTS.map((post, index) => {
            let status = "unknown";
            if (index === activeIndex) status = "active";
            else if (index < activeIndex) status = "before";
            else status = "after";

            const bigSet = BIG_IMAGES[index] || BIG_IMAGES[0];

            return (
              <div
                key={index}
                className="card-group"
                data-index={index}
                data-status={status}
                onClick={() => { if (status === "active") handleLoveClick(); }}
                style={{ cursor: status === "active" ? "pointer" : "default" }}
              >
                {/* 4 Little Cards */}
                <div className="little-card card" style={{ backgroundImage: `url(${LITTLE_IMAGES[0]})` }}></div>
                {/* 1st Big Card */}
                <div className="big-card card" style={{ backgroundImage: `url(${bigSet[0]})` }}></div>

                <div className="little-card card" style={{ backgroundImage: `url(${LITTLE_IMAGES[1]})` }}></div>
                {/* 2nd Big Card */}
                <div className="big-card card" style={{ backgroundImage: `url(${bigSet[1]})` }}></div>

                <div className="little-card card" style={{ backgroundImage: `url(${LITTLE_IMAGES[2]})` }}></div>
                {/* 3rd Big Card */}
                <div className="big-card card" style={{ backgroundImage: `url(${bigSet[2]})` }}></div>

                <div className="little-card card" style={{ backgroundImage: `url(${LITTLE_IMAGES[3]})` }}></div>
                {/* 4th Big Card */}
                <div className="big-card card" style={{ backgroundImage: `url(${bigSet[3]})` }}>
                  <div style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "linear-gradient(to top, rgba(10,17,40,0.95), transparent)",
                    padding: "2rem",
                    color: "white"
                  }}>
                    <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "#3b6998", fontWeight: 700 }}>
                      {post.date}
                    </span>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "0.5rem", lineHeight: 1.3 }}>
                      {post.title}
                    </h3>
                    <p style={{ fontSize: "0.875rem", color: "#a0aec0", marginTop: "0.5rem", lineHeight: 1.5 }}>
                      {post.excerpt}
                    </p>
                    <button 
                      onClick={(e) => { 
                        e.stopPropagation(); 
                        if (status === "active") setSelectedPost(post); 
                      }}
                      style={{ 
                        marginTop: "1.5rem", backgroundColor: "transparent", 
                        border: "1px solid rgba(255,255,255,0.3)", color: "white", 
                        padding: "0.5rem 1rem", borderRadius: "50px", 
                        cursor: "pointer", fontSize: "0.75rem", 
                        textTransform: "uppercase", letterSpacing: "0.1em",
                        transition: "all 0.2s"
                      }}
                      onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "white"; e.currentTarget.style.color = "#0c1530"; }}
                      onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "white"; }}
                    >
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* View More Button */}
      <div style={{ marginTop: "4rem", zIndex: 10 }}>
        <a 
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            window.history.pushState({}, "", "/blog");
            window.dispatchEvent(new PopStateEvent("popstate"));
          }}
          style={{
            display: "inline-block",
            border: "1px solid rgba(255,255,255,0.3)",
            padding: "1rem 2.5rem",
            color: "white",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            fontSize: "0.85rem",
            fontWeight: 700,
            borderRadius: "50px",
            transition: "all 0.3s ease",
            cursor: "pointer",
            backdropFilter: "blur(5px)"
          }}
          onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "white"; e.currentTarget.style.color = "#0c1530"; }}
          onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "white"; }}
        >
          View More Blogs
        </a>
      </div>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {selectedPost && (
            <BlogModal 
              key="blog-modal"
              post={selectedPost} 
              onClose={() => setSelectedPost(null)} 
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}