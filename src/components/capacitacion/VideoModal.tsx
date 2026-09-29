'use client'

import { useProgress } from '@/contexts/ProgressContext'
import { Tutorial, tutoriales } from '@/data/tutoriales'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronRight, Clock, ExternalLink, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface VideoModalProps {
  tutorial: Tutorial
  onClose: () => void
}

export default function VideoModal({ tutorial, onClose }: VideoModalProps) {
  const { isTutorialCompleted, markAsCompleted, markAsIncomplete } = useProgress()
  const [isCompleted, setIsCompleted] = useState(false)

  // Sincronizar con el estado global
  useEffect(() => {
    setIsCompleted(isTutorialCompleted(tutorial.id))
  }, [tutorial.id, isTutorialCompleted])

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const handleToggleCompleted = () => {
    if (isCompleted) {
      markAsIncomplete(tutorial.id)
      setIsCompleted(false)
    } else {
      markAsCompleted(tutorial.id)
      setIsCompleted(true)
    }
  }

  // Get related tutorials (same herramienta)
  const tutorialesRelacionados = tutoriales
    .filter(t => t.herramienta === tutorial.herramienta && t.id !== tutorial.id)
    .slice(0, 3)

  const nivelConfig = {
    basico: { color: 'bg-green-100 text-green-700', label: 'Básico' },
    intermedio: { color: 'bg-yellow-100 text-yellow-700', label: 'Intermedio' },
    avanzado: { color: 'bg-red-100 text-red-700', label: 'Avanzado' },
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative z-10 w-full max-w-6xl max-h-[90vh] m-4 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Content Container */}
          <div className="flex-1 overflow-y-auto">
            {/* Video Player */}
            <div className="relative w-full bg-black" style={{ paddingTop: '56.25%' }}>
              {/* <iframe
                className="absolute inset-0 w-full h-full"
                src={tutorial.videoUrl}
                title={tutorial.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              /> */}

              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <p className="text-lg font-medium text-white md:text-xl">
                  Los tutoriales aún no están disponibles
                </p>
              </div>
            </div>

            {/* Tutorial Info */}
            <div className="p-6 md:p-8">
              {/* Checkbox de Completado */}
              <div className="mb-6">
                <button
                  onClick={handleToggleCompleted}
                  className={cn(
                    'flex items-center gap-3 w-full p-4 rounded-xl border-2 transition-all duration-200',
                    isCompleted
                      ? 'bg-green-50 border-green-500 hover:bg-green-100'
                      : 'bg-neutral-50 border-neutral-200 hover:border-primary-orange hover:bg-neutral-100'
                  )}
                >
                  <div
                    className={cn(
                      'w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors',
                      isCompleted
                        ? 'bg-green-500 border-green-500'
                        : 'bg-white border-neutral-300'
                    )}
                  >
                    {isCompleted && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <div className="flex-1 text-left">
                    <p className={cn(
                      'font-semibold',
                      isCompleted ? 'text-green-700' : 'text-neutral-700'
                    )}>
                      {isCompleted ? '¡Tutorial Completado!' : 'Marcar como completado'}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {isCompleted
                        ? 'Haz click para marcar como pendiente'
                        : 'Marca este tutorial como visto para trackear tu progreso'}
                    </p>
                  </div>
                </button>
              </div>

              <div className="flex flex-wrap items-start gap-4 mb-6">
                <div className="flex-1">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">
                    {tutorial.titulo}
                  </h2>
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className={cn('px-3 py-1 rounded-full text-sm font-semibold', nivelConfig[tutorial.nivel].color)}>
                      {nivelConfig[tutorial.nivel].label}
                    </span>
                    <span className="px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-sm font-medium flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {tutorial.duracion} minutos
                    </span>
                    {tutorial.roles.map((rol) => (
                      <span
                        key={rol}
                        className="px-3 py-1 bg-primary-orange/10 text-primary-orange rounded-full text-sm font-medium capitalize"
                      >
                        {rol}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="prose max-w-none mb-8">
                <h3 className="text-lg font-semibold mb-3">Descripción</h3>
                <p className="text-neutral-700 leading-relaxed">
                  {tutorial.descripcionCompleta}
                </p>
              </div>

              {/* Prerequisites */}
              {tutorial.prerequisitos && tutorial.prerequisitos.length > 0 && (
                <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-semibold mb-2 text-yellow-900">Pre-requisitos</h4>
                  <p className="text-sm text-yellow-800">
                    Se recomienda completar primero: {tutorial.prerequisitos.join(', ')}
                  </p>
                </div>
              )}

              {/* Resources */}
              {tutorial.recursos.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4">Recursos Visuales</h3>
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {tutorial.recursos.map((recurso, index) => (
                      <div
                        key={index}
                        className="relative aspect-video bg-neutral-100 rounded-lg overflow-hidden group cursor-pointer"
                      >
                        <img
                          src={recurso}
                          alt={`Recurso ${index + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                          <ExternalLink className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Tutorials */}
              {tutorialesRelacionados.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Tutoriales Relacionados</h3>
                  <div className="space-y-3">
                    {tutorialesRelacionados.map((relTutorial) => (
                      <div
                        key={relTutorial.id}
                        className="flex items-center gap-4 p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer group"
                      >
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                          <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{relTutorial.titulo}</p>
                          <p className="text-sm text-neutral-600">{relTutorial.duracion} min</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

