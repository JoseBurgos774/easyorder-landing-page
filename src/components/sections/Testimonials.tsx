'use client'

import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star, TrendingUp } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Carlos Rodríguez',
    role: 'Propietario',
    business: 'Taquería Los Compadres',
    location: 'CDMX',
    image: '/testimonials/carlos.jpg',
    rating: 5,
    quote: 'EasyOrder transformó completamente mi negocio. Pasamos de manejar pedidos en libretas a tener todo digitalizado. Las ventas aumentaron 40% en 3 meses.',
    metrics: {
      salesIncrease: '+40%',
      timeReduction: '-70%',
      customerSatisfaction: '4.9/5'
    },
    highlighted: true,
  },
  {
    id: 2,
    name: 'María González',
    role: 'Gerente General',
    business: 'Café Luna',
    location: 'Guadalajara',
    image: '/testimonials/maria.jpg',
    rating: 5,
    quote: 'Lo que más me gusta es la facilidad de uso. Mi equipo aprendió a usar el sistema en menos de una hora. El soporte es excepcional.',
    metrics: {
      salesIncrease: '+35%',
      timeReduction: '-60%',
      customerSatisfaction: '4.8/5'
    },
  },
  {
    id: 3,
    name: 'Roberto Martínez',
    role: 'Chef Ejecutivo',
    business: 'Bistro 88',
    location: 'Monterrey',
    image: '/testimonials/roberto.jpg',
    rating: 5,
    quote: 'El sistema de KDS cambió todo en nuestra cocina. Los tiempos de preparación se redujeron drásticamente y los errores prácticamente desaparecieron.',
    metrics: {
      salesIncrease: '+55%',
      timeReduction: '-80%',
      customerSatisfaction: '5.0/5'
    },
  },
  {
    id: 4,
    name: 'Ana Sofía López',
    role: 'Propietaria',
    business: 'Pizza Express',
    location: 'Puebla',
    image: '/testimonials/ana.jpg',
    rating: 5,
    quote: 'Dejamos de pagar comisiones excesivas a las apps de delivery. Ahora tenemos nuestro propio canal de ventas y los clientes lo aman.',
    metrics: {
      salesIncrease: '+50%',
      timeReduction: '-65%',
      customerSatisfaction: '4.7/5'
    },
  },
  {
    id: 5,
    name: 'Diego Fernández',
    role: 'Director de Operaciones',
    business: 'Grupo Gastronómico DF',
    location: 'Querétaro',
    image: '/testimonials/diego.jpg',
    rating: 5,
    quote: 'Manejamos 5 sucursales desde un solo dashboard. La visibilidad que tenemos ahora sobre el negocio es incomparable.',
    metrics: {
      salesIncrease: '+60%',
      timeReduction: '-75%',
      customerSatisfaction: '4.9/5'
    },
    highlighted: true,
  },
]

const stats = [
  { label: 'Restaurantes activos', value: '500+' },
  { label: 'Órdenes procesadas', value: '2M+' },
  { label: 'Calificación promedio', value: '4.9/5' },
  { label: 'Aumento promedio ventas', value: '+45%' },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonios" className="section-padding bg-gradient-soft">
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
            TESTIMONIOS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Historias de éxito de
            <br />
            <span className="gradient-text">nuestros clientes</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Más de 500 restaurantes ya transformaron su negocio con EasyOrder.
            Conoce sus historias y resultados.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-soft"
            >
              <p className="text-3xl font-bold gradient-text mb-2">{stat.value}</p>
              <p className="text-sm text-neutral-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Featured Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative mb-16"
        >
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content */}
                  <div>
                    <Quote className="w-12 h-12 text-primary-yellow/30 mb-4" />
                    <p className="text-xl md:text-2xl font-medium mb-6 leading-relaxed">
                      {testimonials[currentIndex].quote}
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {testimonials[currentIndex].name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-lg">{testimonials[currentIndex].name}</p>
                        <p className="text-neutral-600">
                          {testimonials[currentIndex].role} • {testimonials[currentIndex].business}
                        </p>
                        <p className="text-sm text-neutral-500">{testimonials[currentIndex].location}</p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary-yellow text-primary-yellow" />
                      ))}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="bg-gradient-soft rounded-2xl p-8">
                    <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary-orange" />
                      Resultados obtenidos
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-neutral-600 mb-1">Aumento en ventas</p>
                        <p className="text-3xl font-bold gradient-text">
                          {testimonials[currentIndex].metrics.salesIncrease}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600 mb-1">Reducción tiempo gestión</p>
                        <p className="text-3xl font-bold gradient-text">
                          {testimonials[currentIndex].metrics.timeReduction}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-600 mb-1">Satisfacción clientes</p>
                        <p className="text-3xl font-bold gradient-text">
                          {testimonials[currentIndex].metrics.customerSatisfaction}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      index === currentIndex
                        ? "w-8 bg-gradient-primary"
                        : "bg-neutral-300 hover:bg-neutral-400"
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary-yellow text-primary-yellow" />
                ))}
              </div>
              <p className="text-neutral-700 mb-4 line-clamp-3">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-neutral-600">{testimonial.business}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-neutral-600 mb-6">
            ¿Listo para escribir tu propia historia de éxito?
          </p>
          <a
            href="#demo"
            className="inline-flex items-center gap-2 bg-gradient-primary text-white font-semibold px-8 py-4 rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Únete a +500 restaurantes exitosos
            <ChevronRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
