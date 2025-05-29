import React, { useState, useEffect, useRef } from "react";

export default function BarraNavegacion() {
  const [desplazado, setDesplazado] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [esMovil, setEsMovil] = useState(window.innerWidth < 992);

  /* --- referencia al contenedor de la barra --- */
  const navbarRef = useRef(null);

  /* ----------- listeners scroll y resize ---------- */
  useEffect(() => {
    const onScroll = () => setDesplazado(window.scrollY > 0);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => setEsMovil(window.innerWidth < 992);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ----------- bootstrap collapse ---------- */
  useEffect(() => {
    const panel = document.getElementById("navbarNav");
    if (!panel) return;
    const showHandler = () => setMenuAbierto(true);
    const hideHandler = () => setMenuAbierto(false);
    panel.addEventListener("show.bs.collapse", showHandler);
    panel.addEventListener("hide.bs.collapse", hideHandler);
    return () => {
      panel.removeEventListener("show.bs.collapse", showHandler);
      panel.removeEventListener("hide.bs.collapse", hideHandler);
    };
  }, []);

  /* ----------- cerrar al clicar fuera ---------- */
  useEffect(() => {
    if (!menuAbierto) return; // sólo cuando está abierto
    const onClickOutside = (e) => {
      if (navbarRef.current && !navbarRef.current.contains(e.target)) {
        cerrarMenuSiMovil(); // cierra si el clic fue fuera
      }
    };
    document.addEventListener("click", onClickOutside);
    document.addEventListener("touchstart", onClickOutside);
    return () => {
      document.removeEventListener("click", onClickOutside);
      document.removeEventListener("touchstart", onClickOutside);
    };
  }, [menuAbierto, esMovil]);

  /* ----------- helpers ---------- */
  const cerrarMenuSiMovil = () => {
    if (esMovil) {
      const menu = document.getElementById("navbarNav");
      const bsCollapse = window.bootstrap.Collapse.getInstance(menu);
      if (bsCollapse) bsCollapse.hide();
    }
  };

  const scrollConOffset = (id) => {
    const elemento = document.getElementById(id);
    if (elemento) {
      const yOffset = -80;
      const y =
        elemento.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      cerrarMenuSiMovil();
    }
  };

  /* ----------- estilos dinámicos ---------- */
  const arribaEnMovilSinMenu = esMovil && !desplazado && !menuAbierto;
  const fondoRGBA = desplazado
    ? "rgba(255,255,255,0.8)"
    : "rgba(255,255,255,0.25)";
  const backColor = arribaEnMovilSinMenu ? "transparent" : fondoRGBA;
  const blurValor = arribaEnMovilSinMenu ? "none" : "blur(3px) saturate(160%)";
  const colorEnlace = desplazado ? "#222" : "#fff";
  const filtroToggler = desplazado ? "invert(0)" : "invert(1)";

  const estiloCTA = {
    padding: "0.5rem 1.25rem",
    backgroundColor: "rgba(255,255,255,0.1)",
    border: `1px solid ${colorEnlace}`,
    borderRadius: "9999px",
    color: colorEnlace,
    fontSize: "1rem",
    fontWeight: "500",
    backdropFilter: "blur(2px) saturate(160%)",
    WebkitBackdropFilter: "blur(2px) saturate(160%)",
    transition: "all .3s ease",
    pointerEvents: "all",
  };

  return (
    <>
      <style>{`
        .navbar-wrapper {
          position:fixed; top:0.75rem; left:0; right:0; z-index:1030;
          display:flex; justify-content:center; pointer-events:none;
        }
        .navbar-glass {
          pointer-events:all; width:100%; max-width:1300px; border-radius:14px;
          border:1px solid rgba(255,255,255,0.3);
          box-shadow:0 4px 16px rgba(0,0,0,0.08);
          transition:background-color .3s, backdrop-filter .3s;
        }
        @media(max-width:991.98px) {
          .navbar-glass { flex-direction:column; border:none; }
          .navbar-nav           { align-items:center !important; }
          .navbar-nav .nav-item { margin-left:0 !important; margin-right:0 !important; }
        }

        @media (hover:hover) and (pointer:fine) {
          .navbar-nav .nav-link {
            position:relative; transition:color .25s, transform .25s;
          }
          .navbar-nav .nav-link::after {
            content:''; position:absolute; left:50%; bottom:-2px;
            transform:translateX(-50%) scaleX(0);
            width:80%; height:2px; background:#DA7B19;
            transition:transform .25s ease-out; transform-origin:center;
          }
          .navbar-nav .nav-link:hover,
          .navbar-nav .nav-link:focus {
            color:#DA7B19 !important; transform:scale(1.03);
          }
          .navbar-nav .nav-link:hover::after,
          .navbar-nav .nav-link:focus::after {
            transform:translateX(-50%) scaleX(1);
          }
        }
      `}</style>

      <div className="navbar-wrapper">
        <nav
          ref={navbarRef}
          className="navbar navbar-glass navbar-expand-lg px-3 px-md-5"
          style={{
            backgroundColor: backColor,
            backdropFilter: blurValor,
            WebkitBackdropFilter: blurValor,
          }}
        >
          <div className="container-fluid px-0">
            {/* -------- logo -------- */}
            <button
              className="navbar-brand btn btn-link d-flex align-items-center p-0"
              onClick={() => scrollConOffset("inicio")}
              style={{ color: colorEnlace, textDecoration: "none" }}
            >
              <img src="/logoNexgen.png" width="40" alt="Nexgen" />
            </button>

            {/* -------- toggler -------- */}
            <button
              className="navbar-toggler border-0"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Alternar navegación"
              style={{ filter: filtroToggler }}
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* -------- menú -------- */}
            <div
              className="collapse navbar-collapse justify-content-center"
              id="navbarNav"
            >
              {/* botón CTA visible solo en móvil */}
              <div className="d-lg-none w-100 d-flex justify-content-center mb-2">
                <button
                  type="button"
                  onClick={() => scrollConOffset("contacto")}
                  style={estiloCTA}
                >
                  iniciar sesión
                </button>
              </div>

              <ul className="navbar-nav text-center">
                {[
                  { texto: "INICIO", id: "inicio" },
                  { texto: "CARACTERISTICAS", id: "caracteristicas" },
                  { texto: "FUNCIONAMIENTO", id: "funcionamiento" },
                  { texto: "PRECIOS", id: "precios" },
                  { texto: "FAQ", id: "faq" },
                  { texto: "BLOG", id: "blog" },
                  { texto: "CONTACTO", id: "contacto" },
                ].map(({ texto, id }) => (
                  <li key={texto} className="nav-item mx-2 my-2 my-lg-0">
                    <button
                      className="nav-link btn btn-link p-0"
                      onClick={() => scrollConOffset(id)}
                      style={{ color: colorEnlace, textDecoration: "none" }}
                    >
                      {texto}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* -------- CTA escritorio -------- */}
            <button
              className="d-none d-lg-inline-flex"
              type="button"
              onClick={() =>
                window.open(
                  "http://my-easyorder-frontend.s3-website.us-east-2.amazonaws.com/login",
                  "_blank",
                  "noopener"
                )
              }
              style={estiloCTA}
            >
              Iniciar sesión
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
