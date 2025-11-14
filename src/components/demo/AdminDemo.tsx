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
  ClipboardList,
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
  MapPin,
} from "lucide-react";
import SucursalesTabs from "./SucursalesTabs";
// Icons for toolbar are reused from existing imports (Store, Utensils, Pencil, Receipt, X, Plus)
import MesasMapDemo, { generateDemoMesas } from "./mesas/MesasMapDemo";
import FiltersTabs from "./FiltersTabs";
import DashboardView from "./admin-views/DashboardView";
import SucursalesView from "./admin-views/SucursalesView";
import PersonalView from "./admin-views/PersonalView";
import MesasView from "./admin-views/MesasView";
import EstadisticasProductosView from "./admin-views/EstadisticasProductosView";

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

  // Al entrar a la vista de Estadísticas de Productos, si está seleccionada "todas",
  // seleccionamos automáticamente la primera sucursal para que se muestre contenido.
  useEffect(() => {
    if (
      adminView === "estadisticasProductos" &&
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
    {
      id: "estadisticasProductos",
      label: "Estadísticas de Productos",
      icon: BarChart,
    },
  ];

  // Opciones premium desactivadas para la demo
  const disabledSidebarItems: { label: string; icon: any }[] = [
    { label: "Gestión de Cajas y Ventas", icon: Receipt },
    { label: "Mapa de Calor de Mesas", icon: MapPin },
    { label: "Gestión de Menús", icon: Utensils },
    { label: "Pedidos de Sucursales", icon: ClipboardList },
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
          disabledSidebarItems={disabledSidebarItems}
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
              disabledSidebarItems={disabledSidebarItems}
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
                  {adminView === "estadisticasProductos" &&
                    "Estadísticas de Productos"}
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
            <DashboardView
              isDark={isDark}
              selectedSucursal={selectedSucursal}
              setSelectedSucursal={setSelectedSucursal}
            />
          )}

          {/* Sucursales View */}
          {adminView === "sucursales" && (
            <SucursalesView
              isDark={isDark}
              selectedSucursal={selectedSucursal}
              setSelectedSucursal={setSelectedSucursal}
              selectedFiltro={selectedFiltro}
              setSelectedFiltro={setSelectedFiltro}
            />
          )}

          {/* Personal View */}
          {adminView === "personal" && (
            <PersonalView
              isDark={isDark}
              selectedSucursal={selectedSucursal}
              setSelectedSucursal={setSelectedSucursal}
              busquedaPersonal={busquedaPersonal}
              setBusquedaPersonal={setBusquedaPersonal}
            />
          )}

          {/* Mesas View */}
          {adminView === "mesas" && (
            <MesasView
              isDark={isDark}
              selectedSucursal={selectedSucursal}
              setSelectedSucursal={setSelectedSucursal}
            />
          )}

          {adminView === "estadisticasProductos" && (
            <EstadisticasProductosView
              isDark={isDark}
              selectedSucursal={selectedSucursal}
              setSelectedSucursal={setSelectedSucursal}
              selectedFiltro={selectedFiltro}
              setSelectedFiltro={setSelectedFiltro}
              busquedaProductos={busquedaProductos}
              setBusquedaProductos={setBusquedaProductos}
              ordenProductos={ordenProductos}
              setOrdenProductos={setOrdenProductos}
              paginaProductos={paginaProductos}
              setPaginaProductos={setPaginaProductos}
              ELEMENTOS_POR_PAGINA={ELEMENTOS_POR_PAGINA}
            />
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
  disabledSidebarItems,
}: {
  isDark: boolean;
  expanded: boolean;
  onToggle: () => void;
  adminView: AdminView;
  setAdminView: (v: AdminView) => void;
  sidebarItems: { id: AdminView; label: string; icon: any }[];
  disabledSidebarItems?: { label: string; icon: any }[];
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
            {disabledSidebarItems?.length ? (
              <>
                <div
                  className={cn(
                    "h-px my-3",
                    isDark ? "bg-white/10" : "bg-neutral-200"
                  )}
                />
                {disabledSidebarItems.map(({ label, icon: Icon }, idx) => (
                  <div
                    key={`disabled-${idx}`}
                    aria-disabled
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg opacity-60 cursor-not-allowed",
                      isDark ? "text-white/50" : "text-neutral-500"
                    )}
                    title="Función premium (demo)"
                  >
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-md",
                        isDark ? "bg-neutral-800/70" : "bg-neutral-100"
                      )}
                    >
                      <Icon className="h-5 w-5 text-primary-orange" />
                    </span>
                    <span className="text-sm">{label}</span>
                  </div>
                ))}
              </>
            ) : null}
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
            {disabledSidebarItems?.length ? (
              <>
                <div
                  className={cn(
                    "h-px my-2 w-9",
                    isDark ? "bg-white/10" : "bg-neutral-200"
                  )}
                />
                {disabledSidebarItems.map(({ label, icon: Icon }, idx) => (
                  <div
                    key={`disabled-rail-${idx}`}
                    title={label}
                    aria-disabled
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-lg opacity-60 cursor-not-allowed"
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-md",
                        isDark ? "bg-neutral-800/70" : "bg-neutral-100"
                      )}
                    >
                      <Icon className="h-5 w-5 text-primary-orange" />
                    </span>
                  </div>
                ))}
              </>
            ) : null}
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
  disabledSidebarItems,
  onClose,
}: {
  isDark: boolean;
  adminView: AdminView;
  setAdminView: (v: AdminView) => void;
  sidebarItems: { id: AdminView; label: string; icon: any }[];
  disabledSidebarItems?: { label: string; icon: any }[];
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
          {disabledSidebarItems?.length ? (
            <>
              <div
                className={cn(
                  "h-px my-3",
                  isDark ? "bg-white/10" : "bg-neutral-200"
                )}
              />
              {disabledSidebarItems.map(({ label, icon: Icon }, idx) => (
                <div
                  key={`disabled-mobile-${idx}`}
                  aria-disabled
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg opacity-60 cursor-not-allowed",
                    isDark ? "text-white/50" : "text-neutral-600"
                  )}
                  title="Función premium (demo)"
                >
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 items-center justify-center rounded-md",
                      isDark ? "bg-neutral-800/70" : "bg-neutral-100"
                    )}
                  >
                    <Icon className="h-5 w-5 text-primary-orange" />
                  </span>
                  <span className="text-base">{label}</span>
                </div>
              ))}
            </>
          ) : null}
        </nav>
      </motion.div>
    </motion.div>
  );
}
