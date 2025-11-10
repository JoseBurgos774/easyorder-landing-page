"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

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
  const maxValue = Math.max(...data.map((d) => d.value));
  const gridStroke = isDark ? "#2f2f2f" : "#e5e5e5";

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

      <div className="relative" style={{ height }}>
        {type === "line" && (
          <LineChart
            data={data}
            maxValue={maxValue}
            height={height}
            gridStroke={gridStroke}
            isDark={isDark}
          />
        )}
        {type === "bar" && (
          <BarChart
            data={data}
            maxValue={maxValue}
            height={height}
            gridStroke={gridStroke}
            isDark={isDark}
          />
        )}
        {type === "pie" && <PieChart data={data} isDark={isDark} />}
      </div>
    </div>
  );
}

// Line Chart Component
function LineChart({
  data,
  maxValue,
  height,
  gridStroke,
  isDark,
}: {
  data: any[];
  maxValue: number;
  height: number;
  gridStroke: string;
  isDark: boolean;
}) {
  const padding = 40;
  const chartHeight = height - padding * 2;
  const chartWidth = 100 / (data.length - 1);

  const points = data
    .map((d, i) => {
      const x = i * chartWidth;
      const y = padding + (chartHeight - (d.value / maxValue) * chartHeight);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width="100%" height={height} className="overflow-visible">
      {/* Grid lines */}
      {[0, 25, 50, 75, 100].map((percent) => (
        <line
          key={percent}
          x1="0"
          y1={padding + (chartHeight * (100 - percent)) / 100}
          x2="100%"
          y2={padding + (chartHeight * (100 - percent)) / 100}
          stroke={gridStroke}
          strokeWidth="1"
        />
      ))}

      {/* Line */}
      <motion.polyline
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        points={points}
        fill="none"
        stroke="url(#lineGradient)"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />

      {/* Gradient Definition */}
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FDBA12" />
          <stop offset="100%" stopColor="#FF6B35" />
        </linearGradient>
      </defs>

      {/* Points */}
      {data.map((d, i) => {
        const x = `${i * chartWidth}%`;
        const y = padding + (chartHeight - (d.value / maxValue) * chartHeight);
        return (
          <motion.circle
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            cx={x}
            cy={y}
            r="4"
            fill="#FF6B35"
          />
        );
      })}

      {/* Labels */}
      {data.map((d, i) => (
        <text
          key={i}
          x={`${i * chartWidth}%`}
          y={height - 10}
          textAnchor="middle"
          className={cn(
            "text-xs",
            isDark ? "fill-neutral-500" : "fill-neutral-500"
          )}
        >
          {d.label}
        </text>
      ))}
    </svg>
  );
}

// Bar Chart Component
function BarChart({
  data,
  maxValue,
  height,
  gridStroke,
  isDark,
}: {
  data: any[];
  maxValue: number;
  height: number;
  gridStroke: string;
  isDark: boolean;
}) {
  const padding = 40;
  const chartHeight = height - padding * 2;
  const barWidth = 80 / data.length;

  return (
    <svg width="100%" height={height}>
      {data.map((d, i) => {
        const barHeight = (d.value / maxValue) * chartHeight;
        const x = `${i * barWidth + 10}%`;
        const y = padding + (chartHeight - barHeight);

        return (
          <g key={i}>
            <motion.rect
              initial={{ height: 0, y: height - padding }}
              animate={{ height: barHeight, y }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              x={x}
              width={`${barWidth * 0.7}%`}
              fill={d.color || "url(#barGradient)"}
              rx="4"
            />
            <text
              x={`${i * barWidth + barWidth / 2 + 10}%`}
              y={height - 10}
              textAnchor="middle"
              className={cn(
                "text-xs",
                isDark ? "fill-neutral-500" : "fill-neutral-600"
              )}
            >
              {d.label.length > 12 ? d.label.substring(0, 10) + "..." : d.label}
            </text>
            <text
              x={`${i * barWidth + barWidth / 2 + 10}%`}
              y={y - 5}
              textAnchor="middle"
              className={cn(
                "text-xs font-semibold",
                isDark ? "fill-neutral-400" : "fill-neutral-700"
              )}
            >
              {d.value}
            </text>
          </g>
        );
      })}

      <defs>
        <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDBA12" />
          <stop offset="100%" stopColor="#FF6B35" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Pie Chart Component
function PieChart({ data, isDark }: { data: any[]; isDark: boolean }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let currentAngle = -90;

  const colors = ["#FF6B35", "#FDBA12", "#4ECDC4", "#45B7D1", "#96CEB4"];

  return (
    <div className="flex items-center justify-center gap-8">
      <svg width="200" height="200" viewBox="0 0 200 200">
        {data.map((d, i) => {
          const percentage = (d.value / total) * 100;
          const angle = (percentage / 100) * 360;
          const startAngle = currentAngle;
          const endAngle = currentAngle + angle;

          const startRad = (startAngle * Math.PI) / 180;
          const endRad = (endAngle * Math.PI) / 180;

          const x1 = 100 + 80 * Math.cos(startRad);
          const y1 = 100 + 80 * Math.sin(startRad);
          const x2 = 100 + 80 * Math.cos(endRad);
          const y2 = 100 + 80 * Math.sin(endRad);

          const largeArc = angle > 180 ? 1 : 0;

          const pathData = [
            `M 100 100`,
            `L ${x1} ${y1}`,
            `A 80 80 0 ${largeArc} 1 ${x2} ${y2}`,
            `Z`,
          ].join(" ");

          currentAngle = endAngle;

          return (
            <motion.path
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              d={pathData}
              fill={d.color || colors[i % colors.length]}
            />
          );
        })}
      </svg>

      {/* Legend */}
      <div className="space-y-3">
        {data.map((d, i) => {
          const percentage = ((d.value / total) * 100).toFixed(1);
          return (
            <div key={i} className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded"
                style={{
                  backgroundColor: d.color || colors[i % colors.length],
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
  );
}
