import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const featuredBrands = [
    {
      name: "Apple",
      desc: "Innovative smartphones engineered for performance and privacy.",
      logo: "",
    },
    {
      name: "Samsung",
      desc: "Experience screen excellence and flagship cameras.",
      logo: "S",
    },
    {
      name: "Google",
      desc: "Smartphones driven by advanced Google AI technology.",
      logo: "G",
    },
  ];

  return (
    <div className="hero-section">
      <div className="hero-tag">Summer Sale 2026</div>
      <h1 className="hero-title">
        The Future of Mobile Technology is <span>Here</span>
      </h1>
      <p className="hero-desc">
        Explore our curated selection of premium smartphones. Discover elite models, compared pricing, and checkout instantly with free delivery worldwide.
      </p>

      <div className="hero-buttons">
        <Link to="/products" className="btn btn-primary">
          Explore Catalog
        </Link>
        <Link to="/products" className="btn btn-secondary">
          Browse Categories
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "24px",
          width: "100%",
          maxWidth: "1000px",
          marginTop: "60px",
          textAlign: "left",
        }}
      >
        {featuredBrands.map((brand, i) => (
          <div
            key={i}
            style={{
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              padding: "24px",
              borderRadius: "var(--border-radius-lg)",
              transition: "transform 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <div
              style={{
                fontSize: "2rem",
                marginBottom: "12px",
                color: "var(--accent-light)",
                fontWeight: "800",
              }}
            >
              {brand.logo}
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "8px" }}>
              {brand.name}
            </h3>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: "1.5" }}>
              {brand.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;