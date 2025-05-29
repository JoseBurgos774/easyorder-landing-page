// src/components/PromoCarouselManual.jsx
import React, { useState } from "react";
import elementos from "../data/funcionamientoPersonalData.json";

export default function CarruselPromocionalManual({
  estiloContenedor = { width: 300, height: 600 },
}) {
  const [indiceActual, setIndiceActual] = useState(0);
  const total = elementos.length;

  const anterior = () => setIndiceActual((indiceActual - 1 + total) % total);
  const siguiente = () => setIndiceActual((indiceActual + 1) % total);

  /* SVG Bootstrap (flecha ←) y mismo SVG volteado (flecha →) pero en negro */
  const svgPrev =
    "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='%23000' viewBox='0 0 16 16'%3e%3cpath d='M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z'/%3e%3c/svg%3e\")";

  const svgNext =
    "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='%23000' viewBox='0 0 16 16'%3e%3cpath d='M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z'/%3e%3c/svg%3e\")";

  /* estilo base para las flechas */
  const estiloBotonBase = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: 32,
    height: 32,
    padding: 0,
    border: "none",
    background: "transparent",
    cursor: "pointer",
  };

  /* span reutilizable: ocupará toda el área del botón */
  const estiloIcono = {
    display: "block",
    width: "100%",
    height: "100%",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "100% 100%",
  };

  return (
    <div
      style={{
        ...estiloContenedor,
        margin: "0 auto",
        position: "relative",
        overflow: "hidden",
        borderRadius: 8,
      }}
    >
      {/* ---------- pista animada ---------- */}
      <div
        style={{
          display: "flex",
          height: "100%",
          transform: `translateX(-${indiceActual * 100}%)`,
          transition: "transform .5s ease-in-out",
        }}
      >
        {elementos.map(({ label, image }, idx) => (
          <div
            key={idx}
            style={{ flex: "0 0 100%", height: "100%", position: "relative" }}
          >
            <img
              src={image}
              alt={label}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "100%",
                padding: ".8rem",
                background: "rgba(0,0,0,.5)",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "1.2rem",
                textAlign: "center",
                borderBottomLeftRadius: 8,
                borderBottomRightRadius: 8,
                pointerEvents: "none",
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* ---------- botón ANTERIOR ---------- */}
      <button
        onClick={anterior}
        style={{ ...estiloBotonBase, left: 10 }}
        aria-label="Anterior"
      >
        <span style={{ ...estiloIcono, backgroundImage: svgPrev }} />
      </button>

      {/* ---------- botón SIGUIENTE ---------- */}
      <button
        onClick={siguiente}
        style={{ ...estiloBotonBase, right: 10 }}
        aria-label="Siguiente"
      >
        <span style={{ ...estiloIcono, backgroundImage: svgNext }} />
      </button>
    </div>
  );
}
