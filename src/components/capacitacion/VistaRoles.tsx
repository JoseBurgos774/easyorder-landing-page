'use client'

import { useProgress } from '@/contexts/ProgressContext'
import { getRoadmapByRol, roadmaps } from '@/data/roadmaps'
import { getDuracionTotalByRol, getTutorialesByRol, Rol, Tutorial } from '@/data/tutoriales'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
    Check,
    ChefHat,
    ChevronRight,
    Clock,
  Lock,
    Shield,
    TrendingUp,
    Users
} from 'lucide-react'
import { useState } from 'react'
import RoadmapVisual from './RoadmapVisual'
import VideoModal from './VideoModal'

const rolesConfig = {
  administrador: {
    icon: Shield,
    color: 'from-blue-500 to-cyan-500',
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  gerente: {
    icon: TrendingUp,
    color: 'from-green-500 to-emerald-500',
    textColor: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  personal: {
    icon: Users,
    color: 'from-orange-500 to-red-500',
    textColor: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  cocina: {
    icon: ChefHat,
    color: 'from-purple-500 to-pink-500',
    textColor: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
}

export default function VistaRoles() {
  const [selectedRol, setSelectedRol] = useState<Rol>('administrador')
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null)
  const { getProgressForTutorials, isTutorialCompleted, isLoaded } = useProgress()

  const roadmap = getRoadmapByRol(selectedRol)
  const tutoriales = getTutorialesByRol(selectedRol)
  const duracionTotal = getDuracionTotalByRol(selectedRol)

  // Calcular progreso del rol seleccionado
  const tutorialIds = tutoriales.map(t => t.id)
  const progressPercent = isLoaded ? getProgressForTutorials(tutorialIds) : 0
  const stepsProgress = roadmap
    ? roadmap.steps.map(step => getProgressForTutorials(step.tutorialesIds))
    : []

  const isStepLocked = (stepIndex: number) => {
    if (!roadmap || stepIndex === 0) return false
    return stepsProgress[stepIndex - 1] < 100
  }

  return (
    <div className="space-y-8">
      {/* Tabs de Roles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {roadmaps.map((roadmapItem) => {
          const config = rolesConfig[roadmapItem.rol]
          const Icon = config.icon
          const isSelected = selectedRol === roadmapItem.rol

          return (
            <motion.button
              key={roadmapItem.rol}
              onClick={() => setSelectedRol(roadmapItem.rol)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'relative p-6 rounded-2xl text-left transition-all duration-300',
                isSelected
                  ? 'bg-white shadow-xl ring-2 ring-primary-orange'
                  : 'bg-white shadow-soft hover:shadow-lg'
              )}
            >
              {isSelected && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-primary opacity-5 rounded-2xl"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}

              <div className="relative">
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center mb-3',
                  `bg-gradient-to-br ${config.color}`
                )}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-1">{roadmapItem.nombre}</h3>
                <p className="text-sm text-neutral-600 mb-3">
                  {roadmapItem.steps.length} módulos
                </p>
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                  <Clock className="w-4 h-4" />
                  <span>{Math.floor(roadmapItem.duracionTotal / 60)}h {roadmapItem.duracionTotal % 60}min</span>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Contenido del Rol Seleccionado */}
      {roadmap && (
        <motion.div
          key={selectedRol}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-8"
        >
          {/* Header del Rol */}
          <div className="bg-white rounded-2xl p-8 shadow-soft">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold mb-3">
                  Capacitación para {roadmap.nombre}
                </h2>
                <p className="text-lg text-neutral-600 mb-4">
                  {roadmap.descripcion}
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary-orange" />
                    <span>{roadmap.steps.length} módulos de aprendizaje</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary-yellow" />
                    <span>{tutoriales.length} tutoriales en video</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success" />
                    <span>{Math.floor(duracionTotal / 60)}h {duracionTotal % 60}min de contenido</span>
                  </div>
                </div>
              </div>
            </div>

             {/* Progress Bar */}
             <div className="bg-neutral-100 rounded-full h-3 overflow-hidden">
               <div
                 className="h-full bg-gradient-primary transition-all duration-500"
                 style={{ width: `${progressPercent}%` }}
               />
             </div>
             <p className="text-sm text-neutral-500 mt-2">
               {progressPercent > 0
                 ? `${progressPercent}% completado - ¡Sigue así!`
                 : 'Comienza tu capacitación para trackear tu progreso'}
             </p>
          </div>

          {/* Roadmap Visual */}
          <RoadmapVisual roadmap={roadmap} />

          {/* Lista de Tutoriales por Step */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Todos los Tutoriales</h3>
            {roadmap.steps.map((step, index) => {
              const stepTutoriales = tutoriales.filter(t =>
                step.tutorialesIds.includes(t.id)
              )
              const stepLocked = isStepLocked(index)

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-soft"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-white',
                      `bg-gradient-to-br ${rolesConfig[selectedRol].color}`
                    )}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold mb-2">{step.titulo}</h4>
                      <p className="text-neutral-600 mb-3">{step.descripcion}</p>
                      <div className="flex items-center gap-2 text-sm text-neutral-500">
                        <Clock className="w-4 h-4" />
                        <span>{step.duracionTotal} minutos</span>
                      </div>
                    </div>
                  </div>

                   <div className="grid sm:grid-cols-2 gap-3 mt-4">
                     {stepTutoriales.map((tutorial) => {
                       const isCompleted = isTutorialCompleted(tutorial.id)
                       const isLocked = stepLocked

                       return (
                         <div
                           key={tutorial.id}
                           onClick={() => {
                             if (!isLocked) {
                               setSelectedTutorial(tutorial)
                             }
                           }}
                           className={cn(
                             'flex items-center gap-3 p-3 rounded-lg transition-colors group relative',
                             isCompleted ? 'bg-green-50 border border-green-200' : 'bg-neutral-50',
                             isLocked
                               ? 'opacity-60 cursor-not-allowed'
                               : 'hover:bg-neutral-100 cursor-pointer'
                           )}
                         >
                           <div className={cn(
                             'w-10 h-10 rounded-lg flex items-center justify-center shadow-sm',
                             isCompleted ? 'bg-green-500' : isLocked ? 'bg-neutral-200' : 'bg-white'
                           )}>
                             {isCompleted ? (
                               <Check className="w-5 h-5 text-white" />
                             ) : isLocked ? (
                               <Lock className="w-5 h-5 text-neutral-400" />
                             ) : (
                               <ChevronRight className="w-5 h-5 text-primary-orange group-hover:translate-x-1 transition-transform" />
                             )}
                           </div>
                           <div className="flex-1 min-w-0">
                             <p className={cn(
                               'font-medium text-sm truncate',
                               isCompleted && 'line-through text-neutral-500'
                             )}>
                               {tutorial.titulo}
                             </p>
                             <p className="text-xs text-neutral-500">{tutorial.duracion} min</p>
                           </div>
                           <span className={cn(
                             'px-2 py-1 rounded text-xs font-medium',
                             tutorial.nivel === 'basico' && 'bg-green-100 text-green-700',
                             tutorial.nivel === 'intermedio' && 'bg-yellow-100 text-yellow-700',
                             tutorial.nivel === 'avanzado' && 'bg-red-100 text-red-700'
                           )}>
                             {tutorial.nivel.charAt(0).toUpperCase() + tutorial.nivel.slice(1)}
                           </span>
                         </div>
                       )
                     })}
                   </div>
                </motion.div>
              )
            })}
          </div>
         </motion.div>
       )}

       {/* Video Modal */}
       {selectedTutorial && (
         <VideoModal
           tutorial={selectedTutorial}
           onClose={() => setSelectedTutorial(null)}
         />
       )}
     </div>
   )
}

