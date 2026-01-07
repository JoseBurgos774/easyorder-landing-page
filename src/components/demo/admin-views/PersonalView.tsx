"use client";
import { motion } from "framer-motion";
import { Plus, Pencil, UserMinus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import SucursalesTabs from "../SucursalesTabs";
import { sucursales } from "@/data/demoMockup";

export default function PersonalView({
  isDark,
  selectedSucursal,
  setSelectedSucursal,
  busquedaPersonal,
  setBusquedaPersonal,
}: {
  isDark: boolean;
  selectedSucursal: string | "todas";
  setSelectedSucursal: (id: string | "todas") => void;
  busquedaPersonal: string;
  setBusquedaPersonal: (v: string) => void;
}) {
  const sucursalActual =
    selectedSucursal === "todas"
      ? null
      : sucursales.find((s) => s.id === selectedSucursal) || null;

  return (
    <div className="p-6 space-y-4">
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
                              <UserMinus className="w-4 h-4" /> Desactivar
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
  );
}
