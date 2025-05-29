import React from "react";

const SeccionHero = () => {
  const ManejarScrollContacto = () => {
    const SeccionContacto = document.getElementById("contacto");
    if (SeccionContacto) {
      SeccionContacto.scrollIntoView({ behavior: "smooth" });
    }
  };

  const beneficios = [
    { icono: "bi-qr-code", texto: "Ordenes por QR" },
    { icono: "bi-box-seam", texto: "Control de stock" },
    { icono: "bi-cash-coin", texto: "Pagos digitales" },
  ];

  return (
    <section id="inicio">
      <div
        className="container-fluid p-4 p-md-5 d-flex flex-column flex-md-row
           align-items-stretch align-items-md-center justify-content-md-center"
        style={{
          backgroundImage: "url('/fondo.png')",
          backgroundPosition: "center center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          color: "#fff",
          minHeight: "100vh",
        }}
      >
        {/* ─── Columna IZQUIERDA: Texto + Cards MD+ ─── */}
        <div
          className="d-flex flex-column justify-content-center align-items-center text-center mb-0"
          style={{ flex: 1, minWidth: 0 }}
        >
          <div className="mx-auto" style={{ width: "100%", maxWidth: 600 }}>
            <h1
              className="fw-bold mb-2"
              style={{
                fontSize: "clamp(2.5rem, 8vw, 4rem)",
                color: "#DA7B19",
                lineHeight: 1.1,
              }}
            >
              Digitaliza tu
              <br />
              restaurante.
            </h1>

            <p
              className="lead mb-2"
              style={{
                fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
                lineHeight: 1.2,
              }}
            >
              EasyOrder gestiona
              <br />
              todo por ti.
            </p>

            <p
              className="mx-auto mb-3"
              style={{
                fontSize: "clamp(1rem, 3vw, 1.4rem)",
                color: "#bbb",
                maxWidth: "90%",
              }}
            >
              Desde pedidos hasta inventario, todo en un solo lugar.
            </p>

            <button
              onClick={ManejarScrollContacto}
              className="btn btn-lg w-75 fw-bold py-3 mb-2"
              style={{
                backgroundColor: "#DA7B19",
                color: "#fff",
                fontSize: "clamp(1.2rem, 3vw, 1.5rem)",
              }}
            >
              CONTACTANOS
            </button>

            <div
              className="text-center"
              style={{ fontSize: "clamp(0.8rem, 2.5vw, 1rem)", color: "#fff" }}
            >
              Sin compromiso. Respuesta en menos de 24h.
            </div>

            {/* ── Beneficios EN ESCRITORIO ── */}
            <div className="d-none d-md-flex justify-content-center gap-3 mt-md-4 mt-0">
              {beneficios.map(({ icono: icono, texto }) => (
                <div
                  key={texto}
                  className="d-flex flex-column align-items-center
                           bg-dark bg-opacity-50 rounded-4 p-3 flex-fill"
                  style={{ minWidth: 0 }}
                >
                  <i
                    className={`bi ${icono}`}
                    style={{ fontSize: "2rem", color: "#DA7B19" }}
                  />
                  <span
                    className="mt-1 text-white fw-semibold text-center"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {texto}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── Columna DERECHA: Vídeo ─── */}
        <div
          className="d-flex justify-content-center align-items-center w-100 mb-0"
          style={{ flex: 1, minWidth: 0 }}
        >
          <div className="ratio ratio-16x9 w-100" style={{ maxWidth: 800 }}>
            <video
              src="/Videos/EasyOrder.mp4"
              controls
              autoPlay
              muted
              loop
              playsInline
              style={{
                borderRadius: 16,
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                objectFit: "cover",
                width: "100%",
                height: "100%",
              }}
            />
          </div>
        </div>

        {/* ─── Beneficios EN MÓVIL (debajo del vídeo) ─── */}
        <div className="d-flex d-md-none justify-content-center gap-0 mt-0 w-100">
          {beneficios.map(({ icono: icono, texto }) => (
            <div
              key={texto}
              className="d-flex flex-column align-items-center
                       bg-dark bg-opacity-50 rounded-4 p-3 flex-fill"
              style={{ minWidth: 0 }}
            >
              <i
                className={`bi ${icono}`}
                style={{ fontSize: "2rem", color: "#DA7B19" }}
              />
              <span
                className="mt-1 text-white fw-semibold text-center"
                style={{ fontSize: "0.9rem" }}
              >
                {texto}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeccionHero;
