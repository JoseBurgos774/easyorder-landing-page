// src/components/Features.jsx
import React from "react";
import "../styles/Features.css";
import useOnScreen from "../hooks/useOnScreen";
import beneficios from "../data/carruselBeneficiosData.json";

export default function SeccionBeneficios() {
  const [ref, isVisible] = useOnScreen(0.2);

  return (
    <div
      ref={ref}
      className={`features-static fade-up ${isVisible ? "show" : ""}`}
    >
      <div className="features-row">
        {beneficios.map(({ icono, titulo, texto }, idx) => (
          <div key={idx} className="feature-item">
            <i className={`bi ${icono}`} aria-hidden="true" />
            <h5>{titulo}</h5>
            <p className="mb-0">{texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
