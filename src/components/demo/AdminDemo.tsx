"use client";

import ChartMockup from "@/components/demo/ChartMockup";
import DemoWrapper from "@/components/demo/DemoWrapper";
import MetricCard from "@/components/demo/MetricCard";
import { useDemo } from "@/contexts/DemoContext";
import {
  calcularCambio,
  getTotalesConsolidados,
  sucursales,
} from "@/data/demoMockup";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BarChart3,
  Building2,
  DollarSign,
  Home,
  Package,
  Receipt,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";

export default function AdminDemo() {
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

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "sucursales", label: "Sucursales", icon: Store },
    { id: "reportes", label: "Reportes", icon: BarChart3 },
    { id: "inventario", label: "Inventario", icon: Package },
    { id: "personal", label: "Personal", icon: Users },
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
    >
      <div className="flex h-full">
        {/* Sidebar */}
        <div className="w-64 bg-gradient-dark text-white p-6 flex flex-col">
          <div className="mb-8">
            <h2 className="font-bold text-lg mb-1">Panel Admin</h2>
            <p className="text-sm text-white/60">Demo Interactiva</p>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = adminView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAdminView(item.id as any)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                    isActive
                      ? "bg-white/20 text-white font-semibold"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto bg-neutral-50">
          {/* Top Bar */}
          <div className="bg-white border-b p-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">
                {adminView === "dashboard" && "Dashboard General"}
                {adminView === "sucursales" && "Gestión de Sucursales"}
                {adminView === "reportes" && "Reportes y Analytics"}
                {adminView === "inventario" && "Control de Inventario"}
                {adminView === "personal" && "Gestión de Personal"}
              </h1>

              {/* Sucursal Selector */}
              <select
                value={selectedSucursal}
                onChange={(e) => setSelectedSucursal(e.target.value)}
                className="px-4 py-2 border border-neutral-200 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary-orange"
              >
                <option value="todas">Todas las Sucursales</option>
                {sucursales.map((suc) => (
                  <option key={suc.id} value={suc.id}>
                    {suc.nombre.replace("Taquería Los Compadres - ", "")}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dashboard View */}
          {adminView === "dashboard" && (
            <div className="p-6 space-y-6">
              {/* KPIs */}
              <div className="grid grid-cols-4 gap-4">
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
                />
                <MetricCard
                  titulo="Pedidos"
                  valor={currentData.pedidosHoy}
                  cambio={calcularCambio(
                    currentData.pedidosHoy,
                    currentData.pedidosAyer
                  )}
                  icono={ShoppingBag}
                  color="from-blue-500 to-cyan-500"
                  delay={0.1}
                />
                <MetricCard
                  titulo="Ticket Promedio"
                  valor={currentData.ticketPromedio}
                  icono={Receipt}
                  formato="moneda"
                  color="from-purple-500 to-pink-500"
                  delay={0.2}
                />
                <MetricCard
                  titulo="Mesas Ocupadas"
                  valor={`${currentData.mesasOcupadas}/${currentData.mesasTotal}`}
                  icono={Users}
                  color="from-green-500 to-emerald-500"
                  delay={0.3}
                />
              </div>

              {/* Charts */}
              <div className="grid lg:grid-cols-2 gap-6">
                {sucursalActual && (
                  <>
                    <ChartMockup
                      type="line"
                      title="Ventas por Hora"
                      data={sucursalActual.ventasPorHora.map((v) => ({
                        label: v.hora,
                        value: v.ventas,
                      }))}
                      height={250}
                    />
                    <ChartMockup
                      type="bar"
                      title="Productos Más Vendidos"
                      data={sucursalActual.productosTopVentas.map((p) => ({
                        label: p.nombre,
                        value: p.cantidad,
                      }))}
                      height={250}
                    />
                  </>
                )}
              </div>

              {/* Métodos de Pago y Alertas */}
              <div className="grid lg:grid-cols-2 gap-6">
                {sucursalActual && (
                  <ChartMockup
                    type="pie"
                    title="Métodos de Pago"
                    data={[
                      {
                        label: "Efectivo",
                        value: sucursalActual.metodosPago.efectivo,
                        color: "#4ECDC4",
                      },
                      {
                        label: "Tarjeta",
                        value: sucursalActual.metodosPago.tarjeta,
                        color: "#FF6B35",
                      },
                      {
                        label: "Digital",
                        value: sucursalActual.metodosPago.digital,
                        color: "#FDBA12",
                      },
                    ]}
                  />
                )}

                {/* Alertas de Inventario */}
                {sucursalActual &&
                  sucursalActual.inventarioCritico.length > 0 && (
                    <div className="bg-white rounded-xl p-6 shadow-soft">
                      <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-yellow-500" />
                        Inventario Crítico
                      </h4>
                      <div className="space-y-3">
                        {sucursalActual.inventarioCritico.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200"
                          >
                            <div>
                              <p className="font-semibold text-sm">
                                {item.producto}
                              </p>
                              <p className="text-xs text-neutral-600">
                                Mínimo: {item.minimo} unidades
                              </p>
                            </div>
                            <span className="text-lg font-bold text-yellow-700">
                              {item.stock}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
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
                    className="bg-white rounded-xl p-6 shadow-soft hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{suc.nombre}</h3>
                        <p className="text-neutral-600 flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          {suc.ubicacion}
                        </p>
                      </div>
                      <div
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-semibold",
                          suc.metricas.mesasOcupadas / suc.metricas.mesasTotal >
                            0.7
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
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
                      <div className="text-center p-4 bg-neutral-50 rounded-lg">
                        <p className="text-2xl font-bold gradient-text">
                          ${suc.metricas.ventasHoy.toLocaleString()}
                        </p>
                        <p className="text-xs text-neutral-600">Ventas Hoy</p>
                      </div>
                      <div className="text-center p-4 bg-neutral-50 rounded-lg">
                        <p className="text-2xl font-bold text-blue-600">
                          {suc.metricas.pedidosHoy}
                        </p>
                        <p className="text-xs text-neutral-600">Pedidos</p>
                      </div>
                      <div className="text-center p-4 bg-neutral-50 rounded-lg">
                        <p className="text-2xl font-bold text-purple-600">
                          ${suc.metricas.ticketPromedio}
                        </p>
                        <p className="text-xs text-neutral-600">Ticket Prom.</p>
                      </div>
                      <div className="text-center p-4 bg-neutral-50 rounded-lg">
                        <p className="text-2xl font-bold text-green-600">
                          {suc.metricas.mesasOcupadas}/{suc.metricas.mesasTotal}
                        </p>
                        <p className="text-xs text-neutral-600">Mesas</p>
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
              <div className="bg-white rounded-xl p-6 shadow-soft">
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
                      className="flex items-center gap-4 p-4 bg-neutral-50 rounded-lg"
                    >
                      <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                        {persona.nombre.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{persona.nombre}</p>
                        <p className="text-sm text-neutral-600">
                          {persona.rol}
                        </p>
                        <p className="text-xs text-neutral-500">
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
              <div className="bg-white rounded-xl p-6 shadow-soft">
                <h3 className="text-xl font-bold mb-2">
                  Alertas de Inventario
                </h3>
                <p className="text-neutral-600 mb-6">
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
                          className="p-4 bg-red-50 border border-red-200 rounded-lg"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <AlertTriangle className="w-5 h-5 text-red-500" />
                              <div>
                                <p className="font-semibold">{item.producto}</p>
                                <p className="text-sm text-neutral-600">
                                  Stock actual: {item.stock} | Mínimo:{" "}
                                  {item.minimo}
                                </p>
                              </div>
                            </div>
                            <span className="text-2xl font-bold text-red-600">
                              {Math.round(porcentaje)}%
                            </span>
                          </div>
                          <div className="bg-neutral-200 rounded-full h-2 overflow-hidden">
                            <div
                              className="h-full bg-red-500 transition-all duration-500"
                              style={{ width: `${Math.min(porcentaje, 100)}%` }}
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                    <p className="text-neutral-500">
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
              <div className="bg-white rounded-xl p-6 shadow-soft">
                <h3 className="text-xl font-bold mb-6">Top 5 Productos</h3>
                <div className="space-y-4">
                  {sucursalActual.productosTopVentas.map((producto, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-semibold">{producto.nombre}</p>
                          <p className="text-sm text-neutral-600">
                            {producto.cantidad} vendidos
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold gradient-text">
                          ${producto.ingresos.toLocaleString()}
                        </p>
                        <p className="text-xs text-neutral-500">ingresos</p>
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
