// components/Hero.jsx
import { Leaf } from "lucide-react";

export default function Hero() {
  return (
    <section
      style={{
        backgroundColor: "#f5f5f0",
        padding: "5rem 1.5rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "48rem", margin: "0 auto" }}>
        <Leaf
          style={{
            width: "3rem",
            height: "3rem",
            color: "#15803d",
            margin: "0 auto 1rem",
          }}
        />
        <h1
          style={{
            fontSize: "2.25rem",
            fontWeight: 700,
            color: "#1c1917",
            marginBottom: "1rem",
          }}
        >
          Curated for the Planet.
        </h1>
        <p
          style={{
            fontSize: "1.125rem",
            color: "#78716c",
            marginBottom: "2rem",
          }}
        >
          From reusable home essentials to expert digital guides, we help you
          pulse with the rhythm of nature.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#products"
            style={{
              backgroundColor: "#15803d",
              color: "white",
              padding: "0.75rem 1.5rem",
              borderRadius: "9999px",
              fontWeight: 600,
              textDecoration: "none",
              transition: "all 0.3s ease",
              display: "inline-block",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#166534")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#15803d")}
          >
            Shop Physical Goods
          </a>
          <a
            href="#products"
            style={{
              border: "2px solid #15803d",
              color: "#15803d",
              backgroundColor: "transparent",
              padding: "0.75rem 1.5rem",
              borderRadius: "9999px",
              fontWeight: 600,
              textDecoration: "none",
              transition: "all 0.3s ease",
              display: "inline-block",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#f0fdf4")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
          >
            Browse Digital Guides
          </a>
        </div>
      </div>
    </section>
  );
}
