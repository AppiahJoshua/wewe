// components/ProductGrid.jsx
"use client";
import { useState } from "react";
import { Leaf, Box, FileText } from "lucide-react";

const PRODUCTS = [
  {
    id: 1,
    name: "Glass Water Bottle",
    type: "physical",
    price: 28,
    category: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1602143399827-bd95ef6f43ad?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Zero-Waste Kitchen Guide",
    type: "digital",
    price: 15,
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1544650030-3c51ad3544ef?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Bamboo Utensil Set",
    type: "physical",
    price: 18,
    category: "Kitchen",
    image:
      "https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "Composting 101 E-Book",
    type: "digital",
    price: 10,
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1591115711439-e7701f017078?auto=format&fit=crop&w=400&q=80",
  },
];

export default function ProductGrid() {
  const [filter, setFilter] = useState("all"); // 'all', 'physical', 'digital'

  const filteredItems =
    filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.type === filter);

  return (
    <section
      style={{ maxWidth: "80rem", margin: "0 auto", padding: "3rem 1rem" }}
      id="products"
    >
      {/* Filter Tabs */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          marginBottom: "2.5rem",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => setFilter("all")}
          style={{
            padding: "0.5rem 1.5rem",
            borderRadius: "9999px",
            border: "2px solid #15803d",
            background: filter === "all" ? "#15803d" : "transparent",
            color: filter === "all" ? "white" : "#15803d",
            cursor: "pointer",
            fontWeight: 600,
            transition: "all 0.3s ease",
          }}
        >
          All Products
        </button>
        <button
          onClick={() => setFilter("physical")}
          style={{
            padding: "0.5rem 1.5rem",
            borderRadius: "9999px",
            border: "2px solid #15803d",
            background: filter === "physical" ? "#15803d" : "transparent",
            color: filter === "physical" ? "white" : "#15803d",
            cursor: "pointer",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "all 0.3s ease",
          }}
        >
          <Box size={18} /> Physical
        </button>
        <button
          onClick={() => setFilter("digital")}
          style={{
            padding: "0.5rem 1.5rem",
            borderRadius: "9999px",
            border: "2px solid #15803d",
            background: filter === "digital" ? "#15803d" : "transparent",
            color: filter === "digital" ? "white" : "#15803d",
            cursor: "pointer",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "all 0.3s ease",
          }}
        >
          <FileText size={18} /> Digital
        </button>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "2rem",
        }}
      >
        {filteredItems.map((product) => (
          <div key={product.id} style={{ cursor: "pointer" }}>
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "1rem",
                backgroundColor: "#f5f5f0",
                height: "300px",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  objectFit: "cover",
                  width: "100%",
                  height: "100%",
                  transition: "transform 0.5s ease",
                }}
                onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
                onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
              />
              {product.type === "digital" && (
                <span
                  style={{
                    position: "absolute",
                    top: "0.75rem",
                    left: "0.75rem",
                    backgroundColor: "#dbeafe",
                    color: "#1e40af",
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                    padding: "0.5rem",
                    borderRadius: "0.25rem",
                  }}
                >
                  INSTANT DOWNLOAD
                </span>
              )}
            </div>
            <div style={{ marginTop: "1rem" }}>
              <h3
                style={{
                  color: "#292524",
                  fontWeight: 600,
                  marginBottom: "0.25rem",
                }}
              >
                {product.name}
              </h3>
              <p
                style={{
                  color: "#a8a29e",
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                }}
              >
                {product.category}
              </p>
              <p style={{ color: "#15803d", fontWeight: "bold" }}>
                ${product.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
