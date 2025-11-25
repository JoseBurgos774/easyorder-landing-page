"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type DemoMesa = {
  id: number;
  numero: number;
  posX: number;
  posY: number;
  forma: "circulo" | "cuadrado" | "rect";
  tamanio: "S" | "M" | "L";
  orientacion?: "horizontal" | "vertical"; // aplica a rect
};

const GRID_SIZE = 20;
const PADDING = 40;
const MIN_WIDTH = 800;
const MIN_HEIGHT = 600;

function mesaSizePx(mesa: DemoMesa): {
  ancho: number;
  altura: number;
  borderRadius: string;
} {
  // Mantiene la misma lógica visual que el proyecto de admin, simplificada para demo
  if (mesa.forma === "circulo" || mesa.forma === "cuadrado") {
    const side = mesa.tamanio === "S" ? 60 : mesa.tamanio === "M" ? 80 : 100;
    return {
      ancho: side,
      altura: side,
      borderRadius: mesa.forma === "circulo" ? "50%" : "12px",
    };
  }
  // Rectangular
  if (mesa.orientacion === "vertical") {
    if (mesa.tamanio === "S")
      return { ancho: 50, altura: 80, borderRadius: "12px" };
    if (mesa.tamanio === "M")
      return { ancho: 60, altura: 100, borderRadius: "12px" };
    return { ancho: 60, altura: 120, borderRadius: "12px" };
  }
  // horizontal
  if (mesa.tamanio === "S")
    return { ancho: 80, altura: 50, borderRadius: "12px" };
  if (mesa.tamanio === "M")
    return { ancho: 100, altura: 60, borderRadius: "12px" };
  return { ancho: 120, altura: 60, borderRadius: "12px" };
}

function snap(n: number): number {
  return Math.round(n / GRID_SIZE) * GRID_SIZE;
}

export function generateDemoMesas(sucursalId: string): DemoMesa[] {
  // Layout preferido: 4 filas separadas, 8 mesas por fila (32 mesas), todas tamaño 'M'
  // Per-sucursal: variaciones deterministas (offsets/espaciado/pasillo) manteniendo filas alternadas por forma
  const ROWS = 4;
  const COLS = 8;

  // Hash simple del id para variar sutilmente por sucursal
  const hash = Array.from(sucursalId).reduce(
    (acc, ch) => acc + ch.charCodeAt(0),
    0
  );
  const variant = Math.abs(hash) % 3; // 0,1,2

  // Variaciones deterministas
  const baseStartX = [50, 60, 70][variant];
  const baseStartY = 60;
  const baseSpacingX = [110, 120, 130][variant]; // tras snap -> 100/120/140 aprox
  const spacingY = 70;
  const rowGapExtra = 70;
  const aisleCol = variant === 0 ? -1 : variant === 1 ? 3 : 4; // -1 sin pasillo
  const aisleExtraX = 60;

  // ¿Qué forma inicia la fila 0? (alternará por fila de todos modos)
  const row0IsSquare = hash % 2 === 0;

  const mesas: DemoMesa[] = [];
  let num = 1;
  for (let r = 0; r < ROWS; r++) {
    const y = baseStartY + r * spacingY + r * rowGapExtra; // gap adicional por fila
    const rowIsSquare = r % 2 === 0 ? row0IsSquare : !row0IsSquare;
    for (let c = 0; c < COLS; c++) {
      const extraX = aisleCol >= 0 && c > aisleCol ? aisleExtraX : 0; // pasillo a mitad de fila
      const x = baseStartX + c * baseSpacingX + extraX;

      // Forma uniforme por fila (cuadrados en una fila, círculos en la siguiente)
      const forma: DemoMesa["forma"] = rowIsSquare ? "cuadrado" : "circulo";
      const orientacion: DemoMesa["orientacion"] | undefined = undefined; // sin rectángulos para respetar preferencia

      const tamanio: DemoMesa["tamanio"] = "M";

      mesas.push({
        id: num,
        numero: num,
        posX: snap(x),
        posY: snap(y),
        forma,
        tamanio,
        orientacion,
      });
      num++;
    }
  }

  return mesas;
}

export default function MesasMapDemo({
  mesas,
  altura = 520,
  isDark = true,
}: {
  mesas: DemoMesa[];
  altura?: number;
  isDark?: boolean;
}) {
  // Calcular el tamaño mínimo requerido del canvas con relleno
  const { ancho, alto } = React.useMemo(() => {
    let w = MIN_WIDTH;
    let h = MIN_HEIGHT;
    mesas.forEach((m) => {
      const { ancho, altura } = mesaSizePx(m);
      w = Math.max(w, m.posX + ancho);
      h = Math.max(h, m.posY + altura);
    });
    return { ancho: w + PADDING, alto: h + PADDING };
  }, [mesas]);

  const baseColor = isDark ? "#16A34A" : "#16A34A"; // verde
  const borderGlow = "rgba(74, 222, 128, 0.55)";

  return (
    <div
      className={cn(
        "relative overflow-auto rounded-xl border",
        isDark
          ? "border-neutral-800 bg-neutral-950"
          : "border-neutral-200 bg-neutral-50"
      )}
      style={{ width: "100%", height: `${altura}px` }}
    >
      <div
        className="relative"
        style={{
          width: `${ancho}px`,
          height: `${alto}px`,
          minWidth: "100%",
          minHeight: "100%",
          backgroundImage: isDark
            ? "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)"
            : "radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)",
          backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
          backgroundColor: isDark ? "#0b0b0b" : "#f9fafb",
        }}
      >
        {mesas.map((mesa) => {
          const sz = mesaSizePx(mesa);
          return (
            <div
              key={mesa.id}
              className="absolute select-none"
              style={{
                left: mesa.posX,
                top: mesa.posY,
                width: sz.ancho,
                height: sz.altura,
                borderRadius: sz.borderRadius,
                // mesa visual
                backgroundColor: baseColor,
                boxShadow: `0 4px 16px rgba(0,0,0,0.35), 0 0 0 2px ${borderGlow}`,
                border: `2px solid ${borderGlow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: 700,
                userSelect: "none",
              }}
              title={`Mesa ${mesa.numero}`}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  borderRadius: "inherit",
                  background: isDark
                    ? "radial-gradient(140px 100px at 25% 18%, rgba(255,255,255,0.18), transparent 60%)"
                    : "radial-gradient(140px 100px at 25% 18%, rgba(255,255,255,0.22), transparent 60%)",
                }}
              />
              <span className="relative z-10">{mesa.numero}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
