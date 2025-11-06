import React, { useState, useRef, useEffect } from "react";
import preguntasFrecuentes from "../data/FaqData.json";
import useOnScreen from "../hooks/useOnScreen";
import { trackCBQFAQInteraction } from "../lib/signals-gateway";

export default function SeccionPreguntasFrecuentes() {
  const [indiceActivo, setIndiceActivo] = useState(null);
  const referenciasContenido = useRef([]);

  const alternar = (indice) => {
    const isExpanding = indiceActivo !== indice;
    setIndiceActivo(indiceActivo === indice ? null : indice);
    
    // Track FAQ interaction en Signals Gateway
    if (isExpanding) {
      trackCBQFAQInteraction({
        questionIndex: indice,
        questionCategory: 'General', // Podrías categorizar las preguntas si quieres
        action: 'expand'
      });
    }
  };

  useEffect(() => {
    preguntasFrecuentes.forEach((_, idx) => {
      const elemento = referenciasContenido.current[idx];
      if (elemento) {
        elemento.style.maxHeight =
          indiceActivo === idx ? `${elemento.scrollHeight}px` : "0px";
      }
    });
  }, [indiceActivo]);

  const [ref, isVisible] = useOnScreen(0.2);

  return (
    <section
      id="faq"
      ref={ref}
      className={`py-5 fade-up ${isVisible ? "show" : ""}`}
      style={{ backgroundColor: "#2B1E27", color: "#fff" }}
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Columna izquierda */}
          <div className="col-md-5 text-center text-md-start mb-4 mb-md-0">
            <h2 className="fw-bold display-5 mb-3" style={{ lineHeight: 1.2 }}>
              ¿Tienes más preguntas?
              <br />
              ¡Te tenemos cubierto!
            </h2>
            <img
              src="/Faqfondo.png"
              alt="Ícono de preguntas frecuentes"
              style={{ width: 300, height: 300 }}
            />
          </div>

          {/* Columna derecha */}
          <div className="col-md-7">
            <ul className="list-unstyled mb-0">
              {preguntasFrecuentes.map((item, idx) => {
                const { pregunta, respuesta } = item;
                const abierto = indiceActivo === idx;

                return (
                  <li
                    key={idx}
                    className="py-3"
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.15)",
                      cursor: "pointer",
                    }}
                    onClick={() => alternar(idx)}
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fs-5" style={{ color: "#fff" }}>
                        {pregunta}
                      </span>
                      <i
                        className="bi bi-chevron-down"
                        style={{
                          transition: "transform .3s",
                          transform: abierto
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                          color: "#fff",
                        }}
                      />
                    </div>
                    <div
                      ref={(el) => (referenciasContenido.current[idx] = el)}
                      style={{
                        maxHeight: 0,
                        overflow: "hidden",
                        transition: "max-height .4s ease",
                      }}
                    >
                      <p className="mt-2" style={{ color: "#ddd" }}>
                        {respuesta}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
