'use client'

import { Producto } from '@/data/demoMockup'
import { motion } from 'framer-motion'
import { Plus, Sparkles, Star } from 'lucide-react'
import Image from 'next/image'

interface ProductCardProps {
  producto: Producto
  onAdd: (producto: Producto) => void
}

export default function ProductCard({ producto, onAdd }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-soft hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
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
            e.currentTarget.style.display = 'none'
          }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {producto.popular && (
            <span className="flex items-center gap-1 bg-primary-orange text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              <Star className="w-3 h-3 fill-current" />
              Popular
            </span>
          )}
          {producto.nuevo && (
            <span className="flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              <Sparkles className="w-3 h-3" />
              Nuevo
            </span>
          )}
        </div>

        {/* Add Button Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            className="w-14 h-14 bg-primary-orange rounded-full flex items-center justify-center shadow-xl opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Plus className="w-7 h-7 text-white" />
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h4 className="font-bold text-lg mb-1 group-hover:text-primary-orange transition-colors">
          {producto.nombre}
        </h4>
        <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
          {producto.descripcion}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold gradient-text">
            ${producto.precio}
          </span>
          <button className="w-8 h-8 bg-primary-orange rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

