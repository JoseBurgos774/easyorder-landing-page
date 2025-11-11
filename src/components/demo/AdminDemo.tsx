"use client";

import ChartMockup from "@/components/demo/ChartMockup";
import DemoWrapper from "@/components/demo/DemoWrapper";
import MetricCard from "@/components/demo/MetricCard";
import { useDemo, AdminView } from "@/contexts/DemoContext";
import {
  calcularCambio,
  getTotalesConsolidados,
  sucursales,
} from "@/data/demoMockup";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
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
} from "lucide-react";
import SucursalesTabs from "./SucursalesTabs";

export default function AdminDemo() {
  const [isDark, setIsDark] = useState(false);
  const [desktopExpanded, setDesktopExpanded] = useState(true); // escritorio: ancho vs rail
  const [mobileOpen, setMobileOpen] = useState(false); // sidebar móvil overlay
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

  const productosTopAll = useMemo(() => {
    const map = new Map<string, number>();
    sucursales.forEach((s) => {
      s.productosTopVentas.forEach((p) => {
        map.set(p.nombre, (map.get(p.nombre) ?? 0) + p.cantidad);
      });
    });
    const arr = Array.from(map.entries()).map(([nombre, cantidad]) => ({
      label: nombre,
      value: cantidad,
    }));
    arr.sort((a, b) => b.value - a.value);
    return arr.slice(0, 5);
  }, []);

  const metodosPagoAll = useMemo(() => {
    let efectivo = 0,
      tarjeta = 0,
      digital = 0;
    sucursales.forEach((s) => {
      efectivo += s.metodosPago.efectivo;
      tarjeta += s.metodosPago.tarjeta;
      digital += s.metodosPago.digital;
    });
    return [
      { label: "Efectivo", value: efectivo, color: "#FFC107" },
      { label: "Tarjeta", value: tarjeta, color: "#FF8C00" },
      { label: "Digital", value: digital, color: "#E74C3C" },
    ];
  }, []);

  const inventarioCriticoAll = useMemo(() => {
    return sucursales.flatMap((s) =>
      s.inventarioCritico.map((i) => ({ ...i }))
    );
  }, []);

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
            "flex-1 overflow-y-auto",
            isDark
              ? "bg-neutral-950 text-neutral-100"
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
                    ? "bg-white/10 text-white hover:bg-white/15"
                    : "bg-neutral-100 text-neutral-800 hover:bg-neutral-200"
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
                  color="from-primary-yellow via-primary-orange to-primary-red"
                  delay={0.1}
                  isDark={isDark}
                />
                <MetricCard
                  titulo="Ticket Promedio"
                  valor={currentData.ticketPromedio}
                  icono={Receipt}
                  formato="moneda"
                  color="from-primary-yellow via-primary-orange to-primary-red"
                  delay={0.2}
                  isDark={isDark}
                />
                <MetricCard
                  titulo="Mesas Ocupadas"
                  valor={`${currentData.mesasOcupadas}/${currentData.mesasTotal}`}
                  icono={Users}
                  color="from-primary-yellow via-primary-orange to-primary-red"
                  delay={0.3}
                  isDark={isDark}
                />
              </div>

              {/* Charts */}
              <div className="grid lg:grid-cols-2 gap-6">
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
                <ChartMockup
                  type="bar"
                  title="Productos Más Vendidos"
                  data={
                    selectedSucursal === "todas"
                      ? productosTopAll
                      : (sucursalActual?.productosTopVentas || []).map((p) => ({
                          label: p.nombre,
                          value: p.cantidad,
                        }))
                  }
                  height={250}
                  isDark={isDark}
                />
              </div>

              {/* Métodos de Pago y Alertas */}
              <div className="grid lg:grid-cols-2 gap-6">
                <ChartMockup
                  type="pie"
                  title="Métodos de Pago"
                  data={
                    selectedSucursal === "todas"
                      ? metodosPagoAll
                      : [
                          {
                            label: "Efectivo",
                            value: sucursalActual?.metodosPago.efectivo || 0,
                            color: "#FFC107",
                          },
                          {
                            label: "Tarjeta",
                            value: sucursalActual?.metodosPago.tarjeta || 0,
                            color: "#FF8C00",
                          },
                          {
                            label: "Digital",
                            value: sucursalActual?.metodosPago.digital || 0,
                            color: "#E74C3C",
                          },
                        ]
                  }
                  isDark={isDark}
                />

                {/* Alertas de Inventario */}
                {(() => {
                  const inventarioData =
                    selectedSucursal === "todas"
                      ? inventarioCriticoAll
                      : sucursalActual?.inventarioCritico || [];
                  return (
                    inventarioData.length > 0 && (
                      <div
                        className={cn(
                          "rounded-xl p-6 shadow-soft",
                          isDark
                            ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
                            : "bg-white border border-neutral-200 text-neutral-900"
                        )}
                      >
                        <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-primary-yellow" />
                          Inventario Crítico
                        </h4>
                        <div className="space-y-3">
                          {inventarioData.map((item, index) => (
                            <div
                              key={index}
                              className={cn(
                                "flex items-center justify-between p-3 rounded-lg border",
                                isDark
                                  ? "bg-neutral-800 border-neutral-700"
                                  : "bg-white/50 backdrop-blur-sm border-primary-orange/20"
                              )}
                            >
                              <div>
                                <p className="font-semibold text-sm">
                                  {item.producto}
                                </p>
                                <p
                                  className={cn(
                                    "text-xs",
                                    isDark
                                      ? "text-neutral-400"
                                      : "text-neutral-600"
                                  )}
                                >
                                  Mínimo: {item.minimo} unidades
                                </p>
                              </div>
                              <span className="text-lg font-bold text-primary-orange">
                                {item.stock}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  );
                })()}
              </div>
            </div>
          )}

          {/* Sucursales View */}
          {adminView === "sucursales" && (
            <div className="p-6 space-y-6">
              <div className="grid gap-6">
                {sucursales.map((suc, index) => (
                  <motion.div
                    key={suc.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={cn(
                      "rounded-xl p-6 shadow-soft hover:shadow-lg transition-shadow",
                      isDark
                        ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
                        : "bg-white border border-neutral-200 text-neutral-900"
                    )}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{suc.nombre}</h3>
                        <p
                          className={cn(
                            "flex items-center gap-2",
                            isDark ? "text-neutral-400" : "text-neutral-600"
                          )}
                        >
                          <Building2 className="w-4 h-4" />
                          {suc.ubicacion}
                        </p>
                      </div>
                      <div
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-semibold",
                          suc.metricas.mesasOcupadas / suc.metricas.mesasTotal >
                            0.7
                            ? "bg-primary-orange/10 text-primary-orange"
                            : "bg-primary-yellow/10 text-primary-yellow"
                        )}
                      >
                        {Math.round(
                          (suc.metricas.mesasOcupadas /
                            suc.metricas.mesasTotal) *
                            100
                        )}
                        % ocupación
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      <div
                        className={cn(
                          "text-center p-4 rounded-lg shadow-sm",
                          isDark
                            ? "bg-neutral-800 border border-neutral-700"
                            : "bg-white border border-neutral-200"
                        )}
                      >
                        <p className="text-2xl font-bold gradient-text">
                          ${suc.metricas.ventasHoy.toLocaleString()}
                        </p>
                        <p
                          className={cn(
                            "text-xs",
                            isDark ? "text-neutral-400" : "text-neutral-600"
                          )}
                        >
                          Ventas Hoy
                        </p>
                      </div>
                      <div
                        className={cn(
                          "text-center p-4 rounded-lg shadow-sm",
                          isDark
                            ? "bg-neutral-800 border border-neutral-700"
                            : "bg-white border border-neutral-200"
                        )}
                      >
                        <p className="text-2xl font-bold text-primary-orange">
                          {suc.metricas.pedidosHoy}
                        </p>
                        <p
                          className={cn(
                            "text-xs",
                            isDark ? "text-neutral-400" : "text-neutral-600"
                          )}
                        >
                          Pedidos
                        </p>
                      </div>
                      <div
                        className={cn(
                          "text-center p-4 rounded-lg shadow-sm",
                          isDark
                            ? "bg-neutral-800 border border-neutral-700"
                            : "bg-white border border-neutral-200"
                        )}
                      >
                        <p className="text-2xl font-bold text-primary-yellow">
                          ${suc.metricas.ticketPromedio}
                        </p>
                        <p
                          className={cn(
                            "text-xs",
                            isDark ? "text-neutral-400" : "text-neutral-600"
                          )}
                        >
                          Ticket Prom.
                        </p>
                      </div>
                      <div
                        className={cn(
                          "text-center p-4 rounded-lg shadow-sm",
                          isDark
                            ? "bg-neutral-800 border border-neutral-700"
                            : "bg-white border border-neutral-200"
                        )}
                      >
                        <p className="text-2xl font-bold text-primary-red">
                          {suc.metricas.mesasOcupadas}/{suc.metricas.mesasTotal}
                        </p>
                        <p
                          className={cn(
                            "text-xs",
                            isDark ? "text-neutral-400" : "text-neutral-600"
                          )}
                        >
                          Mesas
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Personal View */}
          {adminView === "personal" && sucursalActual && (
            <div className="p-6">
              <div
                className={cn(
                  "rounded-xl p-6 shadow-soft",
                  isDark
                    ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
                    : "bg-white border border-neutral-200 text-neutral-900"
                )}
              >
                <h3 className="text-xl font-bold mb-6">
                  Personal Activo -{" "}
                  {sucursalActual.nombre.replace(
                    "Taquería Los Compadres - ",
                    ""
                  )}
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sucursalActual.personalActivo.map((persona, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-lg",
                        isDark
                          ? "bg-neutral-800 border border-neutral-700"
                          : "bg-neutral-50 border border-neutral-200"
                      )}
                    >
                      <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                        {persona.nombre.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{persona.nombre}</p>
                        <p
                          className={cn(
                            "text-sm",
                            isDark ? "text-neutral-400" : "text-neutral-600"
                          )}
                        >
                          {persona.rol}
                        </p>
                        <p
                          className={cn(
                            "text-xs",
                            isDark ? "text-neutral-500" : "text-neutral-500"
                          )}
                        >
                          {persona.turno}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Inventario View */}
          {adminView === "inventario" && sucursalActual && (
            <div className="p-6">
              <div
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
              </div>
            </div>
          )}

          {/* Reportes View */}
          {adminView === "reportes" && sucursalActual && (
            <div className="p-6 space-y-6">
              <div
                className={cn(
                  "rounded-xl p-6 shadow-soft",
                  isDark
                    ? "bg-neutral-900 border border-neutral-800 text-neutral-100"
                    : "bg-white border border-neutral-200 text-neutral-900"
                )}
              >
                <h3 className="text-xl font-bold mb-6">Top 5 Productos</h3>
                <div className="space-y-4">
                  {sucursalActual.productosTopVentas.map((producto, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={cn(
                        "flex items-center justify-between p-4 rounded-lg",
                        isDark
                          ? "bg-neutral-800 border border-neutral-700"
                          : "bg-neutral-50 border border-neutral-200"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold ring-1 ring-primary-orange/30">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-semibold">{producto.nombre}</p>
                          <p
                            className={cn(
                              "text-sm",
                              isDark ? "text-neutral-400" : "text-neutral-600"
                            )}
                          >
                            {producto.cantidad} vendidos
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold gradient-text">
                          ${producto.ingresos.toLocaleString()}
                        </p>
                        <p
                          className={cn(
                            "text-xs",
                            isDark ? "text-neutral-500" : "text-neutral-500"
                          )}
                        >
                          ingresos
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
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
        "hidden lg:flex flex-col min-h-0 border-r shadow-lg inset-y-0",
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
