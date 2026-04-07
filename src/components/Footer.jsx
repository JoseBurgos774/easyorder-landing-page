import React from "react";

const Footer = () => (
  <footer className="text-light pt-5 pb-4" style={{ backgroundColor: "#2B1E27" }}>
    <div className="container">
      <div className="row gy-4">

        {/* Sobre EasyOrder */}
        <div className="col-12 col-md-4">
          <h5 className="fw-bold">easyorder</h5>
          <p className="small">
            Ordena fácil y disfruta más con nuestra plataforma. Síguenos en redes para estar al día con nuestras actualizaciones.
          </p>
        </div>

        {/* Enlaces rápidos */}
        <div className="col-6 col-md-2">
          <h6 className="fw-semibold">Enlaces</h6>
          <ul className="list-unstyled small">
            {["Inicio", "Servicios", "Sectores", "Sobre Nosotros"].map((item, idx) => (
              <li key={idx}>
                <a href="#" className="text-light text-decoration-none d-block py-1">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Recursos */}
        <div className="col-6 col-md-2">
          <h6 className="fw-semibold">Recursos</h6>
          <ul className="list-unstyled small">
            <li>
              <a href="https://maps.app.goo.gl/TfNGFSL1PBFR4Jcc9" className="text-light text-decoration-none d-block py-1" target="_blank" rel="noopener noreferrer">
                Dónde encontrarnos
              </a>
            </li>
            {["FAQ", "Soporte", "Contacto"].map((item, idx) => (
              <li key={idx}>
                <a href="#" className="text-light text-decoration-none d-block py-1">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Redes Sociales */}
        <div className="col-12 col-md-4">
          <h6 className="fw-semibold mb-2">Síguenos</h6>
          <div className="d-flex gap-3">
            <a href="https://www.facebook.com/EasyOrderhub/" className="text-light fs-4" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="bi bi-facebook" />
            </a>
            <a href="https://x.com/easy_order_mx" className="text-light fs-4" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <i className="bi bi-twitter" />
            </a>
            <a href="https://www.instagram.com/easyorder_mx/" className="text-light fs-4" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="bi bi-instagram" />
            </a>
            <a href="https://www.linkedin.com/company/easy-order-mx" className="text-light fs-4" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="bi bi-linkedin" />
            </a>
          </div>
        </div>
      </div>

      {/* Línea divisoria */}
      <hr className="border-secondary my-4" />

      {/* Botones de descarga (opcional) */}
      <div className="row mb-3">
        <div className="col text-center">
          <p className="mb-2">Descarga nuestra app:</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a href="https://play.google.com" target="_blank" rel="noopener noreferrer">
              <img src="/svg/google-play-badge.svg" alt="Disponible en Google Play" style={{ height: "48px" }} />
            </a>
            <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer">
              <img src="/svg/app-store-badge.svg" alt="Disponible en App Store" style={{ height: "48px" }} />
            </a>
          </div>
        </div>
      </div>

      {/* Derechos reservados */}
      <div className="row">
        <div className="col text-center small">
          &copy; {new Date().getFullYear()} easyorder. Todos los derechos reservados.
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
