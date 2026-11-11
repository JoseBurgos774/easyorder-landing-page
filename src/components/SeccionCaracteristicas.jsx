import React, { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import useOnScreen from "../hooks/useOnScreen";
import datosBeneficios from "../data/beneficiosData.json";
import { openWhatsApp } from "../lib/whatsapp";

export default function SeccionCaracteristicas() {
  const perfiles = Object.keys(datosBeneficios);
  const [perfilActivo, setPerfilActivo] = useState(perfiles[0]);
  const [beneficioSeleccionado, setBeneficioSeleccionado] = useState(
    datosBeneficios[perfiles[0]].beneficios[0]
  );

  const [ref, isVisible] = useOnScreen(0.2);

  useEffect(() => {
    setBeneficioSeleccionado(datosBeneficios[perfilActivo].beneficios[0]);
  }, [perfilActivo]);

  const srcImagenDerecha =
    beneficioSeleccionado?.imagen || "/images/placeholder.png";
  const cartasPerfil = datosBeneficios[perfilActivo].cartas;
  const obtenerClaseIcono = (b) => b.icono || "bi-check-circle";

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.05 } }),
  };

  return (
    <section id="caracteristicas">
      <Motion.div
        ref={ref}
        variants={fadeUp}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="container py-5"
      >
        {/* ======= MÓVIL + TABLETA (xs‑md) ======= */}
        <div className="d-block d-lg-none px-3">
          <h3 className="fw-bold mb-4 text-center">
            Características para cada perfil
          </h3>

          {/* Caja blanca: pestañas + flechas */}
          <Motion.div
            className="bg-white rounded-4 p-3 mb-4 shadow-sm text-center"
            layout
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
          >
            <div className="d-flex justify-content-center flex-wrap gap-2 mb-3">
              {perfiles.map((p) => (
                <Motion.button
                  key={p}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPerfilActivo(p)}
                  className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold ${perfilActivo === p
                      ? "btn-dark text-white"
                      : "btn-outline-secondary"
                    }`}
                >
                  {p}
                </Motion.button>
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <button
                className="btn btn-outline-dark"
                onClick={() => {
                  const beneficios = datosBeneficios[perfilActivo].beneficios;
                  const indexActual = beneficios.findIndex(
                    (b) => b.texto === beneficioSeleccionado.texto
                  );
                  const indexAnterior =
                    (indexActual - 1 + beneficios.length) % beneficios.length;
                  setBeneficioSeleccionado(beneficios[indexAnterior]);
                }}
              >
                ◀
              </button>

              <div className="px-3 flex-grow-1 text-center fw-semibold">
                {beneficioSeleccionado.texto}
              </div>

              <button
                className="btn btn-outline-dark"
                onClick={() => {
                  const beneficios = datosBeneficios[perfilActivo].beneficios;
                  const indexActual = beneficios.findIndex(
                    (b) => b.texto === beneficioSeleccionado.texto
                  );
                  const indexSiguiente = (indexActual + 1) % beneficios.length;
                  setBeneficioSeleccionado(beneficios[indexSiguiente]);
                }}
              >
                ▶
              </button>
            </div>
          </Motion.div>

          <AnimatePresence mode="wait">
            <Motion.div
              key={srcImagenDerecha}
              className="card p-3 shadow-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Motion.img
                src={srcImagenDerecha}
                alt={beneficioSeleccionado.texto}
                className="img-fluid rounded"
                style={{
                  objectFit: "contain",
                  maxHeight: "70vh",
                  width: "100%",
                }}
              />
            </Motion.div>
          </AnimatePresence>
        </div>

        {/* ========== ESCRITORIO (sin cambios) ========== */}
        <div
          className="d-none d-lg-flex"
          style={{ alignItems: "stretch", height: "670px" }}
        >
          <Motion.div
            layout
            style={{
              flex: 1,
              backgroundColor: "#f5f5f5",
              borderRadius: "24px",
              padding: "1rem",
              marginRight: "1rem",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div className="mb-3">
              <h3 className="fw-bold text-dark mb-2">
                Características para cada perfil
              </h3>

              <div className="d-flex gap-2 mb-2">
                {perfiles.map((p) => (
                  <Motion.button
                    key={p}
                    onClick={() => setPerfilActivo(p)}
                    className={`btn rounded-pill d-flex align-items-center px-3 py-2 fw-semibold shadow-sm ${perfilActivo === p
                        ? "active-tab"
                        : "btn-outline-dark bg-white text-dark"
                      }`}
                    style={
                      perfilActivo === p
                        ? {
                          backgroundColor: "#2B1E27",
                          color: "#fff",
                          boxShadow: "0 2px 8px rgba(43,30,39,0.15)",
                        }
                        : {}
                    }
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <i
                      className={`bi ${obtenerClaseIcono(
                        datosBeneficios[p].beneficios[0]
                      )} me-2`}
                    />
                    {p}
                  </Motion.button>
                ))}
              </div>
            </div>

            <Motion.ul
              className="list-unstyled mb-0 flex-grow-1"
              style={{ overflowY: "auto" }}
            >
              {datosBeneficios[perfilActivo].beneficios.map((b, i) => (
                <Motion.li
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  key={b.texto}
                  onClick={() => setBeneficioSeleccionado(b)}
                  className={`d-flex align-items-center mb-2 p-3 rounded beneficio-item ${b.texto === beneficioSeleccionado.texto
                      ? "beneficio-item-active"
                      : ""
                    }`}
                  style={{
                    cursor: "pointer",
                    background:
                      b.texto === beneficioSeleccionado.texto
                        ? "rgba(218,123,25,0.12)"
                        : "#fff",
                    borderLeft:
                      b.texto === beneficioSeleccionado.texto
                        ? "4px solid #DA7B19"
                        : "4px solid transparent",
                    fontSize: "1.15rem",
                    fontWeight: 500,
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <i
                    className={`bi ${b.icono} me-3`}
                    style={{ fontSize: "1.5rem", color: "#DA7B19" }}
                  />
                  {b.texto}
                </Motion.li>
              ))}
            </Motion.ul>

            <Motion.a
              href="https://wa.me/526672729302?text=Quiero%20una%20demo%20del%20sistema"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                openWhatsApp({
                  intent: "demo",
                  text: "Quiero una demo del sistema",
                  source: "caracteristicas_demo",
                });
              }}
              className="btn btn-warning mt-4 w-100 fw-bold py-2"
              style={{ fontSize: "1.1rem" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 250, damping: 22 }}
            >
              Solicitar una demo
            </Motion.a>
          </Motion.div>

          <Motion.div
            style={{
              width: "300px",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              marginRight: "1rem",
            }}
            layout
          >
            {cartasPerfil.map(({ titulo, imagen }, idx) => (
              <Motion.div
                key={idx}
                className="card h-100 shadow-sm rounded-4 overflow-hidden"
                whileHover={{
                  y: -4,
                  boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <img
                  src={imagen}
                  alt={titulo}
                  className="card-img-top"
                  style={{ objectFit: "cover", height: "100%", width: "100%" }}
                />
              </Motion.div>
            ))}
          </Motion.div>

          <AnimatePresence mode="wait">
            <Motion.div
              key={srcImagenDerecha}
              className="text-center"
              style={{ marginLeft: "auto" }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              <img
                src={srcImagenDerecha}
                alt={beneficioSeleccionado.texto}
                className="rounded-4 shadow-sm"
                style={{ width: "400px", height: "auto", maxHeight: "670px" }}
              />
            </Motion.div>
          </AnimatePresence>
        </div>
      </Motion.div>
    </section>
  );
}
