import React from "react";
import articulos from "../data/BlogData.json";
import useOnScreen from "../hooks/useOnScreen";

export default function SeccionNovedades() {
  const [articuloGrande, ...articulosPequenos] = articulos.slice(0, 3);
  const [ref, isVisible] = useOnScreen(0.2);

  const estiloBadge = {
    backgroundColor: "#DA7B19",
    color: "#fff",
    fontWeight: "500",
  };
  const estiloEnlace = {
    color: "#DA7B19",
    textDecoration: "none",
  };

  return (
    <section
      id="blog"
      ref={ref}
      className={`fade-up ${isVisible ? "show" : ""}`}
    >
      <div className="container">
        <h2
          className="text-center"
          style={{ color: "#DA7B19", fontWeight: "700" }}
        >
          Novedades
        </h2>
        <p className="text-center text-muted mb-3">
          Los últimos artículos y guías para sacar el máximo a EasyOrder.
        </p>

        <div className="row g-4">
          {/* Tarjeta grande */}
          <div className="col-12 col-lg-5">
            <div className="card shadow-sm rounded-4 overflow-hidden h-100">
              <img
                src={articuloGrande.imagen}
                alt={articuloGrande.titulo}
                className="card-img-top"
                style={{ objectFit: "cover", height: 400 }}
              />
              <div className="card-body d-flex flex-column">
                <span
                  className="badge mb-2 align-self-start"
                  style={estiloBadge}
                >
                  {articuloGrande.categoria}
                </span>
                <h5 className="card-title">{articuloGrande.titulo}</h5>
                <p className="card-text text-muted flex-grow-1">
                  {articuloGrande.extracto}
                </p>
                <a
                  href={articuloGrande.enlace}
                  className="fw-bold"
                  style={estiloEnlace}
                >
                  Leer más &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Dos tarjetas pequeñas apiladas */}
          <div
            className="col-lg-7 d-none d-lg-flex flex-column"
            style={{ gap: "1rem" }}
          >
            {articulosPequenos.map((articulo, i) => (
              <div
                key={i}
                className="card shadow-sm rounded-4 overflow-hidden d-flex h-100"
              >
                <div className="row g-0 h-100">
                  <div className="col-5">
                    <img
                      src={articulo.imagen}
                      alt={articulo.titulo}
                      className="img-fluid h-100 w-100"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-7">
                    <div className="card-body d-flex flex-column h-100">
                      <span
                        className="badge mb-2 align-self-start"
                        style={estiloBadge}
                      >
                        {articulo.categoria}
                      </span>
                      <h6 className="card-title">{articulo.titulo}</h6>
                      <p className="card-text text-muted flex-grow-1">
                        {articulo.extracto}
                      </p>
                      <a
                        href={articulo.enlace}
                        className="fw-bold mt-auto"
                        style={estiloEnlace}
                      >
                        Leer más &rarr;
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enlace al blog completo */}
        <div className="text-center mt-5">
          <a href="#blog" className="fw-bold" style={estiloEnlace}>
            Leer más en el blog &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
