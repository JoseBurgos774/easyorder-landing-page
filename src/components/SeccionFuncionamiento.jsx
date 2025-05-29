// src/components/Funcionamiento.jsx
import React, { useState, useEffect } from "react";
import useOnScreen from "../hooks/useOnScreen"; // ← hook de scroll
import CarruselPromocional from "./Carrusel";
import EscanerCombinado from "./Funcionamiento/ScannerQR";

const imagenes = [
  { id: 1, ruta: "/image1.png" },
  { id: 2, ruta: "/image2.png" },
  { id: 3, ruta: "/image3.png" },
  { id: 4, ruta: "/image4.png" },
];

export default function SeccionFuncionamiento() {
  const [dimensionesTarjeta, setDimensionesTarjeta] = useState({
    ancho: 300,
    alto: 600,
  });

  const [userVideoRef, userVideoVis] = useOnScreen(0.2);
  const [userScanRef, userScanVis] = useOnScreen(0.2);
  const [admCarrRef, admCarrVis] = useOnScreen(0.2);
  const [admVideoRef, admVideoVis] = useOnScreen(0.2);

  useEffect(() => {
    const actualizarDim = () =>
      setDimensionesTarjeta({ ancho: 300, alto: 600 });
    actualizarDim();
    window.addEventListener("resize", actualizarDim);
    return () => window.removeEventListener("resize", actualizarDim);
  }, []);

  const elementosCarrusel = imagenes.map(({ id, ruta }) => ({
    titulo: `Producto ${id}`,
    tipo: "imagen",
    src: ruta,
    enlace: "#",
  }));

  return (
    <section id="funcionamiento" className="container py-5 text-white">
      <h1 className="text-center mb-2" style={{ color: "#DA7B19" }}>
        Funcionamiento
      </h1>
      <div className="row">
        {/* ------------------ USUARIO ------------------ */}
        <hr
          className="mx-auto my-1"
          style={{
            border: 0,
            height: "10px",
            background:
              "linear-gradient(to right, transparent, #DA7B19, transparent)",
            width: "100%",
            maxWidth: "1200px",
          }}
        />

        <h3 className="text-center mb-1">Usuario - ¿Como funciona para ti?</h3>
        <hr
          className="mx-auto my-1 mb-4"
          style={{
            border: 0,
            height: "10px",
            background:
              "linear-gradient(to right, transparent, #DA7B19, transparent)",
            width: "100%",
            maxWidth: "1200px",
          }}
        />

        {/* Vídeo (solo md+) */}
        <div
          ref={userVideoRef}
          className={`d-none d-md-flex col-md-6 align-items-center justify-content-center mb-5 mb-md-0
                     fade-up ${userVideoVis ? "show" : ""}`}
        >
          <div
            className="shadow-lg rounded-4 overflow-hidden bg-black"
            style={{
              maxWidth: 600,
              height: 500,
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <video
              src="/Videos/Cliente-1.mp4"
              controls
              autoPlay
              muted
              loop
              playsInline
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>

        {/* Escáner */}
        <div
          ref={userScanRef}
          className={`col-12 col-md-6 d-flex align-items-center justify-content-center pb-3 mb-5 mb-md-0
                     fade-up ${userScanVis ? "show" : ""}`}
        >
          <div
            className="shadow-lg rounded-4 overflow-hidden"
            style={{
              width: dimensionesTarjeta.ancho,
              height: dimensionesTarjeta.alto,
            }}
          >
            <EscanerCombinado />
          </div>
        </div>

        {/* -------------- PERSONAL / ADMIN -------------- */}
        <hr
          className="mx-auto my-1"
          style={{
            border: 0,
            height: "10px",
            background:
              "linear-gradient(to right, transparent, #DA7B19, transparent)",
            width: "100%",
            maxWidth: "1200px",
          }}
        />
        <h3 className="text-center mb-2">Personal/Administrador</h3>
        <hr
          className="mx-auto my-1 mb-4"
          style={{
            border: 0,
            height: "10px",
            background:
              "linear-gradient(to right, transparent, #DA7B19, transparent)",
            width: "100%",
            maxWidth: "1200px",
          }}
        />

        {/* Carrusel */}
        <div
          ref={admCarrRef}
          className={`col-12 col-md-6 d-flex align-items-center justify-content-center mb-5 mb-md-0
                     fade-up ${admCarrVis ? "show" : ""}`}
        >
          <div
            className="shadow-lg rounded-4 overflow-hidden"
            style={{
              width: dimensionesTarjeta.ancho,
              height: dimensionesTarjeta.alto,
            }}
          >
            <CarruselPromocional
              items={elementosCarrusel}
              wrapperStyle={{
                width: dimensionesTarjeta.ancho,
                height: dimensionesTarjeta.alto,
              }}
            />
          </div>
        </div>

        {/* Vídeo (solo md+) */}
        <div
          ref={admVideoRef}
          className={`d-none d-md-flex col-md-6 align-items-center justify-content-center
                     fade-up ${admVideoVis ? "show" : ""}`}
        >
          <div
            className="shadow-lg rounded-4 overflow-hidden bg-black"
            style={{
              maxWidth: 600,
              height: 500,
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <video
              src="/Videos/Restaurantes.mp4"
              controls
              autoPlay
              muted
              loop
              playsInline
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
