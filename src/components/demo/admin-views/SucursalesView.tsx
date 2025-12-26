"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, Receipt, ShoppingBag, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import ChartMockup from "@/components/demo/ChartMockup";
import SucursalesTabs from "../SucursalesTabs";
import FiltersTabs from "../FiltersTabs";
import {
  getPeriodTotals,
  getTotalesConsolidados,
  sucursales,
} from "@/data/demoMockup";
import MetricCard from "@/components/demo/MetricCard";

export default function SucursalesView({
  isDark,
  selectedSucursal,
  setSelectedSucursal,
  selectedFiltro,
  setSelectedFiltro,
}: {
  isDark: boolean;
  selectedSucursal: string | "todas";
  setSelectedSucursal: (id: string | "todas") => void;
  selectedFiltro: string;
  setSelectedFiltro: (id: string) => void;
}) {
  const sucursalActual =
    selectedSucursal === "todas"
      ? null
      : sucursales.find((s) => s.id === selectedSucursal) || null;

  const currentData = useMemo(() => {
    if (selectedSucursal === "todas") return getTotalesConsolidados();
    return sucursalActual?.metricas || getTotalesConsolidados();
  }, [selectedSucursal, sucursalActual]);

  type XY = { label: string; value: number };

  const ventasPorHoraAll = useMemo<XY[]>(() => {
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

  const clientesPorHoraAll = useMemo<XY[]>(() => {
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

  const pedidosPorHoraAll = useMemo<XY[]>(() => {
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
      const factor = 0.9 + 0.2 * sin + 0.1 * cos;
      const value = Math.max(0, Math.round(base * factor));
      out.push({ label, value });
    }
    return out;
  }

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
      const serieHoy =
        selectedSucursal === "todas"
          ? ventasPorHoraAll
          : (sucursalActual?.ventasPorHora || []).map((v) => ({
              label: v.hora,
              value: v.ventas,
            }));
      return scaleSeriesToTotal(serieHoy, baseAyerTotal);
    }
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

  return (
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(() => {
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
            days === 1 ? fmt(today) : `${fmt(startDate)} - ${fmt(endDate)}`;

          return (
            <>
              <MetricCard
                titulo={days === 1 ? "Ventas Hoy" : `Ventas (${days} días)`}
                valor={periodTotals.ventas}
                icono={DollarSign}
                formato="moneda"
                delay={0}
                subtexto={subtext}
                isDark={isDark}
              />

              <MetricCard
                titulo={days === 1 ? "Clientes Hoy" : `Clientes (${days} días)`}
                valor={periodTotals.clientes}
                icono={Users}
                formato="numero"
                delay={0.05}
                subtexto={subtext}
                isDark={isDark}
              />

              <MetricCard
                titulo={days === 1 ? "Pedidos" : `Pedidos (${days} días)`}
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

      <div className="grid gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <ChartMockup
            type="line"
            title={`Ventas por ${granularity === "hora" ? "Hora" : "Día"}`}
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
              title={`Clientes por ${granularity === "hora" ? "Hora" : "Día"}`}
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
                if (granularity === "hora") {
                  return ventasDataFiltro.map((point, index) => {
                    const clientesPoint = clientesDataFiltro[index];
                    const ticketPromedio =
                      clientesPoint && clientesPoint.value > 0
                        ? Math.round(point.value / clientesPoint.value)
                        : 0;
                    return { label: point.label, value: ticketPromedio };
                  });
                }
                const days = ventasDataFiltro.length;
                if (
                  selectedSucursal !== "todas" &&
                  sucursalActual &&
                  Array.isArray(sucursalActual.ticketPromedioPorDia) &&
                  (sucursalActual.ticketPromedioPorDia as number[]).length > 0
                ) {
                  const arr = sucursalActual.ticketPromedioPorDia as number[];
                  const slice = arr.slice(Math.max(0, arr.length - days));
                  return slice.map((v, i) => ({
                    label: ventasDataFiltro[i]?.label || "",
                    value: Math.round(v),
                  }));
                }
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
            title={`Pedidos por ${granularity === "hora" ? "Hora" : "Día"}`}
            data={pedidosDataFiltro}
            height={250}
            isDark={isDark}
          />
        </motion.div>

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
                    : (sucursalActual?.ingresosPorCategoria || []).map((c) => ({
                        label: c.categoria,
                        value: c.ingresos,
                      }));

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
                    : 14;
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
                  const period = getPeriodTotals(selectedSucursal, days);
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
                  const period = getPeriodTotals(selectedSucursal, days);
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
              const map = new Map<string, number>();
              if (selectedSucursal === "todas") {
                sucursales.forEach((s) => {
                  s.productosTopVentas.forEach((p) => {
                    map.set(p.nombre, (map.get(p.nombre) ?? 0) + p.cantidad);
                  });
                });
              } else {
                (sucursalActual?.productosTopVentas || []).forEach((p) => {
                  map.set(p.nombre, (map.get(p.nombre) ?? 0) + p.cantidad);
                });
              }
              let base = Array.from(map.entries())
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([nombre, cantidad]) => ({
                  label: nombre,
                  value: cantidad,
                }));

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
  );
}
