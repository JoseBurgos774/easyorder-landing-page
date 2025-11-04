// src/components/EasyOrderInfinite.jsx
import React from "react";
import "../styles/EasyOrderCarousel.css"; // Reutiliza tu CSS original

export default function EasyOrderInfinite() {
  return (
    <div
      className="marquee-container d-flex justify-content-center align-items-center"
      style={{ height: "50px" }}
    >
      <div className="item text-center">
        EasyOrder: La plataforma que trabaja mientras tú cocinas
      </div>
    </div>
  );
}
