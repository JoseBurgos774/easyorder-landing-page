"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { DollarSign, Receipt, ShoppingBag, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import ChartMockup from "@/components/demo/ChartMockup";
import MetricCard from "@/components/demo/MetricCard";
import SucursalesTabs from "../SucursalesTabs";
import {
  calcularCambio,
  getTotalesConsolidados,
  sucursales,
} from "@/data/demoMockup";

export default function DashboardView({
  isDark,
  selectedSucursal,
  setSelectedSucursal,
}: {
  isDark: boolean;
  selectedSucursal: string | "todas";
  setSelectedSucursal: (id: string | "todas") => void;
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

  return (
    <div className={cn("p-6 space-y-6")}>
      <SucursalesTabs
        sucursales={sucursales}
        selected={selectedSucursal}
        onSelect={(id) => setSelectedSucursal(id)}
        isDark={isDark}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          titulo="Ventas Hoy"
          valor={currentData.ventasHoy}
          cambio={calcularCambio(currentData.ventasHoy, currentData.ventasAyer)}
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
                : (sucursalActual?.productosTopVentas || []).map((p) => ({
                    label: p.nombre,
                    value: p.cantidad,
                  }))
            }
            isDark={isDark}
          />
        </motion.div>
      </div>
    </div>
  );
}
