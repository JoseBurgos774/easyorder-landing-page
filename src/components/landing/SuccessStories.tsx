'use client'

import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, CheckCircle, Clock, Quote, Star, TrendingUp } from 'lucide-react'
import Image from 'next/image'

const successStories = [
  {
    id: 1,
    restaurantName: 'Taquería El Patrón',
    type: 'Taquería',
    location: 'CDMX',
    ownerName: 'Carlos Mendoza',
    ownerRole: 'Dueño',
    image: '/restaurantes/Lilou.png',
    quote:
      'Antes cerraba a las 2am contando todo. Ahora en 10 minutos tengo el reporte en mi WhatsApp y me voy tranquilo.',
    metrics: [
      { label: 'Tiempo de cierre', before: '2+ horas', after: '10 min', improvement: '-92%' },
      { label: 'Errores en pedidos', before: '15/día', after: '1/día', improvement: '-93%' },
      { label: 'Ventas recuperadas', before: '-', after: '+$8,000/mes', improvement: '+15%' },
    ],
    rating: 5,
    featured: true,
  },
  {
    id: 2,
    restaurantName: 'Fonda Doña Mary',
    type: 'Fonda',
    location: 'Guadalajara',
    ownerName: 'María García',
    ownerRole: 'Propietaria',
    image: '/restaurantes/San Lucero.jpg',
    quote:
      'El control de costos por platillo me abrió los ojos. Ahora sé exactamente cuánto gano con cada guisado.',
    metrics: [
      { label: 'Margen por platillo', before: 'Desconocido', after: '35% promedio', improvement: '+35%' },
      { label: 'Desperdicio', before: '20%', after: '5%', improvement: '-75%' },
      { label: 'Tiempo de gestión', before: '4 hrs/día', after: '1 hr/día', improvement: '-75%' },
    ],
    rating: 5,
    featured: false,
  },
  {
    id: 3,
    restaurantName: 'Mariscos El Puerto',
    type: 'Marisquería',
    location: 'Mazatlán',
    ownerName: 'Roberto Sánchez',
    ownerRole: 'Gerente General',
    image: '/restaurantes/Taberna del Leon.png',
    quote:
      'Las alertas de inventario me salvaron. Antes tiraba mercancía porque no sabía qué tenía.',
    metrics: [
      { label: 'Merma de mariscos', before: '25%', after: '8%', improvement: '-68%' },
      { label: 'Rotación de mesas', before: '2x', after: '3x', improvement: '+50%' },
      { label: 'Satisfacción cliente', before: '78%', after: '96%', improvement: '+23%' },
    ],
    rating: 5,
    featured: false,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

export default function SuccessStories() {
  const { openModal } = useAuthModal()
  const featuredStory = successStories.find((s) => s.featured)!
  const otherStories = successStories.filter((s) => !s.featured)

  return (
    <section className="section-padding bg-gradient-soft">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
            CASOS DE ÉXITO
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Restaurantes que ya{' '}
            <span className="gradient-text">cierran tranquilos</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Resultados reales de dueños como tú que transformaron su operación diaria.
          </p>
        </motion.div>

        {/* Featured Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Left: Content */}
              <div className="p-8 lg:p-12">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-neutral-100">
                    <Image
                      src={featuredStory.image}
                      alt={featuredStory.restaurantName}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">
                      {featuredStory.restaurantName}
                    </h3>
                    <p className="text-sm text-neutral-500">
                      {featuredStory.type} • {featuredStory.location}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(featuredStory.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-primary-yellow text-primary-yellow"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="relative mb-8">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary-yellow/30" />
                  <blockquote className="text-xl text-neutral-700 italic pl-6">
                    "{featuredStory.quote}"
                  </blockquote>
                  <div className="mt-4 pl-6">
                    <p className="font-semibold text-neutral-900">{featuredStory.ownerName}</p>
                    <p className="text-sm text-neutral-500">{featuredStory.ownerRole}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="space-y-4">
                  {featuredStory.metrics.map((metric, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl"
                    >
                      <div>
                        <p className="text-sm text-neutral-500">{metric.label}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-neutral-400 line-through text-sm">
                            {metric.before}
                          </span>
                          <ArrowDown className="w-4 h-4 text-[#4d9863] rotate-[-90deg]" />
                          <span className="font-bold text-neutral-900">{metric.after}</span>
                        </div>
                      </div>
                      <div className="bg-[#eaf6ee] text-[#4d9863] font-bold px-3 py-1 rounded-full text-sm">
                        {metric.improvement}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Visual highlight */}
              <div className="bg-gradient-primary p-8 lg:p-12 flex flex-col justify-center items-center text-white">
                <div className="text-center">
                  <Clock className="w-16 h-16 mx-auto mb-4 opacity-90" />
                  <p className="text-6xl font-bold mb-2">10 min</p>
                  <p className="text-xl opacity-90 mb-2">Cierre del día</p>
                  <p className="mb-2 text-lg opacity-80">vs</p>
                  <p className="text-lg opacity-80">
                    Antes: 2+ horas
                  </p>
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    <span className="font-semibold">Hasta 92% más rápido</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Stories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {otherStories.map((story) => (
            <motion.div
              key={story.id}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-xl transition-shadow"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-neutral-100">
                  <Image
                    src={story.image}
                    alt={story.restaurantName}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-neutral-900">{story.restaurantName}</h4>
                  <p className="text-sm text-neutral-500">
                    {story.type} • {story.location}
                  </p>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-primary-yellow text-primary-yellow" />
                  ))}
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-neutral-600 italic mb-4">"{story.quote}"</blockquote>

              {/* Key metric */}
              <div className="flex items-center justify-between p-3 bg-[#eaf6ee] rounded-lg border border-[#4d9863]/20">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#4d9863]" />
                  <span className="text-sm text-neutral-600">{story.metrics[0].label}</span>
                </div>
                <span className="font-bold text-[#4d9863]">{story.metrics[0].improvement}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex justify-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 bg-white rounded-2xl md:rounded-full px-4 md:px-8 py-4 shadow-soft max-w-full">
            <div className="flex items-center gap-2">
              <span className="text-xl md:text-2xl font-bold gradient-text">500+</span>
              <span className="text-xs md:text-sm text-neutral-600">restaurantes</span>
            </div>
            <div className="hidden md:block w-px h-8 bg-neutral-200" />
            <div className="flex items-center gap-2">
              <span className="text-xl md:text-2xl font-bold gradient-text">4.9/5</span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3 md:w-4 h-3 md:h-4 fill-primary-yellow text-primary-yellow" />
                ))}
              </div>
            </div>
            <div className="hidden md:block w-px h-8 bg-neutral-200" />
            <div className="flex items-center gap-2">
              <span className="text-xl md:text-2xl font-bold gradient-text">97%</span>
              <span className="text-xs md:text-sm text-neutral-600">renovación</span>
            </div>
          </div>
        </motion.div>

        {/* CTA Contextual - PLG */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <Button
            asChild
            size="lg"
            className="group"
          >
            <a href="/auth" onClick={(e) => { e.preventDefault(); openModal(); }}>
              Únete a los 500+ restaurantes
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
