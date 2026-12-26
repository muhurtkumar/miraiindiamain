import { useState, useEffect } from "react";
import { POSTS, BIG_IMAGES, LITTLE_IMAGES, BlogPost } from "./blog-section";
import { BlogModal } from "./blog-modal";
import { AnimatePresence } from "motion/react";

export function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ backgroundColor: "#080d1a", minHeight: "100vh", color: "#e8e4dc" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        
        .magazine-card-wrapper {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 600px; /* Space for rotations */
        }

        /* Scaled down wrapper for secondary posts */
        .magazine-card-wrapper.scaled {
          height: 450px;
          transform: scale(0.85);
          transform-origin: center top;
        }

        /* Styles adapted from blog-section to retain exact aesthetic */
        .mag-card-groups,
        .mag-card-group,
        .mag-card {
          aspect-ratio: 5 / 7;
        }
        .mag-card-groups,
        .mag-card-group,
        .mag-big-card {  
          width: clamp(280px, 35vmin, 400px);
        }
        .mag-card-group {
          position: relative;
          transition: transform 400ms ease;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .mag-card {
          background-color: rgba(255, 255, 255, 0.05);
          position: absolute;
          transition: transform 800ms cubic-bezier(.05,.43,.25,.95);
          background-position: center;
          background-size: cover;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .mag-big-card {
          border-radius: 1.5vmin;
        }
        .mag-little-card {
          width: 12vmin;
          border-radius: 2vmin;
          box-shadow: -1vmin 1vmin 2vmin rgba(0, 0, 0, 0.25);
          pointer-events: none;
        }
        
        /* Default rotations for the stack */
        .mag-card-group .mag-big-card:nth-child(2) { transform: translateX(-10%) rotate(-1deg); }
        .mag-card-group .mag-big-card:nth-child(4) { transform: rotate(2deg); }
        .mag-card-group .mag-big-card:nth-child(6) { transform: translateX(-6%) rotate(-3deg); }
        .mag-card-group .mag-big-card:nth-child(8) { transform: translate(10%, 3%) rotate(5deg); }

        /* Hover spread effect */
        .mag-card-group:hover .mag-big-card:nth-child(2) { transform: translate(-75%, 16%) rotate(-24deg); }
        .mag-card-group:hover .mag-big-card:nth-child(4) { transform: translate(-25%, 8%) rotate(-8deg); }
        .mag-card-group:hover .mag-big-card:nth-child(6) { transform: translate(25%, 8%) rotate(8deg); }
        .mag-card-group:hover .mag-big-card:nth-child(8) { transform: translate(75%, 16%) rotate(24deg); }

        .mag-card-group .mag-little-card:nth-child(1) { transform: translate(200%, -160%) rotate(-15deg); }
        .mag-card-group .mag-little-card:nth-child(3) { transform: translate(160%, 170%) rotate(15deg); }
        .mag-card-group .mag-little-card:nth-child(5) { transform: translate(-200%, -170%) rotate(15deg); }
        .mag-card-group .mag-little-card:nth-child(7) { transform: translate(-280%, 140%) rotate(-15deg); }

        /* Magazine Layout Specifics */
        .featured-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 8rem;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding-bottom: 8rem;
        }
        @media (max-width: 1024px) {
          .featured-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }

        .secondary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 6rem;
        }
      `}</style>

      {/* Header */}
      <div style={{ 
        padding: "6rem 4rem 4rem 4rem", 
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center"
      }}>
        <h1 style={{ 
          fontFamily: "'Bebas Neue', sans-serif", 
          fontSize: "clamp(5rem, 12vw, 15rem)", 
          letterSpacing: "0.02em", 
          margin: 0,
          lineHeight: 0.8,
          color: "#f5f5f0"
        }}>
          INSIGHTS
        </h1>
        <div style={{
          width: "100%",
          height: "1px",
          backgroundColor: "rgba(255,255,255,0.2)",
          margin: "3rem 0"
        }}></div>
        <div style={{ display: "flex", justifyContent: "space-between", width: "100%", fontFamily: "'Courier Prime', monospace", fontSize: "0.85rem", color: "#a0aec0", textTransform: "uppercase" }}>
          <span>Issue 01 // 2026</span>
          <a href="/" style={{ color: "white", textDecoration: "none", borderBottom: "1px solid white" }}>← Back to Main</a>
          <span>Architectural Journal</span>
        </div>
      </div>

      <div style={{ padding: "0 4rem 8rem 4rem", maxWidth: "1800px", margin: "0 auto" }}>
        
        {/* Featured Post (Index 0) */}
        {POSTS[0] && (
          <div className="featured-grid">
            {/* The Card Stack Component */}
            <div className="magazine-card-wrapper">
              <CardStack post={POSTS[0]} index={0} onReadMore={() => setSelectedPost(POSTS[0])} />
            </div>

            {/* Editorial Typographic Column */}
            <div style={{ paddingRight: "2rem" }}>
              <span style={{ fontFamily: "'Courier Prime', monospace", color: "#3b6998", textTransform: "uppercase", letterSpacing: "0.2em", fontSize: "0.85rem" }}>
                FEATURED ARTICLE — {POSTS[0].date}
              </span>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(3rem, 6vw, 6rem)", lineHeight: 0.9, marginTop: "1rem", color: "#f5f5f0" }}>
                {POSTS[0].title}
              </h2>
              <div style={{ width: "50px", height: "4px", backgroundColor: "#3b6998", margin: "2rem 0" }}></div>
              <p style={{ fontFamily: "sans-serif", fontSize: "1.2rem", color: "#a0aec0", lineHeight: 1.6 }}>
                {POSTS[0].excerpt}
              </p>
            </div>
          </div>
        )}

        {/* Secondary Posts Grid (Index 1+) */}
        <div className="secondary-grid">
          {POSTS.slice(1).map((post, i) => {
            const index = i + 1;
            return (
              <div key={index} style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Courier Prime', monospace", fontSize: "0.8rem", color: "#3b6998", textTransform: "uppercase" }}>
                  <span>VOL. 0{index + 1}</span>
                  <span>{post.date}</span>
                </div>

                <div className="magazine-card-wrapper scaled">
                  <CardStack post={post} index={index} onReadMore={() => setSelectedPost(post)} />
                </div>

                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2rem, 3vw, 3rem)", lineHeight: 1, color: "#f5f5f0" }}>
                  {post.title}
                </h3>
                <p style={{ fontFamily: "sans-serif", fontSize: "0.95rem", color: "#a0aec0", marginTop: "1rem", lineHeight: 1.5 }}>
                  {post.excerpt}
                </p>
              </div>
            );
          })}
        </div>

      </div>

      <AnimatePresence>
        {selectedPost && (
          <BlogModal 
            key="blog-modal"
            post={selectedPost} 
            onClose={() => setSelectedPost(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Reusable Card Stack Component to retain the exact aesthetic requested
function CardStack({ post, index, onReadMore }: { post: BlogPost, index: number, onReadMore: () => void }) {
  const bigSet = BIG_IMAGES[index] || BIG_IMAGES[0];
  
  return (
    <div className="mag-card-group">
      <div className="mag-little-card mag-card" style={{ backgroundImage: `url(${LITTLE_IMAGES[0]})` }}></div>
      <div className="mag-big-card mag-card" style={{ backgroundImage: `url(${bigSet[0]})` }}></div>
      
      <div className="mag-little-card mag-card" style={{ backgroundImage: `url(${LITTLE_IMAGES[1]})` }}></div>
      <div className="mag-big-card mag-card" style={{ backgroundImage: `url(${bigSet[1]})` }}></div>
      
      <div className="mag-little-card mag-card" style={{ backgroundImage: `url(${LITTLE_IMAGES[2]})` }}></div>
      <div className="mag-big-card mag-card" style={{ backgroundImage: `url(${bigSet[2]})` }}></div>
      
      <div className="mag-little-card mag-card" style={{ backgroundImage: `url(${LITTLE_IMAGES[3]})` }}></div>
      <div className="mag-big-card mag-card" style={{ backgroundImage: `url(${post.image})` }}>
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(to top, rgba(10,17,40,0.95), transparent)",
          padding: "2rem",
          color: "white"
        }}>
          <span style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "#3b6998", fontWeight: 700, fontFamily: "sans-serif" }}>
            {post.date}
          </span>
          <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "0.5rem", lineHeight: 1.3, fontFamily: "sans-serif" }}>
            {post.title}
          </h3>
          <p style={{ fontSize: "0.875rem", color: "#a0aec0", marginTop: "0.5rem", lineHeight: 1.5, fontFamily: "sans-serif" }}>
            {post.excerpt}
          </p>
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              onReadMore(); 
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
}
