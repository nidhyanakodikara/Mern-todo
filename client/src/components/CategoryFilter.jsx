// client/src/components/CategoryFilter.jsx
import React from "react";

export default function CategoryFilter({ categories = [], selected, onSelect }) {
  return (
    <div style={{ marginBottom: "1rem", display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          style={{
            padding: ".35rem .6rem",
            borderRadius: 6,
            border: selected === cat ? "2px solid #333" : "1px solid #ddd",
            background: selected === cat ? "#f2f2f2" : "#fff",
            cursor: "pointer"
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
