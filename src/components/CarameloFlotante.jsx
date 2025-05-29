// src/components/CarameloFlotante.jsx
import React from "react";

/**
 * <CarameloFlotante />
 * Props:
 *  - src: ruta de la imagen
 *  - top: posición TOP en px
 *  - left: posición LEFT en px
 *  - size (opcional): ancho en px (la altura se calcula automáticamente)
 */
export default function CarameloFlotante({ src, top, left, size = 80 }) {
  return (
    <img
      src={src}
      alt=""
      style={{
        position: "absolute",
        top: top,
        left: left,
        width: size,
        height: "auto",
        pointerEvents: "none",
      }}
    />
  );
}
