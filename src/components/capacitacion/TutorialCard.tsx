'use client'

import { useProgress } from '@/contexts/ProgressContext'
import { Tutorial } from '@/data/tutoriales'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Check, Clock, Play, Star } from 'lucide-react'

interface TutorialCardProps {
  tutorial: Tutorial
  onClick?: () => void
}

export default function TutorialCard({ tutorial, onClick }: TutorialCardProps) {
  const { isTutorialCompleted } = useProgress()
  const isCompleted = isTutorialCompleted(tutorial.id)

  const nivelConfig = {
    basico: { color: 'bg-green-100 text-green-700', label: 'Básico' },
    intermedio: { color: 'bg-yellow-100 text-yellow-700', label: 'Intermedio' },
    avanzado: { color: 'bg-red-100 text-red-700', label: 'Avanzado' },
  }

  const nivel = nivelConfig[tutorial.nivel]

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={cn(
        "bg-white rounded-xl shadow-soft hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group relative",
        isCompleted && "ring-2 ring-green-500"
      )}
    >
      {/* Completado Badge */}
      {isCompleted && (
        <div className="absolute top-2 left-2 z-20 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
          <Check className="w-3 h-3" />
          Completado
        </div>
      )}

      {/* Thumbnail */}
      <div className="relative aspect-video bg-gradient-soft overflow-hidden">
        {tutorial.recursos[0] ? (
          <img
            src={tutorial.recursos[0]}
            alt={tutorial.titulo}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-6xl text-neutral-200">📹</div>
          </div>
        )}

        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-8 h-8 text-primary-orange ml-1" fill="currentColor" />
          </div>
        </div>

        {/* Nivel Badge */}
        <div className="absolute top-3 right-3">
          <span className={cn('px-3 py-1 rounded-full text-xs font-semibold', nivel.color)}>
            {nivel.label}
          </span>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {tutorial.duracion} min
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h4 className={cn(
          "font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary-orange transition-colors",
          isCompleted && "text-green-700"
        )}>
          {tutorial.titulo}
        </h4>
        <p className="text-sm text-neutral-600 mb-4 line-clamp-2">
          {tutorial.descripcion}
        </p>

        {/* Roles Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {tutorial.roles.map((rol) => (
            <span
              key={rol}
              className="px-2 py-1 bg-neutral-100 text-neutral-600 rounded text-xs font-medium capitalize"
            >
              {rol}
            </span>
          ))}
        </div>

        {/* Rating (Placeholder) */}
        <div className="flex items-center gap-2 pt-3 border-t border-neutral-100">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-primary-yellow text-primary-yellow" />
            ))}
          </div>
          <span className="text-xs text-neutral-500">4.9/5</span>
        </div>
      </div>
    </motion.div>
  )
}

