'use client'

import { useProgress } from '@/contexts/ProgressContext'
import { Roadmap } from '@/data/roadmaps'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Check, Clock, Lock } from 'lucide-react'

interface RoadmapVisualProps {
  roadmap: Roadmap
}

export default function RoadmapVisual({ roadmap }: RoadmapVisualProps) {
  const { getProgressForTutorials } = useProgress()

  // Calcular progreso de cada step
  const getStepProgress = (tutorialesIds: string[]) => {
    return getProgressForTutorials(tutorialesIds)
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-soft overflow-hidden">
      <h3 className="text-2xl font-bold mb-8">Roadmap de Aprendizaje</h3>

      {/* Desktop Timeline */}
      <div className="hidden lg:block">
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-16 left-0 right-0 h-1 bg-neutral-200" />
          <div className="absolute top-16 left-0 h-1 bg-gradient-primary transition-all duration-500" style={{ width: `${(roadmap.steps.filter((s, i) => getStepProgress(s.tutorialesIds) === 100).length / roadmap.steps.length) * 100}%` }} />

          <div className="grid grid-cols-7 gap-4">
            {roadmap.steps.map((step, index) => {
              const stepProgressPercent = getStepProgress(step.tutorialesIds)
              const isCompleted = stepProgressPercent === 100
              const isInProgress = stepProgressPercent > 0 && stepProgressPercent < 100
              const isLocked = index > 0 && getStepProgress(roadmap.steps[index - 1].tutorialesIds) < 100

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Step Circle */}
                  <div className="flex flex-col items-center mb-4">
                    <div
                      className={cn(
                        'relative z-10 w-32 h-32 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg transition-all duration-300',
                        isCompleted
                          ? 'bg-gradient-primary text-white'
                          : isInProgress
                          ? `bg-gradient-to-br ${roadmap.color} text-white ring-4 ring-primary-yellow/50`
                          : isLocked
                          ? 'bg-neutral-200 text-neutral-400'
                          : `bg-gradient-to-br ${roadmap.color} text-white`
                      )}
                    >
                      {isCompleted ? (
                        <Check className="w-12 h-12" />
                      ) : isLocked ? (
                        <Lock className="w-8 h-8" />
                      ) : isInProgress ? (
                        <div className="flex flex-col items-center">
                          <span className="text-lg">{stepProgressPercent}%</span>
                        </div>
                      ) : (
                        index + 1
                      )}
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="text-center">
                    <h4 className={cn(
                      'font-bold mb-2 text-sm',
                      isLocked && 'text-neutral-400'
                    )}>
                      {step.titulo}
                    </h4>
                    <p className={cn(
                      'text-xs mb-2 line-clamp-2',
                      isLocked ? 'text-neutral-400' : 'text-neutral-600'
                    )}>
                      {step.descripcion}
                    </p>
                    <div className={cn(
                      'flex items-center justify-center gap-1 text-xs',
                      isLocked ? 'text-neutral-400' : 'text-neutral-500'
                    )}>
                      <Clock className="w-3 h-3" />
                      <span>{step.duracionTotal}min</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mobile Timeline */}
      <div className="lg:hidden space-y-4">
        {roadmap.steps.map((step, index) => {
          const stepProgressPercent = getStepProgress(step.tutorialesIds)
          const isCompleted = stepProgressPercent === 100
          const isInProgress = stepProgressPercent > 0 && stepProgressPercent < 100
          const isLocked = index > 0 && getStepProgress(roadmap.steps[index - 1].tutorialesIds) < 100

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex gap-4"
            >
              {/* Vertical Line */}
              {index < roadmap.steps.length - 1 && (
                <div className="absolute left-8 top-20 bottom-0 w-1 bg-neutral-200" />
              )}

              {/* Step Circle */}
              <div
                className={cn(
                  'relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold shadow-lg flex-shrink-0',
                  isCompleted
                    ? 'bg-gradient-primary text-white'
                    : isInProgress
                    ? `bg-gradient-to-br ${roadmap.color} text-white ring-4 ring-primary-yellow/50`
                    : isLocked
                    ? 'bg-neutral-200 text-neutral-400'
                    : `bg-gradient-to-br ${roadmap.color} text-white`
                )}
              >
                {isCompleted ? (
                  <Check className="w-8 h-8" />
                ) : isLocked ? (
                  <Lock className="w-6 h-6" />
                ) : isInProgress ? (
                  <span className="text-sm">{stepProgressPercent}%</span>
                ) : (
                  index + 1
                )}
              </div>

              {/* Step Content */}
              <div className="flex-1 pb-8">
                <h4 className={cn(
                  'font-bold mb-2',
                  isLocked && 'text-neutral-400'
                )}>
                  {step.titulo}
                </h4>
                <p className={cn(
                  'text-sm mb-2',
                  isLocked ? 'text-neutral-400' : 'text-neutral-600'
                )}>
                  {step.descripcion}
                </p>
                <div className={cn(
                  'flex items-center gap-2 text-sm',
                  isLocked ? 'text-neutral-400' : 'text-neutral-500'
                )}>
                  <Clock className="w-4 h-4" />
                  <span>{step.duracionTotal} minutos</span>
                  <span className="text-neutral-300">•</span>
                  <span>{step.tutorialesIds.length} tutoriales</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-8 pt-6 border-t flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${roadmap.color}`} />
          <span className="text-neutral-600">Por completar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
          <span className="text-neutral-600">Completado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-neutral-200 flex items-center justify-center">
            <Lock className="w-3 h-3 text-neutral-400" />
          </div>
          <span className="text-neutral-600">Bloqueado</span>
        </div>
      </div>
    </div>
  )
}

