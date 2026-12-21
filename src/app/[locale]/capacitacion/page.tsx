'use client'

import RecursosAdicionales from '@/components/capacitacion/RecursosAdicionales'
import VistaHerramientas from '@/components/capacitacion/VistaHerramientas'
import VistaRoles from '@/components/capacitacion/VistaRoles'
import WhatsAppLink from '@/components/shared/WhatsAppLink'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { ProgressProvider } from '@/contexts/ProgressContext'
import { tutoriales } from '@/data/tutoriales'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
    BookOpen,
    Clock,
    GraduationCap,
    PlayCircle,
    Users
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

type VistaMode = 'roles' | 'herramientas'

const totalMinutos = tutoriales.reduce((total, tutorial) => total + tutorial.duracion, 0)

const stats = [
  { icon: PlayCircle, value: `${tutoriales.length}`, label: 'Tutoriales disponibles' },
  { icon: Clock, value: `${Math.round(totalMinutos / 60)} horas`, label: 'De contenido' },
  { icon: Users, value: `${new Set(tutoriales.flatMap((tutorial) => tutorial.roles)).size}`, label: 'Roles cubiertos' },
]

const beneficios = [
  {
    icon: GraduationCap,
    titulo: 'Aprende a tu ritmo',
    descripcion: 'Accede a los tutoriales cuando quieras, desde cualquier dispositivo',
  },
  {
    icon: BookOpen,
    titulo: 'Contenido estructurado',
    descripcion: 'Roadmaps organizados por rol para un aprendizaje progresivo',
  },
  {
    icon: PlayCircle,
    titulo: 'Videos paso a paso',
    descripcion: 'Tutoriales en video con ejemplos prácticos y casos reales',
  },
  {
    icon: Users,
    titulo: 'Para todo el equipo',
    descripcion: 'Capacitación específica para cada rol en tu restaurante',
  },
]

export default function CapacitacionPage() {
  const { openModal } = useAuthModal()
  const [vistaMode, setVistaMode] = useState<VistaMode>('roles')

  return (
    <ProgressProvider>
      <Navbar />
      <main className="bg-white">
        {/* Hero Section */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto mb-12"
            >
              <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
                CENTRO DE CAPACITACIÓN
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Domina easy order con
                <br />
                <span className="gradient-text">tutoriales profesionales</span>
              </h1>
              <p className="text-xl text-neutral-700 mb-8">
                Aprende a utilizar cada herramienta del sistema con roadmaps
                personalizados por rol y videos paso a paso
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button size="xl" className="group">
                  Comenzar Capacitación
                  <PlayCircle className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                </Button>
                <Button variant="secondary" size="xl">
                  Ver Recursos
                </Button>
              </div>

              {/* Beneficios */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {beneficios.map((beneficio, index) => {
                  const Icon = beneficio.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      className="bg-white rounded-xl p-6 shadow-soft"
                    >
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 mx-auto">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold mb-2">{beneficio.titulo}</h3>
                      <p className="text-sm text-neutral-600">{beneficio.descripcion}</p>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 text-center shadow-soft"
                  >
                    <Icon className="w-8 h-8 text-primary-orange mx-auto mb-2" />
                    <p className="text-3xl font-bold gradient-text mb-1">{stat.value}</p>
                    <p className="text-sm text-neutral-600">{stat.label}</p>
                  </div>
                )
              })}
            </motion.div>

            {/* Toggle Vista */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex justify-center"
            >
              <div className="inline-flex bg-white rounded-xl p-2 shadow-soft">
                <button
                  onClick={() => setVistaMode('roles')}
                  className={cn(
                    'px-6 py-3 rounded-lg font-semibold transition-all duration-200',
                    vistaMode === 'roles'
                      ? 'bg-gradient-primary text-white shadow-md'
                      : 'text-neutral-600 hover:text-neutral-900'
                  )}
                >
                  Vista por Rol
                </button>
                <button
                  onClick={() => setVistaMode('herramientas')}
                  className={cn(
                    'px-6 py-3 rounded-lg font-semibold transition-all duration-200',
                    vistaMode === 'herramientas'
                      ? 'bg-gradient-primary text-white shadow-md'
                      : 'text-neutral-600 hover:text-neutral-900'
                  )}
                >
                  Vista por Herramienta
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="section-padding">
          <div className="container-custom">
            {vistaMode === 'roles' ? <VistaRoles /> : <VistaHerramientas />}
          </div>
        </section>

        {/* Recursos Adicionales */}
        <RecursosAdicionales />

        {/* CTA Final */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                ¿Listo para capacitar a tu equipo?
              </h2>
              <p className="text-lg text-neutral-700 mb-8">
                Comienza hoy mismo y transforma la forma en que opera tu restaurante
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="xl" onClick={openModal}>
                  Comenzar Gratis
                </Button>
                <WhatsAppLink
                  intent="soporte"
                  text="Hola, necesito ayuda con easy order"
                  source="capacitacion_cta_soporte"
                >
                  <Button variant="outline" size="xl">
                    Hablar con Soporte
                  </Button>
                </WhatsAppLink>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </ProgressProvider>
  )
}

