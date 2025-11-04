import React, { useState } from "react";
import planes from "../data/PreciosData.json";
import useOnScreen from "../hooks/useOnScreen";

export default function SeccionPrecios() {
  const indiceInicial =
    planes.findIndex((p) => p.popular) !== -1
      ? planes.findIndex((p) => p.popular)
      : 0;
  const [seleccionado, setSeleccionado] = useState(indiceInicial);

  const [ref, isVisible] = useOnScreen(0.2);

  return (
    <section
      id="precios"
      ref={ref}
      className={`py-5 fade-up ${isVisible ? "show" : ""}`}
      style={{ backgroundColor: "#f5f5f5" }}
    >
      <div className="container">
        <h2 className="text-center mb-5 display-6 fw-bold">Planes y Precios</h2>

        <div className="row">
          {planes.map((plan, indice) => {
            const estaSeleccionado = seleccionado === indice;
            const botonSolido = estaSeleccionado || !plan.contorno;

            return (
              <div
                key={plan.titulo}
                className="col-sm-12 col-md-4 mb-4 d-flex justify-content-md-start justify-content-center"
              >
                <div
                  className="card h-100 rounded-4 position-relative w-100"
                  style={{
                    maxWidth: window.innerWidth < 768 ? "270px" : "100%",
                    transition:
                      "transform .35s ease, box-shadow .35s ease, background .35s ease, border .35s ease",
                    transform: estaSeleccionado
                      ? "translateY(-8px) scale(1.05)"
                      : "translateY(0) scale(1)",
                    boxShadow: estaSeleccionado
                      ? "0 1rem 2rem rgba(0,0,0,.15)"
                      : "0 .5rem 1rem rgba(0,0,0,.05)",
                    backgroundColor: estaSeleccionado ? "#FFE5D1" : "#fff",
                    border: estaSeleccionado
                      ? "2px solid #DA7B19"
                      : "1px solid #e0e0e0",
                    cursor: "pointer",
                  }}
                  onClick={() => setSeleccionado(indice)}
                >
                  {plan.popular && (
                    <span
                      className="position-absolute top-0 start-50 translate-middle badge"
                      style={{
                        backgroundColor: "#2B1E27",
                        color: "#fff",
                        padding: "0.5rem 1rem",
                        fontSize: "0.9rem",
                        borderRadius: "1rem",
                      }}
                    >
                      Popular
                    </span>
                  )}

                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-center fw-semibold">
                      {plan.titulo}
                    </h5>

                    <h6 className="card-price text-center my-3">
                      <span className="display-4">${plan.precio}</span>{" "}
                      <small className="text-muted">/ {plan.periodo}</small>
                    </h6>

                    <p className="text-center text-muted mb-4">
                      {plan.descripcion}
                    </p>

                    <ul className="list-unstyled mb-4">
                      {plan.caracteristicas.map((carac, i) => (
                        <li key={i} className="d-flex align-items-center mb-2">
                          <i className="bi bi-check2-circle me-2 text-success" />
                          {carac}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto text-center">
                      <button
                        className="btn btn-lg px-4 py-2 fw-bold"
                        style={{
                          backgroundColor: botonSolido
                            ? "#DA7B19"
                            : "transparent",
                          color: botonSolido ? "#fff" : "#DA7B19",
                          border: `2px solid #DA7B19`,
                          borderRadius: "0.75rem",
                          transition: "opacity .2s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.opacity = ".9")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.opacity = "1")
                        }
                      >
                        {plan.textoBoton}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
