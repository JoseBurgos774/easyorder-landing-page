"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";

interface MetricCardProps {
  titulo: string;
  valor: string | number;
  cambio?: number; // Porcentaje de cambio vs ayer
  icono: LucideIcon;
  color?: string;
  formato?: "moneda" | "numero" | "porcentaje";
  delay?: number;
  isDark?: boolean;
  subtexto?: string;
}

export default function MetricCard({
  titulo,
  valor,
  cambio,
  icono: Icon,
  subtexto,
  formato = "numero",
  delay = 0,
  isDark = false,
}: MetricCardProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === "string") return val;

    switch (formato) {
      case "moneda":
        return `$${val.toLocaleString("es-MX")}`;
      case "porcentaje":
        return `${val}%`;
      default:
        return val.toLocaleString("es-MX");
    }
  };

  // Valor formateado (se mostrará completo sin reducir fuente ni saltar línea)
  const formattedValue = formatValue(valor);

  const isPositive = cambio && cambio > 0;
  const isNegative = cambio && cambio < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={cn(
        "relative rounded-xl p-4 shadow-soft hover:shadow-lg transition-shadow",
        isDark
          ? "bg-neutral-900 border border-neutral-800"
          : "bg-white border-neutral-200 border"
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <p
          className={cn(
            "text-sm",
            isDark ? "text-neutral-300" : "text-neutral-600"
          )}
        >
          {titulo}
        </p>
        <div
          className={cn(
            "right-0 top-0 z-5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary-orange/15 ring-1 ring-primary-orange/30"
          )}
        >
          <Icon
            className={cn(
              "h-4 w-4",
              isDark ? "text-primary-orange" : "text-primary-orange"
            )}
          />
        </div>
      </div>

      {/* Encabezado numérico */}
      <div className="relative mb-2">
        <p
          className={cn(
            "text-3xl font-bold gradient-text whitespace-nowrap pr-12 leading-tight"
          )}
        >
          {formattedValue}
        </p>
        {subtexto && (
          <p
            className={cn(
              "text-xs mt-2",
              isDark ? "text-neutral-400" : "text-neutral-600"
            )}
          >
            {subtexto}
          </p>
        )}
      </div>

      <div className="flex items-start justify-between mb-4">
        {cambio !== undefined && (
          <p
            className={cn(
              "text-xs mt-2",
              isDark ? "text-neutral-400" : "text-neutral-500"
            )}
          >
            vs ayer
          </p>
        )}
        {cambio !== undefined && cambio !== 0 && (
          <div
            className={cn(
              "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold",
              isPositive &&
                (isDark
                  ? "bg-green-700/20 text-green-300"
                  : "bg-green-100 text-green-700"),
              isNegative &&
                (isDark
                  ? "bg-red-700/20 text-red-300"
                  : "bg-red-100 text-red-700")
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{Math.abs(cambio)}%</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
