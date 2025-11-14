"use client";

import ChartMockup from "@/components/demo/ChartMockup";
import DemoWrapper from "@/components/demo/DemoWrapper";
import MetricCard from "@/components/demo/MetricCard";
import { useDemo, AdminView } from "@/contexts/DemoContext";
import {
  calcularCambio,
  getTotalesConsolidados,
  sucursales,
  getPeriodTotals,
  productos,
  categorias,
} from "@/data/demoMockup";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Building2,
  DollarSign,
  Package,
  Receipt,
  ShoppingBag,
  Store,
  Users,
  Menu,
  X,
  BarChart3,
  Utensils,
  BarChart,
  ShoppingCart,
  Search,
  Plus,
  Pencil,
  UserMinus,
  Move,
} from "lucide-react";
import SucursalesTabs from "./SucursalesTabs";
// Icons for toolbar are reused from existing imports (Store, Utensils, Pencil, Receipt, X, Plus)
import MesasMapDemo, { generateDemoMesas } from "./mesas/MesasMapDemo";
import FiltersTabs from "./FiltersTabs";

export default function AdminDemo() {
  const [isDark, setIsDark] = useState(false);
  const [desktopExpanded, setDesktopExpanded] = useState(true); // escritorio: ancho vs rail
  const [mobileOpen, setMobileOpen] = useState(false); // sidebar móvil overlay
  // Filtro de fecha/rango para la vista de sucursales
  const [selectedFiltro, setSelectedFiltro] = useState<string>("hoy");
  // Búsqueda local para vista de Personal (solo demo UI)
  const [busquedaPersonal, setBusquedaPersonal] = useState("");
  // Estado para Reportes (Estadísticas de Productos)
  const [busquedaProductos, setBusquedaProductos] = useState("");
  type OrdenColProductos =
    | "vendidos"
    | "ventasTotales"
    | "cambioVentas"
    | "precio";
  const [ordenProductos, setOrdenProductos] = useState<{
    col: OrdenColProductos;
    dir: "asc" | "desc";
  }>({ col: "vendidos", dir: "desc" });
  const [paginaProductos, setPaginaProductos] = useState(1);
  const ELEMENTOS_POR_PAGINA = 10;
  const {
    selectedSucursal,
    setSelectedSucursal,
    adminView,
    setAdminView,
    resetDemo,
  } = useDemo();

  // Obtener datos según sucursal seleccionada
  const getSucursalData = () => {
    if (selectedSucursal === "todas") {
      return getTotalesConsolidados();
    }
    return (
      sucursales.find((s) => s.id === selectedSucursal)?.metricas ||
      getTotalesConsolidados()
    );
  };

  const currentData = getSucursalData();
  const sucursalActual =
    selectedSucursal === "todas"
      ? null
      : sucursales.find((s) => s.id === selectedSucursal);

  // Al entrar a la vista de Personal, si está seleccionada "todas",
  // seleccionamos automáticamente la primera sucursal para que se muestre contenido.
  useEffect(() => {
    if (
      adminView === "personal" &&
      selectedSucursal === "todas" &&
      sucursales.length > 0
    ) {
      setSelectedSucursal(sucursales[0].id);
    }
  }, [adminView, selectedSucursal, setSelectedSucursal]);

  // Al entrar a la vista de Inventario, si está seleccionada "todas",
  // seleccionamos automáticamente la primera sucursal para que se muestre contenido.
  useEffect(() => {
    if (
      adminView === "inventario" &&
      selectedSucursal === "todas" &&
      sucursales.length > 0
    ) {
      setSelectedSucursal(sucursales[0].id);
    }
  }, [adminView, selectedSucursal, setSelectedSucursal]);

  // Al entrar a la vista de Mesas, si está seleccionada "todas",
  // seleccionamos automáticamente la primera sucursal para que se muestre contenido.
  useEffect(() => {
    if (
      adminView === "mesas" &&
      selectedSucursal === "todas" &&
      sucursales.length > 0
    ) {
      setSelectedSucursal(sucursales[0].id);
    }
  }, [adminView, selectedSucursal, setSelectedSucursal]);

  // Al entrar a la vista de Reportes, si está seleccionada "todas",
  // seleccionamos automáticamente la primera sucursal para que se muestre contenido.
  useEffect(() => {
    if (
      adminView === "reportes" &&
      selectedSucursal === "todas" &&
      sucursales.length > 0
    ) {
      setSelectedSucursal(sucursales[0].id);
    }
  }, [adminView, selectedSucursal, setSelectedSucursal]);

  // Datos consolidados para la vista "todas"
  const ventasPorHoraAll = useMemo(() => {
    const map = new Map<string, number>();
    sucursales.forEach((s) => {
      s.ventasPorHora.forEach((v) => {
        map.set(v.hora, (map.get(v.hora) ?? 0) + v.ventas);
      });
    });
    return Array.from(map.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([hora, ventas]) => ({ label: hora, value: ventas }));
  }, []);

  const clientesPorHoraAll = useMemo(() => {
    const map = new Map<string, number>();
    sucursales.forEach((s) => {
      s.clientesPorHora.forEach((c) => {
        map.set(c.hora, (map.get(c.hora) ?? 0) + c.cantidad);
      });
    });
    return Array.from(map.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([hora, clientes]) => ({ label: hora, value: clientes }));
  }, []);

  const pedidosPorHoraAll = useMemo(() => {
    const map = new Map<string, number>();
    sucursales.forEach((s) => {
      s.pedidosPorHora.forEach((p) => {
        map.set(p.hora, (map.get(p.hora) ?? 0) + p.cantidad);
      });
    });
    return Array.from(map.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([hora, pedidos]) => ({ label: hora, value: pedidos }));
  }, []);

  // Tipos y utilidades para series XY
  type XY = { label: string; value: number };

  // Ingresos por categoría (consolidado)
  const ingresosPorCategoriaAll = useMemo<XY[]>(() => {
    const map = new Map<string, number>();
    sucursales.forEach((s) => {
      s.ingresosPorCategoria.forEach((c) => {
        map.set(c.categoria, (map.get(c.categoria) ?? 0) + c.ingresos);
      });
    });
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([categoria, ingresos]) => ({ label: categoria, value: ingresos }));
  }, []);

  // Productos top (consolidado por cantidad vendida, top 5)
  const productosTopAll = useMemo<XY[]>(() => {
    const map = new Map<string, number>();
    sucursales.forEach((s) => {
      s.productosTopVentas.forEach((p) => {
        map.set(p.nombre, (map.get(p.nombre) ?? 0) + p.cantidad);
      });
    });
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([nombre, cantidad]) => ({ label: nombre, value: cantidad }));
  }, []);

  // Escala una serie al total objetivo manteniendo proporciones
  function scaleSeriesToTotal(series: XY[], targetTotal: number): XY[] {
    const sum = series.reduce((acc, cur) => acc + (cur.value || 0), 0);
    if (sum <= 0 || targetTotal <= 0)
      return series.map((s) => ({ ...s, value: 0 }));
    const factor = targetTotal / sum;
    return series.map((s) => ({
      label: s.label,
      value: Math.round(s.value * factor),
    }));
  }

  // Genera una serie diaria sintética con etiquetas dd/mm
  function generateDailySeries(base: number, days: number, phase = 0): XY[] {
    const today = new Date();
    const out: XY[] = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - (days - 1 - i));
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const label = `${dd}/${mm}`;
      const sin = Math.sin((i + phase) * 0.6);
      const cos = Math.cos((i + phase) * 0.27);
      const factor = 0.9 + 0.2 * sin + 0.1 * cos; // rango aprox 0.7 - 1.2
      const value = Math.max(0, Math.round(base * factor));
      out.push({ label, value });
    }
    return out;
  }

  // Data para la vista de sucursales según filtro seleccionado
  const granularity: "hora" | "dia" =
    selectedFiltro === "hoy" || selectedFiltro === "diaEspecifico"
      ? "hora"
      : "dia";

  const ventasDataFiltro = useMemo<XY[]>(() => {
    const baseHoyTotal =
      selectedSucursal === "todas"
        ? currentData.ventasHoy
        : sucursalActual?.metricas.ventasHoy || 0;
    const baseAyerTotal =
      selectedSucursal === "todas"
        ? currentData.ventasAyer
        : sucursalActual?.metricas.ventasAyer || 0;

    if (selectedFiltro === "hoy") {
      return selectedSucursal === "todas"
        ? ventasPorHoraAll
        : (sucursalActual?.ventasPorHora || []).map((v) => ({
            label: v.hora,
            value: v.ventas,
          }));
    }
    if (selectedFiltro === "diaEspecifico") {
      // Escalar la serie de hoy a "ayer" conservando la forma
      const serieHoy =
        selectedSucursal === "todas"
          ? ventasPorHoraAll
          : (sucursalActual?.ventasPorHora || []).map((v) => ({
              label: v.hora,
              value: v.ventas,
            }));
      return scaleSeriesToTotal(serieHoy, baseAyerTotal);
    }
    // Rango de días (7, 30, o personalizado=14)
    const days =
      selectedFiltro === "sieteDias"
        ? 7
        : selectedFiltro === "treintaDias"
        ? 30
        : 14;
    return generateDailySeries(baseHoyTotal, days, 3);
  }, [
    selectedFiltro,
    selectedSucursal,
    currentData.ventasHoy,
    currentData.ventasAyer,
    sucursalActual,
    ventasPorHoraAll,
  ]);

  const clientesDataFiltro = useMemo<XY[]>(() => {
    const baseHoyTotal =
      selectedSucursal === "todas"
        ? currentData.clientesHoy
        : sucursalActual?.metricas.clientesHoy || 0;
    const baseAyerTotal =
      selectedSucursal === "todas"
        ? currentData.clientesAyer
        : sucursalActual?.metricas.clientesAyer || 0;

    if (selectedFiltro === "hoy") {
      return selectedSucursal === "todas"
        ? clientesPorHoraAll
        : (sucursalActual?.clientesPorHora || []).map((c) => ({
            label: c.hora,
            value: c.cantidad,
          }));
    }
    if (selectedFiltro === "diaEspecifico") {
      const serieHoy =
        selectedSucursal === "todas"
          ? clientesPorHoraAll
          : (sucursalActual?.clientesPorHora || []).map((c) => ({
              label: c.hora,
              value: c.cantidad,
            }));
      return scaleSeriesToTotal(serieHoy, baseAyerTotal);
    }
    const days =
      selectedFiltro === "sieteDias"
        ? 7
        : selectedFiltro === "treintaDias"
        ? 30
        : 14;
    return generateDailySeries(baseHoyTotal, days, 1);
  }, [
    selectedFiltro,
    selectedSucursal,
    currentData.clientesHoy,
    currentData.clientesAyer,
    sucursalActual,
    clientesPorHoraAll,
  ]);

  const pedidosDataFiltro = useMemo<XY[]>(() => {
    const baseHoyTotal =
      selectedSucursal === "todas"
        ? currentData.pedidosHoy
        : sucursalActual?.metricas.pedidosHoy || 0;
    const baseAyerTotal =
      selectedSucursal === "todas"
        ? currentData.pedidosAyer
        : sucursalActual?.metricas.pedidosAyer || 0;

    if (selectedFiltro === "hoy") {
      return selectedSucursal === "todas"
        ? pedidosPorHoraAll
        : (sucursalActual?.pedidosPorHora || []).map((p) => ({
            label: p.hora,
            value: p.cantidad,
          }));
    }

    if (selectedFiltro === "diaEspecifico") {
      const serieHoy =
        selectedSucursal === "todas"
          ? pedidosPorHoraAll
          : (sucursalActual?.pedidosPorHora || []).map((p) => ({
              label: p.hora,
              value: p.cantidad,
            }));
      return scaleSeriesToTotal(serieHoy, baseAyerTotal);
    }

    const days =
      selectedFiltro === "sieteDias"
        ? 7
        : selectedFiltro === "treintaDias"
        ? 30
        : 14;
    return generateDailySeries(baseHoyTotal, days, 2);
  }, [
    selectedFiltro,
    selectedSucursal,
    currentData.pedidosHoy,
    currentData.pedidosAyer,
    sucursalActual,
    pedidosPorHoraAll,
  ]);

  // ===================== Reportes: Estadísticas de Productos (Demo) =====================
  type ProductoStat = {
    id: string;
    nombre: string;
    categoriaId: string;
    categoriaNombre: string;
    precio: number;
    imagen: string;
    vendidos: number;
    ventasTotales: number;
    cambioVendidos: number; // % vs periodo anterior
    cambioVentas: number; // % vs periodo anterior
    tendencia: number[]; // serie por día (7/30) o por hora (24) según filtro
  };

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: 0,
    }).format(isFinite(n) ? n : 0);

  // Hash simple determinístico a partir de strings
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

  // Genera una distribución horaria base con picos en comida (14h) y cena (20h)
  const hourlyWeights = useMemo(() => {
    const arr: number[] = new Array(24).fill(0).map((_, h) => {
      // dos gaussianas aproximadas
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
    // Días según filtro
    const days =
      selectedFiltro === "sieteDias"
        ? 7
        : selectedFiltro === "treintaDias"
        ? 30
        : selectedFiltro === "rangoPersonalizado"
        ? 14
        : 1; // hoy o día específico → 1 día efectivo

    // Por categoría definimos un rango base por día
    const baseRanges: Record<string, [number, number]> = {
      "cat-001": [4, 12], // Platillos
      "cat-002": [5, 18], // Bebidas
      "cat-003": [1, 6], // Postres
      "cat-004": [0, 4], // Ensaladas
      "cat-005": [2, 8], // Extras
    };

    const stats: ProductoStat[] = productos.map((p) => {
      const h = strHash(`${sucursalActual.id}-${p.id}`);
      const [minB, maxB] = baseRanges[p.categoria] || [2, 6];
      const baseDia = minB + (h % (maxB - minB + 1));
      const variacion = 0.9 + ((h >> 3) % 21) / 100; // 0.90..1.10
      let vendidosCurr = Math.max(0, Math.round(baseDia * days * variacion));
      // En 'diaEspecifico' ajustamos leve al "ayer"
      if (selectedFiltro === "diaEspecifico") {
        vendidosCurr = Math.max(
          0,
          Math.round(baseDia * (0.95 + ((h >> 5) % 11) / 100))
        );
      }
      const prevFactor = 0.85 + ((h >> 7) % 31) / 100; // 0.85..1.15
      const prevVend = Math.max(0, Math.round(vendidosCurr * prevFactor));
      const ventasTotales = Math.max(0, Math.round(p.precio * vendidosCurr));
      const prevVentas = Math.max(0, Math.round(p.precio * prevVend));

      // Tendencia: 24 puntos para diaEspecifico; 7/30 para otros
      let tendencia: number[] = [];
      if (selectedFiltro === "diaEspecifico") {
        const total = Math.max(1, vendidosCurr);
        tendencia = hourlyWeights.map((w, idx) => {
          const wiggle = 0.9 + (((h + idx) % 7) - 3) * 0.02; // pequeña variación
          return w * wiggle;
        });
        // normalizar a total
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
      const va = a[ordenProductos.col];
      const vb = b[ordenProductos.col];
      const diff = (va as number) - (vb as number);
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

  // Mini sparkline simple (SVG) para tendencias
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
    const stroke = color || (isDark ? "#fb923c" : "#ea580c"); // naranja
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
        {/* Área sutil */}
        <polygon
          points={`${points.join(" ")} ${width},${height} 0,${height}`}
          fill={fill}
        />
      </svg>
    );
  };

  const sidebarItems: { id: AdminView; label: string; icon: any }[] = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "sucursales", label: "Estadísticas de Sucursales", icon: Store },
    { id: "personal", label: "Gestión de Trabajadores", icon: Users },
    { id: "mesas", label: "Gestión de Mesas", icon: Utensils },
    { id: "reportes", label: "Estadísticas de Productos", icon: BarChart },
  ];

  return (
    <DemoWrapper
      type="desktop"
      title="Vista de Administrador - Dashboard Multi-sucursal"
      onBack={() => resetDemo()}
      onReset={() => {
        setSelectedSucursal("todas");
        setAdminView("dashboard");
      }}
      resizableViewport
      viewportInitialWidth={1260}
    >
      <div
        className={cn("flex h-full relative", mobileOpen && "overflow-hidden")}
      >
        {/* Sidebar - escritorio (colapsable) */}
        <SidebarDesktop
          isDark={isDark}
          expanded={desktopExpanded}
          onToggle={() => setDesktopExpanded((v) => !v)}
          adminView={adminView}
          setAdminView={setAdminView}
          sidebarItems={sidebarItems}
        />

        {/* Sidebar móvil overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <SidebarMobile
              isDark={isDark}
              adminView={adminView}
              setAdminView={(v: AdminView) => {
                setAdminView(v);
                setMobileOpen(false);
              }}
              sidebarItems={sidebarItems}
              onClose={() => setMobileOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div
          className={cn(
            "flex-1 overflow-y-auto md:no-scrollbar",
            isDark
              ? "bg-[#1f1f1f] text-neutral-100"
              : "bg-neutral-100 text-neutral-900"
          )}
        >
          {/* Top Bar */}
          <div
            className={cn(
              "border-b p-2.5 pl-5 sticky top-0 z-10",
              isDark
                ? "bg-[#1f1f1f] border-neutral-800 text-white"
                : "bg-white border-neutral-200 text-neutral-900"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Botón hamburguesa solo en móvil */}
                <button
                  onClick={() => setMobileOpen(true)}
                  className={cn(
                    "lg:hidden inline-flex items-center justify-center rounded-md p-2",
                    isDark
                      ? "text-white hover:bg-white/10"
                      : "text-neutral-700 hover:bg-neutral-100"
                  )}
                  aria-label="Abrir menú"
                >
                  <Menu className="h-6 w-6" />
                </button>
                <h1 className="text-xl md:text-2xl font-bold">
                  {adminView === "dashboard" && "Dashboard"}
                  {adminView === "sucursales" && "Estadísticas de Sucursales"}
                  {adminView === "personal" && "Gestión de Trabajadores"}
                  {adminView === "mesas" && "Gestión de Mesas"}
                  {adminView === "reportes" && "Estadísticas de Productos"}
                </h1>
              </div>

              {/* Theme Toggle (mismo icono y movimiento del repo principal) */}
              <button
                onClick={() => setIsDark((v) => !v)}
                className={cn(
                  "inline-flex items-center justify-center rounded-lg p-2 transition-colors",
                  isDark
                    ? "bg-[#1f1f1f] text-white hover:bg-white/15"
                    : "bg-white text-neutral-800 hover:bg-neutral-200"
                )}
                aria-label="Cambiar tema"
              >
                <span className="relative inline-block h-7 w-7 cursor-pointer">
                  {/* Sol (visible en light) */}
                  <svg
                    className={cn(
                      "absolute inset-0 h-7 w-7 transition-all duration-300",
                      isDark
                        ? "opacity-0 rotate-90 scale-0"
                        : "opacity-100 rotate-0 scale-100"
                    )}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden={!isDark}
                  >
                    <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                  </svg>
                  {/* Luna (visible en dark) */}
                  <svg
                    className={cn(
                      "absolute inset-0 h-7 w-7 transition-all duration-300",
                      isDark
                        ? "opacity-100 rotate-0 scale-100"
                        : "opacity-0 -rotate-90 scale-0"
                    )}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden={isDark}
                  >
                    <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* Dashboard View */}
          {adminView === "dashboard" && (
            <div className="p-6 space-y-6">
              {/* Sucursales Tabs */}
              <SucursalesTabs
                sucursales={sucursales}
                selected={selectedSucursal}
                onSelect={(id) => setSelectedSucursal(id)}
                isDark={isDark}
              />

              {/* KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                  titulo="Ventas Hoy"
                  valor={currentData.ventasHoy}
                  cambio={calcularCambio(
                    currentData.ventasHoy,
                    currentData.ventasAyer
                  )}
                  icono={DollarSign}
                  formato="moneda"
                  delay={0}
                  isDark={isDark}
                />
                <MetricCard
                  titulo="Pedidos"
                  valor={currentData.pedidosHoy}
                  cambio={calcularCambio(
                    currentData.pedidosHoy,
                    currentData.pedidosAyer
                  )}
                  icono={ShoppingBag}
                  delay={0.1}
                  isDark={isDark}
                />
                <MetricCard
                  titulo="Clientes Hoy"
                  valor={currentData.clientesHoy}
                  cambio={calcularCambio(
                    currentData.clientesHoy,
                    currentData.clientesAyer
                  )}
                  icono={Users}
                  delay={0.2}
                  isDark={isDark}
                />
                <MetricCard
                  titulo="Ticket Promedio"
                  valor={currentData.ticketPromedio}
                  icono={Receipt}
                  formato="moneda"
                  delay={0.3}
                  isDark={isDark}
                />
              </div>

              {/* Charts */}
              <div className="grid gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0 }}
                >
                  <ChartMockup
                    type="line"
                    title="Ventas por Hora"
                    data={
                      selectedSucursal === "todas"
                        ? ventasPorHoraAll
                        : (sucursalActual?.ventasPorHora || []).map((v) => ({
                            label: v.hora,
                            value: v.ventas,
                          }))
                    }
                    height={250}
                    isDark={isDark}
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                >
                  <ChartMockup
                    type="line"
                    title="Clientes por hora"
                    data={
                      selectedSucursal === "todas"
                        ? clientesPorHoraAll
                        : (sucursalActual?.clientesPorHora || []).map((c) => ({
                            label: c.hora,
                            value: c.cantidad,
                          }))
                    }
                    height={250}
                    isDark={isDark}
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <ChartMockup
                    type="toplist"
                    title="Productos Más Vendidos"
                    subtitle="Top 5 de hoy"
                    data={
                      selectedSucursal === "todas"
                        ? productosTopAll
                        : (sucursalActual?.productosTopVentas || []).map(
                            (p) => ({
                              label: p.nombre,
                              value: p.cantidad,
                            })
                          )
                    }
                    isDark={isDark}
                  />
                </motion.div>
              </div>
            </div>
          )}

          {/* Sucursales View */}
          {adminView === "sucursales" && (
            <div className="p-6 space-y-6">
              <SucursalesTabs
                sucursales={sucursales}
                selected={selectedSucursal}
                onSelect={(id) => setSelectedSucursal(id)}
                isDark={isDark}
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

              {/* KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {(() => {
                  // Determinar days según filtro
                  const days =
                    selectedFiltro === "hoy"
                      ? 1
                      : selectedFiltro === "sieteDias"
                      ? 7
                      : selectedFiltro === "treintaDias"
                      ? 30
                      : 1;

                  const periodTotals =
                    days === 1
                      ? {
                          ventas: currentData.ventasHoy,
                          pedidos: currentData.pedidosHoy,
                          clientes: currentData.clientesHoy,
                          ticketPromedio: currentData.ticketPromedio,
                        }
                      : getPeriodTotals(selectedSucursal, days);

                  const today = new Date();
                  const endDate = today;
                  const startDate = new Date();
                  startDate.setDate(today.getDate() - (days - 1));
                  const fmt = (d: Date) =>
                    `${String(d.getDate()).padStart(2, "0")}/${String(
                      d.getMonth() + 1
                    ).padStart(2, "0")}/${d.getFullYear()}`;
                  const subtext =
                    days === 1
                      ? fmt(today)
                      : `${fmt(startDate)} - ${fmt(endDate)}`;

                  return (
                    <>
                      <MetricCard
                        titulo={
                          days === 1 ? "Ventas Hoy" : `Ventas (${days} días)`
                        }
                        valor={periodTotals.ventas}
                        icono={DollarSign}
                        formato="moneda"
                        delay={0}
                        subtexto={subtext}
                        isDark={isDark}
                      />

                      <MetricCard
                        titulo={
                          days === 1
                            ? "Clientes Hoy"
                            : `Clientes (${days} días)`
                        }
                        valor={periodTotals.clientes}
                        icono={Users}
                        formato="numero"
                        delay={0.05}
                        subtexto={subtext}
                        isDark={isDark}
                      />

                      <MetricCard
                        titulo={
                          days === 1 ? "Pedidos" : `Pedidos (${days} días)`
                        }
                        valor={periodTotals.pedidos}
                        icono={ShoppingBag}
                        formato="numero"
                        delay={0.1}
                        subtexto={subtext}
                        isDark={isDark}
                      />

                      <MetricCard
                        titulo={
                          days === 1
                            ? "Ticket Promedio"
                            : `Ticket Promedio (${days} días)`
                        }
                        valor={
                          days === 1
                            ? currentData.ticketPromedio
                            : periodTotals.ticketPromedio
                        }
                        icono={Receipt}
                        formato="moneda"
                        delay={0.15}
                        subtexto={subtext}
                        isDark={isDark}
                      />
                    </>
                  );
                })()}
              </div>

              {/* Contenido filtrado */}
              <div className="grid gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ChartMockup
                    type="line"
                    title={`Ventas por ${
                      granularity === "hora" ? "Hora" : "Día"
                    }`}
                    data={ventasDataFiltro}
                    height={250}
                    isDark={isDark}
                  />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                  >
                    <ChartMockup
                      type="line"
                      title={`Clientes por ${
                        granularity === "hora" ? "Hora" : "Día"
                      }`}
                      data={clientesDataFiltro}
                      height={250}
                      isDark={isDark}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <ChartMockup
                      type="line"
                      title={`Ticket promedio por ${
                        granularity === "hora" ? "Hora" : "Día"
                      }`}
                      data={(() => {
                        // Si es granularidad por hora, mantenemos el cálculo por división
                        if (granularity === "hora") {
                          return ventasDataFiltro.map((point, index) => {
                            const clientesPoint = clientesDataFiltro[index];
                            const ticketPromedio =
                              clientesPoint && clientesPoint.value > 0
                                ? Math.round(point.value / clientesPoint.value)
                                : 0;
                            return {
                              label: point.label,
                              value: ticketPromedio,
                            };
                          });
                        }

                        // Para periodos por día intentamos usar la serie ticketPromedioPorDia
                        const days = ventasDataFiltro.length;
                        if (
                          selectedSucursal !== "todas" &&
                          sucursalActual &&
                          Array.isArray(sucursalActual.ticketPromedioPorDia) &&
                          sucursalActual.ticketPromedioPorDia.length > 0
                        ) {
                          const arr =
                            sucursalActual.ticketPromedioPorDia as number[];
                          const slice = arr.slice(
                            Math.max(0, arr.length - days)
                          );
                          // Mapear valores a las mismas etiquetas generadas para ventasDataFiltro
                          return slice.map((v, i) => ({
                            label: ventasDataFiltro[i]?.label || "",
                            value: Math.round(v),
                          }));
                        }

                        // Fallback: dividir ventas por clientes por índice
                        return ventasDataFiltro.map((point, index) => {
                          const clientesPoint = clientesDataFiltro[index];
                          const ticketPromedio =
                            clientesPoint && clientesPoint.value > 0
                              ? Math.round(point.value / clientesPoint.value)
                              : 0;
                          return { label: point.label, value: ticketPromedio };
                        });
                      })()}
                      height={250}
                      isDark={isDark}
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ChartMockup
                    type="line"
                    title={`Pedidos por ${
                      granularity === "hora" ? "Hora" : "Día"
                    }`}
                    data={pedidosDataFiltro}
                    height={250}
                    isDark={isDark}
                  />
                </motion.div>

                {/* Ingresos por categoría y métodos de pago */}
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <ChartMockup
                      type="pie"
                      title={"Ingresos por Categoría"}
                      data={(() => {
                        const base =
                          selectedSucursal === "todas"
                            ? ingresosPorCategoriaAll
                            : (sucursalActual?.ingresosPorCategoria || []).map(
                                (c) => ({
                                  label: c.categoria,
                                  value: c.ingresos,
                                })
                              );

                        if (selectedFiltro === "hoy") return base;

                        if (selectedFiltro === "diaEspecifico") {
                          const target =
                            selectedSucursal === "todas"
                              ? currentData.ventasAyer
                              : sucursalActual?.metricas.ventasAyer || 0;
                          return scaleSeriesToTotal(base, target);
                        }

                        const days =
                          selectedFiltro === "sieteDias"
                            ? 7
                            : selectedFiltro === "treintaDias"
                            ? 30
                            : 14; // rango personalizado por ahora 14
                        const period = getPeriodTotals(selectedSucursal, days);
                        return scaleSeriesToTotal(base, period.ventas);
                      })()}
                      height={260}
                      isDark={isDark}
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                  >
                    <ChartMockup
                      type="toplist"
                      title={"Ingresos por Método de Pago"}
                      data={(() => {
                        // Base (hoy)
                        let efectivo = 0;
                        let tarjeta = 0;
                        if (selectedSucursal === "todas") {
                          sucursales.forEach((s) => {
                            efectivo += s.metodosPago.efectivo;
                            tarjeta += s.metodosPago.tarjeta;
                          });
                        } else {
                          efectivo = sucursalActual?.metodosPago.efectivo || 0;
                          tarjeta = sucursalActual?.metodosPago.tarjeta || 0;
                        }

                        const baseArr = [
                          { label: "Efectivo", value: efectivo },
                          { label: "Tarjeta", value: tarjeta },
                        ];

                        // Ajustar al filtro
                        let scaled = baseArr;
                        if (selectedFiltro === "diaEspecifico") {
                          const target =
                            selectedSucursal === "todas"
                              ? currentData.ventasAyer
                              : sucursalActual?.metricas.ventasAyer || 0;
                          scaled = scaleSeriesToTotal(baseArr, target);
                        } else if (selectedFiltro !== "hoy") {
                          const days =
                            selectedFiltro === "sieteDias"
                              ? 7
                              : selectedFiltro === "treintaDias"
                              ? 30
                              : 14;
                          const period = getPeriodTotals(
                            selectedSucursal,
                            days
                          );
                          scaled = scaleSeriesToTotal(baseArr, period.ventas);
                        }

                        return [
                          {
                            label: "Efectivo",
                            value: scaled[0].value,
                            color: "#FFC107",
                          },
                          {
                            label: "Tarjeta",
                            value: scaled[1].value,
                            color: "#FF8C00",
                          },
                        ];
                      })()}
                      listItems={(() => {
                        // Base (hoy)
                        let efectivo = 0;
                        let tarjeta = 0;
                        if (selectedSucursal === "todas") {
                          sucursales.forEach((s) => {
                            efectivo += s.metodosPago.efectivo;
                            tarjeta += s.metodosPago.tarjeta;
                          });
                        } else {
                          efectivo = sucursalActual?.metodosPago.efectivo || 0;
                          tarjeta = sucursalActual?.metodosPago.tarjeta || 0;
                        }

                        const baseArr = [
                          { label: "Efectivo", value: efectivo },
                          { label: "Tarjeta", value: tarjeta },
                        ];

                        // Ajustar al filtro
                        let scaled = baseArr;
                        if (selectedFiltro === "diaEspecifico") {
                          const target =
                            selectedSucursal === "todas"
                              ? currentData.ventasAyer
                              : sucursalActual?.metricas.ventasAyer || 0;
                          scaled = scaleSeriesToTotal(baseArr, target);
                        } else if (selectedFiltro !== "hoy") {
                          const days =
                            selectedFiltro === "sieteDias"
                              ? 7
                              : selectedFiltro === "treintaDias"
                              ? 30
                              : 14;
                          const period = getPeriodTotals(
                            selectedSucursal,
                            days
                          );
                          scaled = scaleSeriesToTotal(baseArr, period.ventas);
                        }

                        return [
                          { label: "Efectivo", ingresos: scaled[0].value },
                          { label: "Tarjeta", ingresos: scaled[1].value },
                        ];
                      })()}
                      height={260}
                      isDark={isDark}
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ChartMockup
                    type="toplist"
                    title="Productos Más Vendidos"
                    subtitle={
                      selectedFiltro === "hoy"
                        ? "Top 5 de hoy"
                        : selectedFiltro === "diaEspecifico"
                        ? "Top 5 del día"
                        : "Top 5 del período"
                    }
                    data={(() => {
                      const base =
                        selectedSucursal === "todas"
                          ? productosTopAll
                          : (sucursalActual?.productosTopVentas || []).map(
                              (p) => ({ label: p.nombre, value: p.cantidad })
                            );

                      if (selectedFiltro === "hoy") return base;

                      if (selectedFiltro === "diaEspecifico") {
                        const target =
                          selectedSucursal === "todas"
                            ? currentData.pedidosAyer
                            : sucursalActual?.metricas.pedidosAyer || 0;
                        return scaleSeriesToTotal(base, target);
                      }

                      const days =
                        selectedFiltro === "sieteDias"
                          ? 7
                          : selectedFiltro === "treintaDias"
                          ? 30
                          : 14;
                      const period = getPeriodTotals(selectedSucursal, days);
                      return scaleSeriesToTotal(base, period.pedidos);
                    })()}
                    isDark={isDark}
                  />
                </motion.div>
              </div>
            </div>
          )}

          {/* Personal View */}
          {adminView === "personal" && (
            <div className="p-6 space-y-4">
              {/* Barra de acciones */}
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <SucursalesTabs
                  sucursales={sucursales}
                  selected={selectedSucursal}
                  onSelect={(id) => setSelectedSucursal(id)}
                  isDark={isDark}
                  includeAllTab={false}
                />
                <div className="flex items-center gap-3 sm:ml-auto">
                  <div className="relative">
                    <Search
                      className={cn(
                        "w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2",
                        isDark ? "text-neutral-400" : "text-neutral-500"
                      )}
                    />
                    <input
                      value={busquedaPersonal}
                      onChange={(e) => setBusquedaPersonal(e.target.value)}
                      placeholder="Buscar por nombre o rol..."
                      className={cn(
                        "pl-9 pr-3 h-10 rounded-md border",
                        isDark
                          ? "bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500"
                          : "bg-white border-neutral-300 text-neutral-900 placeholder-neutral-500"
                      )}
                    />
                  </div>
                  <button
                    className={cn(
                      "inline-flex items-center gap-2 px-3 py-2 rounded-md",
                      "bg-primary-orange text-white hover:opacity-95"
                    )}
                    title="Demo"
                  >
                    <Plus className="w-4 h-4" /> Añadir
                  </button>
                </div>
              </div>

              {!sucursalActual ? (
                <div
                  className={cn(
                    "rounded-xl p-8 text-center",
                    isDark
                      ? "bg-neutral-900 border border-neutral-800 text-neutral-300"
                      : "bg-white border border-neutral-200 text-neutral-600"
                  )}
                >
                  Selecciona una sucursal para ver el personal
                </div>
              ) : (
                // Listado por roles (solo UI)
                (() => {
                  const personal = sucursalActual.personalActivo || [];
                  const q = busquedaPersonal.trim().toLowerCase();
                  const filtrados = q
                    ? personal.filter(
                        (p) =>
                          p.nombre.toLowerCase().includes(q) ||
                          p.rol.toLowerCase().includes(q)
                      )
                    : personal;
                  // Normalizar roles para no separar por género (Mesera/Mesero => Mesero, etc.)
                  const normalizeRole = (rol: string): string => {
                    const r = rol.trim().toLowerCase();
                    if (r === "mesera" || r === "mesero") return "Mesero";
                    if (r === "cocinera" || r === "cocinero") return "Cocinero";
                    if (r === "cajera" || r === "cajero") return "Cajero";
                    if (r === "gerenta" || r === "gerente") return "Gerente";
                    return r.charAt(0).toUpperCase() + r.slice(1);
                  };

                  const filtradosNorm = filtrados.map((p) => ({
                    ...p,
                    rolNorm: normalizeRole(p.rol),
                  }));
                  const roles = Array.from(
                    new Set(filtradosNorm.map((p) => p.rolNorm))
                  );

                  if (filtrados.length === 0) {
                    return (
                      <div
                        className={cn(
                          "rounded-xl p-8 text-center",
                          isDark
                            ? "bg-neutral-900 border border-neutral-800 text-neutral-300"
                            : "bg-white border border-neutral-200 text-neutral-600"
                        )}
                      >
                        No hay resultados para esta búsqueda
                      </div>
                    );
                  }

                  const getInitials = (name: string) => {
                    const parts = name.trim().split(/\s+/);
                    return (parts[0][0] + (parts[1]?.[0] || "")).toUpperCase();
                  };

                  return (
                    <div className="space-y-8">
                      {roles.map((rol) => {
                        const porRol = filtradosNorm
                          .filter((p) => p.rolNorm === rol)
                          .map(({ rolNorm, ...rest }) => rest);
                        return (
                          <div key={rol}>
                            <div className="flex items-center gap-3 mb-3">
                              <h3 className="text-lg font-semibold">{rol}</h3>
                              <span
                                className={cn(
                                  "px-2 py-0.5 text-xs rounded-full border",
                                  isDark
                                    ? "bg-neutral-800 border-neutral-700 text-neutral-300"
                                    : "bg-neutral-100 border-neutral-300 text-neutral-700"
                                )}
                              >
                                {porRol.length}
                              </span>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                              {porRol.map((persona, index) => (
                                <motion.div
                                  key={`${rol}-${persona.nombre}-${index}`}
                                  initial={{ opacity: 0, y: 16 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: index * 0.04 }}
                                  className={cn(
                                    "p-4 rounded-lg border",
                                    isDark
                                      ? "bg-neutral-900 border-neutral-800"
                                      : "bg-white border-neutral-200"
                                  )}
                                >
                                  <div className="flex items-start gap-4">
                                    <div className="h-12 w-12 rounded-full border-2 border-primary-orange/30 bg-primary-orange/10 flex items-center justify-center text-primary-orange font-semibold">
                                      {getInitials(persona.nombre)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="font-semibold truncate">
                                        {persona.nombre}
                                      </p>
                                      <p
                                        className={cn(
                                          "text-xs",
                                          isDark
                                            ? "text-neutral-400"
                                            : "text-neutral-600"
                                        )}
                                      >
                                        Turno: {persona.turno}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="mt-4 flex items-center gap-2 border-t pt-3 border-neutral-200 dark:border-neutral-800">
                                    <button
                                      className={cn(
                                        "flex-1 inline-flex items-center justify-center gap-2 px-3 py-1.5 text-sm rounded-md border",
                                        isDark
                                          ? "border-neutral-700 text-neutral-200 hover:bg-neutral-800"
                                          : "border-neutral-300 text-neutral-700 hover:bg-neutral-100"
                                      )}
                                      title="Demo"
                                    >
                                      <Pencil className="w-4 h-4" /> Editar
                                    </button>
                                    <button
                                      className={cn(
                                        "flex-1 inline-flex items-center justify-center gap-2 px-3 py-1.5 text-sm rounded-md border",
                                        isDark
                                          ? "border-neutral-700 text-neutral-200 hover:bg-neutral-800"
                                          : "border-neutral-300 text-neutral-700 hover:bg-neutral-100"
                                      )}
                                      title="Demo"
                                    >
                                      <UserMinus className="w-4 h-4" />{" "}
                                      Desactivar
                                    </button>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* Mesas View */}
          {adminView === "mesas" && (
            <div className="p-6 space-y-6">
              <SucursalesTabs
                sucursales={sucursales}
                selected={selectedSucursal}
                onSelect={(id) => setSelectedSucursal(id)}
                isDark={isDark}
                includeAllTab={false}
              />

              {/* Barra de acciones (solo demo, deshabilitada) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-2">
                  <button
                    disabled
                    title="Demo"
                    className={cn(
                      "inline-flex items-center gap-2 px-3 py-2 rounded-md",
                      "bg-primary-orange text-white hover:opacity-95",
                      "cursor-not-allowed"
                    )}
                  >
                    <Store className="w-4 h-4" />
                    <span className="text-sm">Añadir Sala</span>
                  </button>
                  <button
                    disabled
                    title="Demo"
                    className={cn(
                      "inline-flex items-center gap-2 px-3 py-2 rounded-md",
                      "bg-primary-orange text-white hover:opacity-95",
                      "cursor-not-allowed"
                    )}
                  >
                    <Plus className="w-4 h-4" />
                    <span className="text-sm">Añadir Mesa</span>
                  </button>
                  <button
                    disabled
                    title="Demo"
                    className={cn(
                      "inline-flex items-center gap-2 px-3 py-2 rounded-md",
                      "bg-primary-orange text-white hover:opacity-95",
                      "cursor-not-allowed"
                    )}
                  >
                    <Move className="w-4 h-4" />
                    <span className="text-sm">Mover Mesas</span>
                  </button>
                </div>
              </div>

              {!sucursalActual ? (
                <div
                  className={cn(
                    "rounded-xl p-8 text-center",
                    isDark
                      ? "bg-neutral-900 border border-neutral-800 text-neutral-300"
                      : "bg-white border border-neutral-200 text-neutral-600"
                  )}
                >
                  Selecciona una sucursal para ver la distribución de mesas
                </div>
              ) : (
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
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">Mapa de Mesas</h3>
                    <span
                      className={cn(
                        "text-sm px-2 py-0.5 rounded-full border",
                        isDark
                          ? "bg-neutral-800 border-neutral-700 text-neutral-300"
                          : "bg-neutral-100 border-neutral-300 text-neutral-700"
                      )}
                    >
                      {(() => {
                        const mesas = generateDemoMesas(sucursalActual.id);
                        return `${mesas.length} mesas`;
                      })()}
                    </span>
                  </div>
                  {(() => {
                    const mesas = generateDemoMesas(sucursalActual.id);
                    return (
                      <MesasMapDemo
                        mesas={mesas}
                        altura={520}
                        isDark={isDark}
                      />
                    );
                  })()}
                </motion.div>
              )}
            </div>
          )}

          {/* Inventario View */}
          {adminView === "inventario" && sucursalActual && (
            <div className="p-6">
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
                <h3 className="text-xl font-bold mb-2">
                  Alertas de Inventario
                </h3>
                <p
                  className={cn(
                    isDark ? "text-neutral-400" : "text-neutral-600",
                    "mb-6"
                  )}
                >
                  {sucursalActual.nombre.replace(
                    "Taquería Los Compadres - ",
                    ""
                  )}
                </p>

                {sucursalActual.inventarioCritico.length > 0 ? (
                  <div className="space-y-4">
                    {sucursalActual.inventarioCritico.map((item, index) => {
                      const porcentaje = (item.stock / item.minimo) * 100;
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className={cn(
                            "p-4 rounded-lg",
                            isDark
                              ? "bg-neutral-800 border border-red-400/30"
                              : "bg-red-50 border border-red-200"
                          )}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <AlertTriangle className="w-5 h-5 text-primary-red" />
                              <div>
                                <p className="font-semibold">{item.producto}</p>
                                <p
                                  className={cn(
                                    "text-sm",
                                    isDark
                                      ? "text-neutral-400"
                                      : "text-neutral-600"
                                  )}
                                >
                                  Stock actual: {item.stock} | Mínimo:{" "}
                                  {item.minimo}
                                </p>
                              </div>
                            </div>
                            <span className="text-2xl font-bold text-primary-orange">
                              {Math.round(porcentaje)}%
                            </span>
                          </div>
                          <div
                            className={cn(
                              "rounded-full h-2 overflow-hidden",
                              isDark ? "bg-neutral-700" : "bg-neutral-200"
                            )}
                          >
                            <div
                              className="h-full bg-gradient-primary transition-all duration-500"
                              style={{ width: `${Math.min(porcentaje, 100)}%` }}
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-primary-orange/40 mx-auto mb-4" />
                    <p
                      className={cn(
                        isDark ? "text-neutral-500" : "text-neutral-500"
                      )}
                    >
                      Sin alertas de inventario
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Mapa de Mesas (Demo visual, sin arrastre) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "rounded-xl p-6 mt-6 shadow-soft",
                  isDark
                    ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
                    : "bg-white border border-neutral-200 text-neutral-900"
                )}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">
                    Distribución de Mesas (Demo)
                  </h3>
                  <span
                    className={cn(
                      "text-sm px-2 py-0.5 rounded-full border",
                      isDark
                        ? "bg-neutral-800 border-neutral-700 text-neutral-300"
                        : "bg-neutral-100 border-neutral-300 text-neutral-700"
                    )}
                  >
                    {(() => {
                      const mesas = generateDemoMesas(sucursalActual.id);
                      return `${mesas.length} mesas`;
                    })()}
                  </span>
                </div>
                {(() => {
                  const mesas = generateDemoMesas(sucursalActual.id);
                  return (
                    <MesasMapDemo mesas={mesas} altura={520} isDark={isDark} />
                  );
                })()}
              </motion.div>
            </div>
          )}

          {/* Reportes View */}
          {adminView === "reportes" && sucursalActual && (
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
                {/* Etiqueta comparativa */}
                <div
                  className={cn(
                    "text-xs mb-4",
                    isDark ? "text-neutral-400" : "text-neutral-600"
                  )}
                >
                  {comparativaLabelReportes}
                </div>

                {/* Top 5 */}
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
                              <h4 className="font-semibold truncate">
                                {p.nombre}
                              </h4>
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
                                  {" "}
                                  {p.cambioVendidos >= 0
                                    ? `↑ ${p.cambioVendidos}%`
                                    : `↓ ${Math.abs(p.cambioVendidos)}%`}
                                </span>
                              )}
                            </div>
                            <div className="text-sm">
                              <span className="text-neutral-500">
                                Ingresos:
                              </span>{" "}
                              <span className="font-semibold">
                                {formatCurrency(p.ventasTotales)}
                              </span>
                            </div>
                            {Array.isArray(p.tendencia) &&
                              p.tendencia.length > 0 && (
                                <div className="mt-2">
                                  <Sparkline
                                    data={p.tendencia}
                                    width={120}
                                    height={28}
                                  />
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

                {/* Buscador y contador */}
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

                {/* Tabla */}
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
                                setOrdenProductos((prev) => ({
                                  col: "precio",
                                  dir:
                                    prev.col === "precio" && prev.dir === "desc"
                                      ? "asc"
                                      : "desc",
                                }));
                                setPaginaProductos(1);
                              }}
                            >
                              Precio
                            </th>
                            <th
                              className="text-right py-2 px-2 cursor-pointer"
                              onClick={() => {
                                setOrdenProductos((prev) => ({
                                  col: "vendidos",
                                  dir:
                                    prev.col === "vendidos" &&
                                    prev.dir === "desc"
                                      ? "asc"
                                      : "desc",
                                }));
                                setPaginaProductos(1);
                              }}
                            >
                              Vendidos
                            </th>
                            <th
                              className="text-right py-2 px-2 cursor-pointer"
                              onClick={() => {
                                setOrdenProductos((prev) => ({
                                  col: "ventasTotales",
                                  dir:
                                    prev.col === "ventasTotales" &&
                                    prev.dir === "desc"
                                      ? "asc"
                                      : "desc",
                                }));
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
                                  setOrdenProductos((prev) => ({
                                    col: "cambioVentas",
                                    dir:
                                      prev.col === "cambioVentas" &&
                                      prev.dir === "desc"
                                        ? "asc"
                                        : "desc",
                                  }));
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
                                isDark
                                  ? "border-neutral-800"
                                  : "border-neutral-200"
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
                                    <div className="font-medium">
                                      {p.nombre}
                                    </div>
                                    <div
                                      className={cn(
                                        "text-xs",
                                        isDark
                                          ? "text-neutral-400"
                                          : "text-neutral-500"
                                      )}
                                    >
                                      {p.precio
                                        ? `Precio base: ${formatCurrency(
                                            p.precio
                                          )}`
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
                                      isDark
                                        ? "text-neutral-500"
                                        : "text-neutral-500"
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

                    {/* Paginación */}
                    {totalPaginasProductos > 1 && (
                      <div className="flex justify-center items-center gap-2 mt-6">
                        <button
                          disabled={paginaProductos === 1}
                          onClick={() =>
                            setPaginaProductos((p) => Math.max(1, p - 1))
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
                        {Array.from({ length: totalPaginasProductos }).map(
                          (_, i) => (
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
                          )
                        )}
                        <button
                          disabled={paginaProductos === totalPaginasProductos}
                          onClick={() =>
                            setPaginaProductos((p) =>
                              Math.min(totalPaginasProductos, p + 1)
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
                      className={cn(
                        isDark ? "text-neutral-400" : "text-neutral-500"
                      )}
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
          )}
        </div>
      </div>
    </DemoWrapper>
  );
}

// Sidebar de escritorio (colapsable)
function SidebarDesktop({
  isDark,
  expanded,
  onToggle,
  adminView,
  setAdminView,
  sidebarItems,
}: {
  isDark: boolean;
  expanded: boolean;
  onToggle: () => void;
  adminView: AdminView;
  setAdminView: (v: AdminView) => void;
  sidebarItems: { id: AdminView; label: string; icon: any }[];
}) {
  const Aside = motion.aside;
  return (
    <Aside
      initial={false}
      animate={{ width: expanded ? 290 : 64 }}
      transition={{ type: "tween", duration: 0.25 }}
      className={cn(
        "hidden lg:flex flex-col h-full min-h-0 border-r shadow-lg inset-y-0",
        isDark
          ? "bg-[#1f1f1f] border-neutral-800 text-white"
          : "bg-white border-neutral-200 text-neutral-800"
      )}
      style={{ height: "100%" }}
    >
      {/* Header */}
      <div
        className={cn(
          "flex items-center h-16 border-b px-4",
          isDark ? "border-neutral-800" : "border-neutral-200"
        )}
      >
        {expanded ? (
          <div className="flex items-center gap-2">
            <img
              src="/EasyOrder.png"
              alt="EasyOrder Logo"
              className="h-7 w-auto"
            />
            <span className="font-bold text-primary-orange">EasyOrder</span>
          </div>
        ) : (
          <div className="flex-1" />
        )}
        <button
          className={cn(
            "ml-auto inline-flex items-center justify-center rounded-md p-2 cursor-pointer",
            isDark
              ? "text-white hover:bg-white/10"
              : "text-neutral-700 hover:bg-neutral-100"
          )}
          aria-label={expanded ? "Colapsar" : "Expandir"}
          onClick={onToggle}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Contenido con scroll */}
      <div
        className="flex-1 min-h-0 overflow-y-auto"
        style={{ height: "calc(100% - 64px)" }}
      >
        {expanded ? (
          <nav className="p-4 space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = adminView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAdminView(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors cursor-pointer",
                    isActive
                      ? isDark
                        ? "bg-white/10 text-white"
                        : "bg-primary-orange/10 text-primary-orange"
                      : isDark
                      ? "text-white/70 hover:bg-white/5 hover:text-white"
                      : "text-neutral-700 hover:bg-neutral-100"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 items-center justify-center rounded-md",
                      isActive
                        ? isDark
                          ? "bg-primary-orange/25 ring-1 ring-primary-orange/40"
                          : "bg-primary-orange/15 ring-1 ring-primary-orange/30"
                        : isDark
                        ? "bg-neutral-800/70"
                        : "bg-neutral-100"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5",
                        isActive
                          ? "text-primary-orange"
                          : isDark
                          ? "text-primary-orange"
                          : "text-primary-orange"
                      )}
                    />
                  </span>
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </nav>
        ) : (
          <nav className="flex flex-col items-center gap-3 py-4">
            {sidebarItems.map(({ id, icon: Icon, label }) => {
              const isActive = adminView === id;
              return (
                <button
                  key={id}
                  title={label}
                  onClick={() => setAdminView(id)}
                  className={cn(
                    "inline-flex h-12 w-12 items-center justify-center rounded-lg transition-colors",
                    isActive
                      ? isDark
                        ? "bg-white/10"
                        : "bg-primary-orange/10"
                      : isDark
                      ? "hover:bg-white/5"
                      : "hover:bg-neutral-100"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 items-center justify-center rounded-md cursor-pointer",
                      isActive
                        ? isDark
                          ? "bg-primary-orange/25 ring-1 ring-primary-orange/40"
                          : "bg-primary-orange/15 ring-1 ring-primary-orange/30"
                        : isDark
                        ? "bg-neutral-800/70"
                        : "bg-neutral-100"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5",
                        isActive
                          ? "text-primary-orange"
                          : isDark
                          ? "text-primary-orange"
                          : "text-primary-orange"
                      )}
                    />
                  </span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </Aside>
  );
}

// Sidebar overlay móvil

function SidebarMobile({
  isDark,
  adminView,
  setAdminView,
  sidebarItems,
  onClose,
}: {
  isDark: boolean;
  adminView: AdminView;
  setAdminView: (v: AdminView) => void;
  sidebarItems: { id: AdminView; label: string; icon: any }[];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="lg:hidden absolute inset-0 z-40"
    >
      {/* Backdrop (solo dentro del área del demo) */}
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      {/* Panel */}
      <motion.div
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        exit={{ x: -280 }}
        transition={{ type: "tween", duration: 0.25 }}
        className={cn(
          "relative w-72 h-full flex flex-col border-r shadow-xl",
          isDark
            ? "bg-[#1f1f1f] border-neutral-800 text-white"
            : "bg-white border-neutral-200 text-neutral-800"
        )}
      >
        <div
          className={cn(
            "flex items-center h-16 border-b px-4",
            isDark ? "border-neutral-800" : "border-neutral-200"
          )}
        >
          <div className="flex items-center gap-2">
            <img
              src="/EasyOrder.png"
              alt="EasyOrder Logo"
              className="h-7 w-auto"
            />
            <span className="font-bold text-primary-orange">EasyOrder</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar menú"
            className={cn(
              "ml-auto inline-flex items-center justify-center rounded-md p-2",
              isDark
                ? "text-white hover:bg-white/10"
                : "text-neutral-700 hover:bg-neutral-100"
            )}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="p-4 space-y-2 overflow-y-auto flex-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = adminView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAdminView(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                  isActive
                    ? isDark
                      ? "bg-white/5 text-white"
                      : "bg-primary-orange/5 text-primary-orange"
                    : isDark
                    ? "text-white/70 hover:bg-white/5 hover:text-white"
                    : "text-neutral-700 hover:bg-neutral-100"
                )}
              >
                <span
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center rounded-md",
                    isActive
                      ? isDark
                        ? "bg-primary-orange/25 ring-1 ring-primary-orange/40"
                        : "bg-primary-orange/15 ring-1 ring-primary-orange/30"
                      : isDark
                      ? "bg-neutral-800/70"
                      : "bg-neutral-100"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      isActive
                        ? "text-primary-orange"
                        : isDark
                        ? "text-primary-orange"
                        : "text-primary-orange"
                    )}
                  />
                </span>
                <span className="text-base">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </motion.div>
    </motion.div>
  );
}
