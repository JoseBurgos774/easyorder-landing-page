"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import SucursalesTabs from "../SucursalesTabs";
import FiltersTabs from "../FiltersTabs";
import { categorias, productos, sucursales } from "@/data/demoMockup";

export type OrdenColProductos =
  | "vendidos"
  | "ventasTotales"
  | "cambioVentas"
  | "precio";

export default function EstadisticasProductosView({
  isDark,
  selectedSucursal,
  setSelectedSucursal,
  selectedFiltro,
  setSelectedFiltro,
  busquedaProductos,
  setBusquedaProductos,
  ordenProductos,
  setOrdenProductos,
  paginaProductos,
  setPaginaProductos,
  ELEMENTOS_POR_PAGINA,
}: {
  isDark: boolean;
  selectedSucursal: string | "todas";
  setSelectedSucursal: (id: string | "todas") => void;
  selectedFiltro: string;
  setSelectedFiltro: (id: string) => void;
  busquedaProductos: string;
  setBusquedaProductos: (v: string) => void;
  ordenProductos: { col: OrdenColProductos; dir: "asc" | "desc" };
  setOrdenProductos: (v: {
    col: OrdenColProductos;
    dir: "asc" | "desc";
  }) => void;
  paginaProductos: number;
  setPaginaProductos: (n: number) => void;
  ELEMENTOS_POR_PAGINA: number;
}) {
  const sucursalActual =
    selectedSucursal === "todas"
      ? null
      : sucursales.find((s) => s.id === selectedSucursal) || null;

  type ProductoStat = {
    id: string;
    nombre: string;
    categoriaId: string;
    categoriaNombre: string;
    precio: number;
    imagen: string;
    vendidos: number;
    ventasTotales: number;
    cambioVendidos: number;
    cambioVentas: number;
    tendencia: number[];
  };

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: 0,
    }).format(isFinite(n) ? n : 0);

  const strHash = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h << 5) - h + s.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  };

  const categoriaNombreMap = useMemo(() => {
    const m = new Map<string, string>();
    categorias.forEach((c) => m.set(c.id, c.nombre));
    return m;
  }, []);

  const hourlyWeights = useMemo(() => {
    const arr: number[] = new Array(24).fill(0).map((_, h) => {
      const peak1 = Math.exp(-Math.pow((h - 14) / 3, 2));
      const peak2 = Math.exp(-Math.pow((h - 20) / 3, 2));
      const base = 0.3 + 0.9 * (peak1 + 0.8 * peak2);
      return base;
    });
    const sum = arr.reduce((a, b) => a + b, 0);
    return arr.map((v) => v / sum);
  }, []);

  const buildProductoStats = useMemo<ProductoStat[]>(() => {
    if (!sucursalActual) return [];
    const days =
      selectedFiltro === "sieteDias"
        ? 7
        : selectedFiltro === "treintaDias"
        ? 30
        : selectedFiltro === "rangoPersonalizado"
        ? 14
        : 1;
    const baseRanges: Record<string, [number, number]> = {
      "cat-001": [4, 12],
      "cat-002": [5, 18],
      "cat-003": [1, 6],
      "cat-004": [0, 4],
      "cat-005": [2, 8],
    };
    const stats: ProductoStat[] = productos.map((p) => {
      const h = strHash(`${sucursalActual.id}-${p.id}`);
      const [minB, maxB] = baseRanges[p.categoria] || [2, 6];
      const baseDia = minB + (h % (maxB - minB + 1));
      const variacion = 0.9 + ((h >> 3) % 21) / 100;
      let vendidosCurr = Math.max(0, Math.round(baseDia * days * variacion));
      if (selectedFiltro === "diaEspecifico") {
        vendidosCurr = Math.max(
          0,
          Math.round(baseDia * (0.95 + ((h >> 5) % 11) / 100))
        );
      }
      const prevFactor = 0.85 + ((h >> 7) % 31) / 100;
      const prevVend = Math.max(0, Math.round(vendidosCurr * prevFactor));
      const ventasTotales = Math.max(0, Math.round(p.precio * vendidosCurr));
      const prevVentas = Math.max(0, Math.round(p.precio * prevVend));

      let tendencia: number[] = [];
      if (selectedFiltro === "diaEspecifico") {
        const total = Math.max(1, vendidosCurr);
        tendencia = hourlyWeights.map((w, idx) => {
          const wiggle = 0.9 + (((h + idx) % 7) - 3) * 0.02;
          return w * wiggle;
        });
        const s = tendencia.reduce((a, b) => a + b, 0);
        tendencia = tendencia.map((v) => Math.round((v / s) * total));
      } else {
        const n = days === 1 ? 7 : days;
        tendencia = new Array(n).fill(0).map((_, i) => {
          const sin = Math.sin((i + (h % 5)) * 0.55);
          const cos = Math.cos((i + (h % 3)) * 0.23);
          const f = 0.85 + 0.2 * sin + 0.1 * cos;
          return Math.max(0, Math.round((vendidosCurr / n) * f));
        });
      }

      const cambioVendidos =
        prevVend <= 0
          ? vendidosCurr > 0
            ? 100
            : 0
          : Math.round(((vendidosCurr - prevVend) / prevVend) * 100);
      const cambioVentas =
        prevVentas <= 0
          ? ventasTotales > 0
            ? 100
            : 0
          : Math.round(((ventasTotales - prevVentas) / prevVentas) * 100);

      return {
        id: p.id,
        nombre: p.nombre,
        categoriaId: p.categoria,
        categoriaNombre: categoriaNombreMap.get(p.categoria) || "",
        precio: p.precio,
        imagen: p.imagen,
        vendidos: vendidosCurr,
        ventasTotales,
        cambioVendidos,
        cambioVentas,
        tendencia,
      };
    });
    return stats;
  }, [sucursalActual, selectedFiltro, categoriaNombreMap, hourlyWeights]);

  const comparativaLabelReportes = useMemo(() => {
    const days =
      selectedFiltro === "sieteDias"
        ? 7
        : selectedFiltro === "treintaDias"
        ? 30
        : selectedFiltro === "rangoPersonalizado"
        ? 14
        : 1;
    if (selectedFiltro === "hoy" || selectedFiltro === "diaEspecifico") {
      return "Comparando Hoy vs Ayer (demo)";
    }
    return `Comparando último período (${days} días) vs período anterior (demo)`;
  }, [selectedFiltro]);

  const showComparativaReportes = useMemo(
    () =>
      selectedFiltro === "hoy" ||
      selectedFiltro === "sieteDias" ||
      selectedFiltro === "treintaDias",
    [selectedFiltro]
  );

  const productosFiltrados = useMemo(
    () =>
      buildProductoStats.filter((p) =>
        p.nombre.toLowerCase().includes(busquedaProductos.toLowerCase())
      ),
    [buildProductoStats, busquedaProductos]
  );

  const productosOrdenados = useMemo(() => {
    const copia = [...productosFiltrados];
    copia.sort((a, b) => {
      const va = (a as any)[ordenProductos.col] as number;
      const vb = (b as any)[ordenProductos.col] as number;
      const diff = va - vb;
      return ordenProductos.dir === "asc" ? diff : -diff;
    });
    return copia;
  }, [productosFiltrados, ordenProductos]);

  const totalPaginasProductos = Math.max(
    1,
    Math.ceil(productosOrdenados.length / ELEMENTOS_POR_PAGINA)
  );
  const inicioIdx = (paginaProductos - 1) * ELEMENTOS_POR_PAGINA;
  const paginaActualProductos = useMemo(
    () => productosOrdenados.slice(inicioIdx, inicioIdx + ELEMENTOS_POR_PAGINA),
    [productosOrdenados, inicioIdx]
  );

  const Sparkline = ({
    data,
    width = 96,
    height = 28,
    color,
  }: {
    data: number[];
    width?: number;
    height?: number;
    color?: string;
  }) => {
    if (!data || data.length === 0)
      return (
        <div
          className={cn("h-7", isDark ? "bg-neutral-800" : "bg-neutral-100")}
        />
      );
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const stepX = width / Math.max(1, data.length - 1);
    const points = data.map((v, i) => {
      const x = i * stepX;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    });
    const stroke = color || (isDark ? "#fb923c" : "#ea580c");
    const fill = isDark ? "#fb923c33" : "#ea580c22";
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        <polyline
          fill="none"
          stroke={stroke}
          strokeWidth={2}
          points={points.join(" ")}
        />
        <polygon
          points={`${points.join(" ")} ${width},${height} 0,${height}`}
          fill={fill}
        />
      </svg>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <SucursalesTabs
        sucursales={sucursales}
        selected={selectedSucursal}
        onSelect={(id) => setSelectedSucursal(id)}
        isDark={isDark}
        includeAllTab={false}
      />

      <FiltersTabs
        tabs={[
          { id: "hoy", label: "Hoy" },
          { id: "sieteDias", label: "Últimos 7 días" },
          { id: "treintaDias", label: "Últimos 30 días" },
          { id: "diaEspecifico", label: "Día Específico" },
          { id: "rangoPersonalizado", label: "Rango Personalizado" },
        ]}
        selected={selectedFiltro}
        onSelect={(id) => setSelectedFiltro(id)}
        isDark={isDark}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "rounded-xl p-6 shadow-soft",
          isDark
            ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
            : "bg-white border border-neutral-200 text-neutral-900"
        )}
      >
        <div
          className={cn(
            "text-xs mb-4",
            isDark ? "text-neutral-400" : "text-neutral-600"
          )}
        >
          {comparativaLabelReportes}
        </div>

        <h3 className="text-xl font-bold mb-4">Top 5 más vendidos</h3>
        {(() => {
          const top5 = [...buildProductoStats]
            .sort((a, b) => b.vendidos - a.vendidos)
            .slice(0, 5);
          return top5.length ? (
            <div className="flex gap-4 overflow-x-auto thin-scroll pb-2">
              {top5.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={cn(
                    "min-w-[18rem] w-72 p-4 rounded-xl border flex gap-4 items-center",
                    isDark
                      ? "bg-neutral-800 border-neutral-700"
                      : "bg-neutral-50 border-neutral-200"
                  )}
                >
                  <img
                    src={p.imagen}
                    alt={p.nombre}
                    className="w-16 h-16 object-cover rounded-md ring-1 ring-black/5"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-semibold truncate">{p.nombre}</h4>
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full border whitespace-nowrap",
                          isDark
                            ? "bg-neutral-900 border-neutral-700 text-neutral-300"
                            : "bg-white border-neutral-300 text-neutral-700"
                        )}
                      >
                        #{idx + 1}
                      </span>
                    </div>
                    <div className="mt-1 text-sm">
                      <span className="font-medium">
                        {p.vendidos.toLocaleString()} vendidos
                      </span>
                      {showComparativaReportes && (
                        <span
                          className={cn(
                            "ml-2 text-xs",
                            p.cambioVendidos >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          )}
                        >
                          {p.cambioVendidos >= 0
                            ? `↑ ${p.cambioVendidos}%`
                            : `↓ ${Math.abs(p.cambioVendidos)}%`}
                        </span>
                      )}
                    </div>
                    <div className="text-sm">
                      <span className="text-neutral-500">Ingresos:</span>{" "}
                      <span className="font-semibold">
                        {formatCurrency(p.ventasTotales)}
                      </span>
                    </div>
                    {Array.isArray(p.tendencia) && p.tendencia.length > 0 && (
                      <div className="mt-2">
                        <Sparkline data={p.tendencia} width={120} height={28} />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-neutral-500">
              No hay productos con ventas registradas
            </div>
          );
        })()}

        <div className="mt-6 mb-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h3 className="text-lg font-semibold">
            Todos los productos ({productosFiltrados.length})
          </h3>
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={busquedaProductos}
              onChange={(e) => {
                setBusquedaProductos(e.target.value);
                setPaginaProductos(1);
              }}
              className={cn(
                "w-full pl-8 pr-2 py-1.5 rounded border text-sm",
                isDark
                  ? "bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-400"
                  : "bg-white border-neutral-300"
              )}
            />
          </div>
        </div>

        {productosFiltrados.length ? (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-[900px] w-full text-sm">
                <thead>
                  <tr
                    className={cn(
                      isDark ? "text-neutral-300" : "text-neutral-700"
                    )}
                  >
                    <th className="text-left py-2 px-2">Producto</th>
                    <th className="text-left py-2 px-2">Categoría</th>
                    <th
                      className="text-right py-2 px-2 cursor-pointer"
                      onClick={() => {
                        setOrdenProductos({
                          col: "precio",
                          dir:
                            ordenProductos.col === "precio" &&
                            ordenProductos.dir === "desc"
                              ? "asc"
                              : "desc",
                        });
                        setPaginaProductos(1);
                      }}
                    >
                      Precio
                    </th>
                    <th
                      className="text-right py-2 px-2 cursor-pointer"
                      onClick={() => {
                        setOrdenProductos({
                          col: "vendidos",
                          dir:
                            ordenProductos.col === "vendidos" &&
                            ordenProductos.dir === "desc"
                              ? "asc"
                              : "desc",
                        });
                        setPaginaProductos(1);
                      }}
                    >
                      Vendidos
                    </th>
                    <th
                      className="text-right py-2 px-2 cursor-pointer"
                      onClick={() => {
                        setOrdenProductos({
                          col: "ventasTotales",
                          dir:
                            ordenProductos.col === "ventasTotales" &&
                            ordenProductos.dir === "desc"
                              ? "asc"
                              : "desc",
                        });
                        setPaginaProductos(1);
                      }}
                    >
                      Ventas
                    </th>
                    <th className="text-center py-2 px-2">Tendencia</th>
                    {showComparativaReportes && (
                      <th
                        className="text-right py-2 px-2 cursor-pointer"
                        onClick={() => {
                          setOrdenProductos({
                            col: "cambioVentas",
                            dir:
                              ordenProductos.col === "cambioVentas" &&
                              ordenProductos.dir === "desc"
                                ? "asc"
                                : "desc",
                          });
                          setPaginaProductos(1);
                        }}
                      >
                        Comparativa
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {paginaActualProductos.map((p) => (
                    <tr
                      key={p.id}
                      className={cn(
                        "border-t",
                        isDark ? "border-neutral-800" : "border-neutral-200"
                      )}
                    >
                      <td className="py-2 px-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.imagen}
                            alt={p.nombre}
                            className="w-10 h-10 rounded object-cover ring-1 ring-black/5"
                          />
                          <div>
                            <div className="font-medium">{p.nombre}</div>
                            <div
                              className={cn(
                                "text-xs",
                                isDark ? "text-neutral-400" : "text-neutral-500"
                              )}
                            >
                              {p.precio
                                ? `Precio base: ${formatCurrency(p.precio)}`
                                : ""}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2 px-2">{p.categoriaNombre}</td>
                      <td className="py-2 px-2 text-right">
                        {formatCurrency(p.precio)}
                      </td>
                      <td className="py-2 px-2 text-right">
                        {p.vendidos.toLocaleString()}
                      </td>
                      <td className="py-2 px-2 text-right">
                        {formatCurrency(p.ventasTotales)}
                      </td>
                      <td className="py-2 px-2 text-center">
                        {Array.isArray(p.tendencia) &&
                        p.tendencia.length > 0 ? (
                          <div className="inline-block">
                            <Sparkline
                              data={p.tendencia}
                              width={120}
                              height={28}
                            />
                          </div>
                        ) : (
                          <span
                            className={cn(
                              "text-xs",
                              isDark ? "text-neutral-500" : "text-neutral-500"
                            )}
                          >
                            —
                          </span>
                        )}
                      </td>
                      {showComparativaReportes && (
                        <td
                          className={cn(
                            "py-2 px-10 text-right font-medium",
                            p.cambioVentas >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          )}
                        >
                          {p.cambioVentas >= 0
                            ? `+${p.cambioVentas}%`
                            : `${p.cambioVentas}%`}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPaginasProductos > 1 && (
              <div className="flex justify-center items-center gap-2 mt-6">
                <button
                  disabled={paginaProductos === 1}
                  onClick={() =>
                    setPaginaProductos(Math.max(1, paginaProductos - 1))
                  }
                  className={cn(
                    "px-3 py-1 border rounded disabled:opacity-40 cursor-pointer",
                    isDark
                      ? "bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700"
                      : "bg-white hover:bg-neutral-50"
                  )}
                >
                  « Anterior
                </button>
                {Array.from({ length: totalPaginasProductos }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPaginaProductos(i + 1)}
                    className={cn(
                      "px-3 py-1 border rounded cursor-pointer",
                      paginaProductos === i + 1
                        ? "bg-primary-orange text-white border-primary-orange"
                        : isDark
                        ? "bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700"
                        : "bg-white hover:bg-neutral-50"
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  disabled={paginaProductos === totalPaginasProductos}
                  onClick={() =>
                    setPaginaProductos(
                      Math.min(totalPaginasProductos, paginaProductos + 1)
                    )
                  }
                  className={cn(
                    "px-3 py-1 border rounded disabled:opacity-40 cursor-pointer",
                    isDark
                      ? "bg-neutral-800 border-neutral-700 text-white hover:bg-neutral-700"
                      : "bg-white hover:bg-neutral-50"
                  )}
                >
                  Siguiente »
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-8">
            <div
              className={cn(isDark ? "text-neutral-400" : "text-neutral-500")}
            >
              {busquedaProductos
                ? `No se encontraron productos que coincidan con "${busquedaProductos}"`
                : "No hay productos disponibles"}
            </div>
            {busquedaProductos && (
              <button
                onClick={() => {
                  setBusquedaProductos("");
                  setPaginaProductos(1);
                }}
                className="text-primary-orange hover:opacity-80 mt-2"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
