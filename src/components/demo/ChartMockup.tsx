"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  LineChart as ReLineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart as ReBarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
} from "recharts";

interface TopListItem {
  id?: string | number;
  label: string; // nombre
  vendidos?: number; // unidades vendidas
  ingresos?: number; // monto en moneda (opcional)
}

interface ChartMockupProps {
  type: "line" | "bar" | "pie" | "toplist";
  data: Array<{ label: string; value: number; color?: string }>;
  title?: string;
  subtitle?: string;
  height?: number;
  isDark?: boolean;
  // Opcional: datos ricos para la lista Top (si no se pasan, derivamos de data)
  listItems?: TopListItem[];
  // Opcional: mostrar mensaje de error tipo permisos
  errorCode?: string; // e.g., "403"
}

export default function ChartMockup({
  type,
  data,
  title,
  subtitle,
  height = 300,
  isDark = false,
  listItems,
  errorCode,
}: ChartMockupProps) {
  // Measure container width manually to avoid ResponsiveContainer issues in iframes
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [chartWidth, setChartWidth] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    // Initial measure
    const rect = el.getBoundingClientRect();
    setChartWidth(rect.width);

    // Observe size changes without triggering loops
    const ro = new (window as any).ResizeObserver((entries: any[]) => {
      const entry = entries[0];
      const w = entry.contentRect?.width ?? el.getBoundingClientRect().width;
      setChartWidth((prev) => (Math.abs(prev - w) > 1 ? w : prev));
    });
    try {
      ro.observe(el);
    } catch {}

    // Also listen to window resize (for iframe resize events)
    const handle = () => {
      const w = el.getBoundingClientRect().width;
      setChartWidth((prev) => (Math.abs(prev - w) > 1 ? w : prev));
    };
    window.addEventListener("resize", handle);

    return () => {
      try {
        ro.disconnect();
      } catch {}
      window.removeEventListener("resize", handle);
    };
  }, []);
  // Force a resize once on mount to help Recharts measure width in some layouts
  // (e.g., inside grid/flex containers).
  // Safe on client only because of "use client" at top.
  useEffect(() => {
    const id = setTimeout(() => {
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("resize"));
      }
    }, 0);
    return () => clearTimeout(id);
  }, []);
  // Adapt data to recharts expected keys like in the snippet
  const chartData = data.map((d) => ({
    fecha: d.label,
    valor: d.value,
    color: d.color,
  }));

  const isCurrency = Boolean(
    title &&
      (title.includes("Ventas") ||
        title.includes("Ingreso") ||
        title.toLowerCase().includes("ticket"))
  );
  const isClientes = Boolean(title && title.toLowerCase().includes("cliente"));
  const gridStroke = isDark ? "#333" : "#eee";

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: 0,
    }).format(n || 0);

  // Read Tailwind-exposed CSS variables for primary/gradient colors
  const [twColors, setTwColors] = useState({
    from: "#FFC107",
    mid: "#FF8C00",
    to: "#E74C3C",
    primary: "#FF8C00",
    alt1: "#FFC107",
    alt2: "#E74C3C",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = getComputedStyle(document.documentElement);
    const from =
      (root.getPropertyValue("--eo-gradient-from") || "").trim() || "#FFC107";
    const mid =
      (root.getPropertyValue("--eo-gradient-mid") || "").trim() || "#FF8C00";
    const to =
      (root.getPropertyValue("--eo-gradient-to") || "").trim() || "#E74C3C";
    const p =
      (root.getPropertyValue("--eo-primary-orange") || "").trim() || mid;
    const y =
      (root.getPropertyValue("--eo-primary-yellow") || "").trim() || from;
    const r = (root.getPropertyValue("--eo-primary-red") || "").trim() || to;
    setTwColors({ from, mid, to, primary: p, alt1: y, alt2: r });
  }, []);

  const piePalette = useMemo(
    () => [
      twColors.primary,
      twColors.alt1,
      twColors.alt2,
      "#45B7D1",
      "#96CEB4",
    ],
    [twColors]
  );

  return (
    <div
      className={cn(
        "rounded-xl p-6 shadow-soft",
        isDark
          ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
          : "bg-white border border-neutral-200 text-neutral-900"
      )}
    >
      {title && <h4 className="font-bold text-lg mb-1">{title}</h4>}
      {subtitle && (
        <p
          className={cn(
            "text-xs mb-4",
            isDark ? "text-gray-400" : "text-gray-500"
          )}
        >
          {subtitle}
        </p>
      )}

      {/* Top list variant (Productos más vendidos) */}
      {type === "toplist" ? (
        <div className="w-full">
          {errorCode === "403" ? (
            <div
              className={cn(
                "text-center py-8",
                isDark ? "text-gray-400" : "text-gray-500"
              )}
            >
              . No tienes permisos para ver los productos con ventas.
            </div>
          ) : (
            (() => {
              const baseItems: TopListItem[] =
                listItems && listItems.length > 0
                  ? listItems
                  : data.map((d, i) => ({
                      id: i,
                      label: d.label,
                      vendidos: d.value,
                    }));

              const totalIngresos = baseItems.reduce(
                (a, x) => a + (x.ingresos || 0),
                0
              );
              const totalVendidos = baseItems.reduce(
                (a, x) => a + (x.vendidos || 0),
                0
              );
              const usarIngresos = totalIngresos > 0;

              // Ordenar por valor descendente (ingresos o vendidos) antes de rankear
              const lista = [...baseItems]
                .sort((a, b) => {
                  const av = usarIngresos ? a.ingresos || 0 : a.vendidos || 0;
                  const bv = usarIngresos ? b.ingresos || 0 : b.vendidos || 0;
                  return bv - av;
                })
                .slice(0, 5);

              if (lista.length === 0) {
                return (
                  <div
                    className={cn(
                      "text-center py-8",
                      isDark ? "text-gray-400" : "text-gray-500"
                    )}
                  >
                    No hay productos con ventas para mostrar
                  </div>
                );
              }

              const base = usarIngresos ? totalIngresos : totalVendidos || 1;
              return (
                <ul>
                  {lista.map((item, idx) => {
                    const numerador = usarIngresos
                      ? item.ingresos || 0
                      : item.vendidos || 0;
                    const pct = Math.round((numerador * 100) / base);
                    return (
                      <li key={item.id ?? idx} className="py-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold">
                              {idx + 1}
                            </span>
                            <div>
                              <p
                                className={cn(
                                  "text-sm font-medium",
                                  isDark ? "text-gray-300" : "text-gray-900"
                                )}
                              >
                                {item.label}
                              </p>
                              {typeof item.vendidos === "number" && (
                                <p
                                  className={cn(
                                    "text-xs",
                                    isDark ? "text-gray-400" : "text-gray-500"
                                  )}
                                >
                                  {item.vendidos} unidades vendidas
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            {typeof item.ingresos === "number" && (
                              <p
                                className={cn(
                                  "text-sm font-semibold",
                                  isDark ? "text-gray-300" : "text-gray-900"
                                )}
                              >
                                {formatCurrency(item.ingresos)}
                              </p>
                            )}
                            <p
                              className={cn(
                                "text-xs",
                                isDark ? "text-gray-400" : "text-gray-500"
                              )}
                            >
                              {pct}%
                            </p>
                          </div>
                        </div>
                        <div
                          className={cn(
                            "mt-2 h-2 w-full rounded-full",
                            isDark ? "bg-neutral-700" : "bg-neutral-200"
                          )}
                        >
                          <div
                            className="h-2 bg-linear-to-r bg-gradient-primary rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              );
            })()
          )}
        </div>
      ) : (
        <div
          ref={wrapRef}
          className="relative w-full min-w-0"
          style={{ height: type === "pie" ? undefined : height }}
        >
          {type === "line" && chartWidth > 0 && (
            <ReLineChart
              width={chartWidth}
              height={height}
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="eo-line-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={twColors.from} />
                  <stop offset="50%" stopColor={twColors.mid} />
                  <stop offset="100%" stopColor={twColors.to} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="fecha" stroke={isDark ? "#aaa" : "#888"} />
              <YAxis
                tickFormatter={(v) =>
                  isCurrency
                    ? v >= 1000
                      ? `$${(v / 1000).toFixed(0)}K`
                      : `$${v}`
                    : Math.round(v).toString()
                }
                domain={isCurrency ? undefined : [0, "dataMax"]}
                allowDecimals={isCurrency}
                stroke={isDark ? "#aaa" : "#888"}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "#111" : "#fff",
                  borderRadius: 6,
                  border: "none",
                }}
                labelStyle={{ color: isDark ? "#aaa" : "#444" }}
                // itemStyle controla el color del valor (mejor contraste)
                itemStyle={{ color: twColors.mid }}
                formatter={(valor: any) => {
                  if (isCurrency) return formatCurrency(Number(valor));
                  if (isClientes) return `${Math.round(valor)} clientes`;
                  return `${Math.round(Number(valor))}`;
                }}
              />
              <Line
                type="monotone"
                dataKey="valor"
                stroke="url(#eo-line-grad)"
                strokeWidth={3}
                dot={{ r: 3 }}
                activeDot={{ r: 4 }}
              />
            </ReLineChart>
          )}

          {type === "bar" && chartWidth > 0 && (
            <ReBarChart
              width={chartWidth}
              height={height}
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="eo-bar-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={twColors.mid} />
                  <stop offset="100%" stopColor={twColors.to} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="fecha" stroke={isDark ? "#aaa" : "#888"} />
              <YAxis
                tickFormatter={(v) =>
                  isCurrency
                    ? v >= 1000
                      ? `$${(v / 1000).toFixed(0)}K`
                      : `$${v}`
                    : Math.round(v).toString()
                }
                domain={isCurrency ? undefined : [0, "dataMax"]}
                allowDecimals={isCurrency}
                stroke={isDark ? "#aaa" : "#888"}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "#111" : "#fff",
                  borderRadius: 6,
                  border: "none",
                }}
                labelStyle={{ color: isDark ? "#aaa" : "#444" }}
                itemStyle={{ color: twColors.mid }}
                formatter={(valor: any) => {
                  if (isCurrency) return formatCurrency(Number(valor));
                  if (isClientes) return `${Math.round(valor)} clientes`;
                  return `${Math.round(Number(valor))}`;
                }}
              />
              <Bar
                dataKey="valor"
                radius={[4, 4, 0, 0]}
                fill="url(#eo-bar-grad)"
              />
            </ReBarChart>
          )}

          {type === "pie" && (
            <div
              className="flex items-center justify-center gap-6 mt-2"
              style={{ flexDirection: chartWidth < 520 ? "column" : "row" }}
            >
              {(() => {
                const isNarrow = chartWidth < 520;
                const pieDim = Math.max(
                  140,
                  Math.min(
                    260,
                    isNarrow ? chartWidth - 48 : Math.floor(chartWidth / 2) - 48
                  )
                );
                const dim = isNaN(pieDim) ? 200 : pieDim;
                return (
                  <RePieChart width={dim} height={dim}>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? "#111" : "#fff",
                        borderRadius: 6,
                        border: "none",
                      }}
                      labelStyle={{ color: isDark ? "#aaa" : "#444" }}
                      itemStyle={{ color: twColors.mid }}
                      formatter={(valor: any) => {
                        if (isCurrency) return formatCurrency(Number(valor));
                        if (isClientes) return `${Math.round(valor)} clientes`;
                        return `${Math.round(Number(valor))}`;
                      }}
                    />
                    <Pie
                      data={data}
                      dataKey="value"
                      nameKey="label"
                      innerRadius={Math.max(40, Math.floor(dim * 0.22))}
                      outerRadius={Math.max(70, Math.floor(dim * 0.37))}
                      paddingAngle={2}
                    >
                      {data.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            entry.color || piePalette[index % piePalette.length]
                          }
                        />
                      ))}
                    </Pie>
                  </RePieChart>
                );
              })()}
              <div
                className={cn("space-y-3", chartWidth < 520 ? "w-full" : "")}
              >
                {data.map((d, i) => {
                  const total = data.reduce((sum, it) => sum + it.value, 0);
                  const percentage = ((d.value / total) * 100).toFixed(1);
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded"
                        style={{
                          backgroundColor:
                            d.color || pieColors[i % pieColors.length],
                        }}
                      />
                      <div>
                        <p className="font-semibold text-sm">{d.label}</p>
                        <p
                          className={cn(
                            "text-xs",
                            isDark ? "text-neutral-400" : "text-neutral-600"
                          )}
                        >
                          {isCurrency
                            ? formatCurrency(d.value)
                            : `${d.value.toLocaleString()}`}
                          {` (${percentage}%)`}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const pieColors = ["#FF6B35", "#FDBA12", "#4ECDC4", "#45B7D1", "#96CEB4"];
