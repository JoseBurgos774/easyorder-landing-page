// src/components/Contacto.jsx
import React, { useState } from "react";
import { send } from "@emailjs/browser";
import useOnScreen from "../hooks/useOnScreen.js";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
} from "../config.js";

export default function SeccionContacto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    restaurante: "",
    mensaje: "",
  });
  const [enviado, setEnviado] = useState(false);
  const [ref, isVisible] = useOnScreen(0.2);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    const params = {
      nombre: formulario.nombre,
      correo: formulario.correo,
      restaurante: formulario.restaurante,
      mensaje: formulario.mensaje,
      time: new Date().toLocaleString(),
    };

    try {
      await send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        params,
        EMAILJS_PUBLIC_KEY
      );
      setEnviado(true);
      setTimeout(() => setEnviado(false), 4000);
      setFormulario({ nombre: "", correo: "", restaurante: "", mensaje: "" });
    } catch (error) {
      console.error("Error al enviar el correo:", error);
    }
  };

  return (
    <section
      id="contacto"
      className="py-5 d-flex align-items-center"
      style={{
        background: `
          linear-gradient(
            to right,
            rgba(15,12,14,0.95) 35%,
            rgba(43,30,39,0.6) 60%,
            rgba(43,30,39,0.1) 100%
          ),
          url('/qrcode fondo.jpg') center/cover no-repeat
        `,
        minHeight: "80vh",
      }}
    >
      <div className="container-fluid p-5">
        <div className="row align-items-center g-5">
          <div
            ref={ref}
            className={`col-12 col-md-4 d-flex justify-content-start fade-up ${
              isVisible ? "show" : ""
            }`}
          >
            <div className="bg-white rounded-4 shadow p-4">
              <h2
                className="fw-bold mb-3 text-center"
                style={{ color: "#2B1E27" }}
              >
                ¿Listo para digitalizar tu restaurante?
              </h2>
              <p className="text-center mb-4" style={{ color: "#DA7B19" }}>
                Déjanos tus datos y te escribiremos en menos de 24h. ¡Estamos
                listos para ayudarte!
              </p>

              {enviado && (
                <div className="alert alert-success text-center py-2">
                  ¡Gracias! Pronto nos pondremos en contacto contigo.
                </div>
              )}

              <form onSubmit={manejarEnvio} autoComplete="off">
                <div className="mb-3">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#2B1E27" }}
                  >
                    Nombre
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    value={formulario.nombre}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#2B1E27" }}
                  >
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    name="correo"
                    className="form-control"
                    value={formulario.correo}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#2B1E27" }}
                  >
                    Restaurante (opcional)
                  </label>
                  <input
                    type="text"
                    name="restaurante"
                    className="form-control"
                    value={formulario.restaurante}
                    onChange={manejarCambio}
                  />
                </div>

                <div className="mb-3">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#2B1E27" }}
                  >
                    Mensaje
                  </label>
                  <textarea
                    name="mensaje"
                    rows={3}
                    className="form-control"
                    value={formulario.mensaje}
                    onChange={manejarCambio}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn w-100 fw-bold py-2 mb-2"
                  style={{
                    backgroundColor: "#DA7B19",
                    color: "#fff",
                    fontSize: "1.2rem",
                  }}
                >
                  Enviar mensaje
                </button>

                <a
                  href={`https://wa.me/5216672729900?text=Hola,%20me%20interesa%20modernizar%20mi%20restaurante`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-100 fw-bold py-2 d-flex align-items-center justify-content-center gap-2"
                  style={{
                    backgroundColor: "#25D366",
                    color: "#fff",
                    fontSize: "1.1rem",
                  }}
                >
                  <WhatsAppIcon /> Enviar por WhatsApp
                </a>
              </form>

              <p
                className="text-center mt-3 text-muted"
                style={{ fontSize: "0.85rem" }}
              >
                🔒 Tus datos están seguros. Nunca compartiremos tu información.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
