"use client";

import React, { useEffect, useRef, useState } from "react";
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

interface ChartMockupProps {
  type: "line" | "bar" | "pie";
  data: Array<{ label: string; value: number; color?: string }>;
  title?: string;
  height?: number;
  isDark?: boolean;
}

export default function ChartMockup({
  type,
  data,
  title,
  height = 300,
  isDark = false,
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
    title && (title.includes("Ventas") || title.includes("Ingreso"))
  );
  const gridStroke = isDark ? "#333" : "#eee";

  return (
    <div
      className={cn(
        "rounded-xl p-6 shadow-soft",
        isDark
          ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
          : "bg-white border border-neutral-200 text-neutral-900"
      )}
    >
      {title && <h4 className="font-bold text-lg mb-4">{title}</h4>}

      <div ref={wrapRef} className="relative w-full min-w-0" style={{ height }}>
        {type === "line" && chartWidth > 0 && (
          <ReLineChart
            width={chartWidth}
            height={height}
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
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
                backgroundColor: isDark ? "#111" : "#111",
                borderRadius: 6,
                border: "none",
              }}
              labelStyle={{ color: "white" }}
              formatter={(valor: any) =>
                isCurrency
                  ? `$${valor.toLocaleString()}`
                  : `${Math.round(valor)} clientes`
              }
            />
            <Line
              type="monotone"
              dataKey="valor"
              stroke="#ff0000"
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
                backgroundColor: isDark ? "#111" : "#111",
                borderRadius: 6,
                border: "none",
              }}
              labelStyle={{ color: "white" }}
              formatter={(valor: any) =>
                isCurrency
                  ? `$${valor.toLocaleString()}`
                  : `${Math.round(valor)}`
              }
            />
            <Bar dataKey="valor" radius={[4, 4, 0, 0]} fill="#f97316" />
          </ReBarChart>
        )}

        {type === "pie" && (
          <div
            className="flex items-center justify-center gap-8"
            style={{ height: "100%" }}
          >
            <RePieChart width={260} height={260}>
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "#111" : "#111",
                  borderRadius: 6,
                  border: "none",
                }}
                labelStyle={{ color: "white" }}
                formatter={(valor: any) => `$${Number(valor).toLocaleString()}`}
              />
              <Pie
                data={data}
                dataKey="value"
                nameKey="label"
                innerRadius={55}
                outerRadius={95}
                paddingAngle={2}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color || pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>
            </RePieChart>
            <div className="space-y-3">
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
                        ${d.value.toLocaleString()} ({percentage}%)
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const pieColors = ["#FF6B35", "#FDBA12", "#4ECDC4", "#45B7D1", "#96CEB4"];
