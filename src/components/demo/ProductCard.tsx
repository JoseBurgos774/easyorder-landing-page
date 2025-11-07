"use client";

import { Producto } from "@/data/demoMockup";
import { motion } from "framer-motion";
import { Plus, Sparkles, Star } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  producto: Producto;
  onAdd: (producto: Producto) => void;
}

export default function ProductCard({ producto, onAdd }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-soft hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer h-full flex flex-col"
      onClick={() => onAdd(producto)}
    >
      {/* Image */}
      <div className="relative aspect-square bg-gradient-soft overflow-hidden">
        <Image
          src={producto.imagen}
          alt={producto.nombre}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        {/* Overlay de agregar en hover eliminado según solicitud */}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h4 className="font-bold text-lg mb-1 group-hover:text-primary-orange transition-colors line-clamp-2">
          {producto.nombre}
        </h4>
        <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
          {producto.descripcion}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-bold gradient-text">
            ${producto.precio}
          </span>
          <button className="w-8 h-8 bg-primary-orange rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
