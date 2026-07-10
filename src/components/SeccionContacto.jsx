// src/components/Contacto.jsx
/**
 * @author : Fabián Artemio Ibarra Rodríguez
 * @description : Componente de contacto para la sección de contacto de la página,
 * que permite a los usuarios enviar un mensaje y contactar por WhatsApp.
 * @updated_at : 04/08/2025
 */

import { send } from "@emailjs/browser";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import React, { useEffect, useState } from "react";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
} from "../config.js";
import useOnScreen from "../hooks/useOnScreen.js";
import { trackContactFormSubmit as trackFBContact, trackWhatsAppClick as trackFBWhatsApp } from "../lib/facebook-pixel";
import { trackCBQContact, trackCBQContactFormInteraction } from "../lib/signals-gateway";
import { buildWhatsAppUrl } from "../lib/whatsapp";

export default function SeccionContacto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    restaurante: "",
    mensaje: "",
  });
  const [enviado, setEnviado] = useState(false);
  const [ref, isVisible] = useOnScreen(0.2);
  const [hubspotFormLoaded, setHubspotFormLoaded] = useState(false);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();

    // Enviar por EmailJS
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

      // Track en Facebook Pixel
      trackFBContact({
        nombre: formulario.nombre,
        correo: formulario.correo,
        restaurante: formulario.restaurante,
      });

      // Track en Signals Gateway
      trackCBQContact({
        contentName: 'Contact Form',
        contactMethod: 'email',
        value: 50,
        source: 'contact_section'
      });

      // También enviar por HubSpot si está disponible
      if (window.hbspt && hubspotFormLoaded) {
        // Separar nombre en nombre y apellidos
        const nombreParts = formulario.nombre.trim().split(' ');
        const nombre = nombreParts[0] || '';
        const apellidos = nombreParts.slice(1).join(' ') || '';

        window.hbspt.forms.getForm({
          portalId: "50326574",
          formId: "a05edaeb-188b-445a-b677-700f5c7f9cf8"
        }).then((form) => {
          if (form) {
            const hubspotData = {
              nombre: nombre,
              apellidos: apellidos,
              email: formulario.correo,
              company: formulario.restaurante,
              message: formulario.mensaje
            };
            form.submit(hubspotData);
          }
        }).catch((error) => {
          console.warn("No se pudo enviar a HubSpot:", error);
        });
      }

      setEnviado(true);
      setTimeout(() => setEnviado(false), 4000);
      setFormulario({ nombre: "", correo: "", restaurante: "", mensaje: "" });
    } catch (error) {
      console.error("Error al enviar el correo:", error);
    }
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "//js.hsforms.net/forms/embed/v2.js";
    script.type = "text/javascript";
    script.charset = "utf-8";
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          portalId: "50326574",
          formId: "a05edaeb-188b-445a-b677-700f5c7f9cf8",
          region: "na1",
          target: "#hubspotForm",
          onFormReady: () => {
            setHubspotFormLoaded(true);
            // Ocultar el formulario de HubSpot ya que usaremos el nuestro
            const hubspotContainer = document.getElementById("hubspotForm");
            if (hubspotContainer) {
              hubspotContainer.style.display = "none";
            }
          }
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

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
            className={`col-12 col-md-4 d-flex justify-content-start fade-up ${isVisible ? "show" : ""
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
                  {hubspotFormLoaded && <small className="d-block mt-1">✅ Enviado correctamente</small>}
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
                    onFocus={() => {
                      trackCBQContactFormInteraction({
                        formType: 'contact',
                        interactionType: 'field_focus'
                      });
                    }}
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
                  Enviar mensaje {hubspotFormLoaded}
                </button>

                <a
                  href={`https://wa.me/526672729302?text=Hola,%20me%20interesa%20modernizar%20mi%20restaurante`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-100 fw-bold py-2 d-flex align-items-center justify-content-center gap-2"
                  onClick={(e) => {
                    e.preventDefault();
                    trackFBWhatsApp('contact_form');
                    trackCBQContact({
                      contentName: 'WhatsApp Contact',
                      contactMethod: 'whatsapp',
                      value: 75,
                      source: 'contact_form'
                    });
                    // Mensaje dinamico con fuente + intencion desde los UTM.
                    window.open(
                      buildWhatsAppUrl({
                        intent: 'modernizar_restaurante',
                        text: 'Hola, me interesa modernizar mi restaurante',
                      }),
                      '_blank',
                      'noopener,noreferrer'
                    );
                  }}
                  style={{
                    backgroundColor: "#25D366",
                    color: "#fff",
                    fontSize: "1.1rem",
                  }}
                >
                  <WhatsAppIcon /> Enviar por WhatsApp
                </a>
              </form>

              <div id="hubspotForm"></div>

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
