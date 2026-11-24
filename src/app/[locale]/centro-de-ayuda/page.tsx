'use client'


import WhatsAppLink from '@/components/shared/WhatsAppLink'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageCircle, Rocket, Wrench, Shield, BarChart3, Bot, Smartphone, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { CustomSelect } from '@/components/ui/CustomSelect'


// El contenido del FAQ vive en messages/*.json bajo `helpCenter.categories`,
// para que el Help Center se sirva en el idioma del mercado.



// Próximas mejoras del proyecto (roadmap breve). El texto vive en
// messages/*.json bajo `helpCenter.roadmap`.
const roadmapDefs = [
  { key: 'r1', icon: Rocket },
  { key: 'r2', icon: BarChart3 },
  { key: 'r3', icon: Shield },
  { key: 'r4', icon: Wrench },
  { key: 'r5', icon: Bot },
  { key: 'r6', icon: Smartphone },
] as const

const statusStyle: Record<string, string> = {
  'En desarrollo': 'bg-primary-orange/10 text-primary-orange',
  'En pruebas': 'bg-neutral-100 text-neutral-700',
  'Planeado': 'bg-neutral-100 text-neutral-700',
  'Exploración': 'bg-neutral-100 text-neutral-700',
}

export default function CentroAyuda() {
  const t = useTranslations('helpCenter')
  const faqs = t.raw('categories') as Array<{ category: string; questions: Array<{ q: string; a: string }> }>;
    const [activeCategory, setActiveCategory] = useState('General')
    const [openQuestions, setOpenQuestions] = useState<string[]>([])
    const [query, setQuery] = useState('')

    const toggleQuestion = (question: string) => {
      setOpenQuestions(prev =>
        prev.includes(question)
          ? prev.filter(q => q !== question)
          : [...prev, question]
      )
    }

    // Normaliza acentos y mayúsculas para una búsqueda más flexible
    const normalize = (s: string) =>
      s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

    const hasQuery = query.trim().length > 0
    const qNorm = normalize(query.trim())

    const searchResults = hasQuery
      ? faqs.flatMap(cat =>
          cat.questions
            .map((item, idx) => ({
              ...item,
              category: cat.category,
              _key: `${cat.category}-${idx}`,
            }))
            .filter(item => normalize(`${item.q} ${item.a}`).includes(qNorm))
        )
      : []
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <div className="container-custom py-24">
          <div className="max-w-4xl mx-auto">

            {/* Content */}
            <div className="prose prose-lg max-w-none">

              <section id="faq" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('heroTitleLead')}
            <br />
            <span className="gradient-text">{t('heroTitleHighlight')}</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            {t('heroSubtitle')}
          </p>
        </motion.div>

                        {/* Buscador estilo píldora con bloque naranja derecho */}
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="flex items-center h-12 bg-neutral-50 rounded-lg shadow-sm overflow-hidden border border-neutral-200 mb-6 md:mb-8"
                >
                  <input
                    type="text"
                    placeholder={t('searchPlaceholder')}
                    aria-label={t('searchPlaceholder')}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-1 h-12 px-6 text-neutral-700 placeholder-neutral-400 bg-transparent focus:outline-none rounded-none"
                  />

                  <button
                    type="button"
                    aria-label="Buscar"
                    onClick={() => {
                      // opcional: hacer focus-out o mantener UX sin cambios
                      // la búsqueda es en tiempo real via onChange
                    }}
                    className="shrink-0 h-12 w-12 sm:w-14 flex items-center justify-center bg-primary-orange text-white hover:bg-primary-orange/90 transition-colors rounded-r-lg"
                  >
                    {/* icono de búsqueda */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                        </svg>
                  </button>
                </form>

        {/* Category Tabs (ocultos cuando hay búsqueda) */}
        {!hasQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-10 md:mb-12"
          >
            <div className="mx-auto max-w-xl w-full">
              <label className="sr-only" htmlFor="ayuda-category">{t('selectCategory')}</label>
              <div className="relative">
                <CustomSelect
                  options={faqs.map((category) => ({
                    label: category.category,
                    value: category.category,
                  }))}
                  value={activeCategory}
                  onChange={setActiveCategory}
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Questions / Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {hasQuery
              ? (
                <>
                  {searchResults.length === 0 && (
                    <p className="text-center text-neutral-500">No se encontraron resultados para “{query}”.</p>
                  )}
                  {searchResults.map((item, index) => {
                    const id = `search-${item._key}`
                    return (
                      <motion.div
                        key={id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ delay: index * 0.03 }}
                        className="mb-3 md:mb-4"
                      >
                        <button
                          onClick={() => toggleQuestion(id)}
                          className="w-full text-left bg-white rounded-2xl shadow-soft hover:shadow-md transition-all duration-200 p-6"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              <HelpCircle className="w-5 h-5 text-primary-orange mt-0.5 shrink-0" />
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg text-neutral-900">
                                  {item.q}
                                </h3>
                                <p className="text-xs text-neutral-500 mt-1">Categoría: {item.category}</p>
                              </div>
                            </div>
                            <ChevronDown
                              className={cn(
                                "w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-200",
                                openQuestions.includes(id) && "rotate-180"
                              )}
                            />
                          </div>
                          <AnimatePresence>
                            {openQuestions.includes(id) && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <p className="mt-4 text-neutral-600 leading-relaxed pl-8">
                                  {item.a}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </button>
                      </motion.div>
                    )
                  })}
                </>
              )
              : (
                faqs
                  .find(cat => cat.category === activeCategory)
                  ?.questions.map((item, index) => (
                    <motion.div
                      key={`${activeCategory}-${index}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: index * 0.05 }}
                      className="mb-3 md:mb-4"
                    >
                      <button
                        onClick={() => toggleQuestion(`${activeCategory}-${index}`)}
                        className="w-full text-left bg-white rounded-2xl shadow-soft hover:shadow-md transition-all duration-200 p-6"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <HelpCircle className="w-5 h-5 text-primary-orange mt-0.5 shrink-0" />
                            <h3 className="font-semibold text-lg text-neutral-900">
                              {item.q}
                            </h3>
                          </div>
                          <ChevronDown
                            className={cn(
                              "w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-200",
                              openQuestions.includes(`${activeCategory}-${index}`) && "rotate-180"
                            )}
                          />
                        </div>

                        <AnimatePresence>
                          {openQuestions.includes(`${activeCategory}-${index}`) && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <p className="mt-4 text-neutral-600 leading-relaxed pl-8">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </motion.div>
                  ))
              )}
          </AnimatePresence>
        </motion.div>

        {/* Próximas mejoras (Roadmap) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <div className="text-center mb-8 md:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-sm mb-3">
              <Sparkles className="w-4 h-4 text-primary-orange" />
              Roadmap
            </div>
            <h3 className="text-3xl md:text-4xl font-bold">
              {t('upcomingLead')} <span className="gradient-text">{t('upcomingHighlight')}</span>
            </h3>
            <p className="text-neutral-600 max-w-2xl mx-auto mt-3">
              Un vistazo a lo que estamos construyendo para potenciar tu restaurante.
            </p>
          </div>

          <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {roadmapDefs.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="bg-white rounded-2xl shadow-soft hover:shadow-md transition-all p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 rounded-xl bg-gradient-soft p-2">
                      <Icon className="w-5 h-5 text-primary-orange" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-semibold text-neutral-900">{t(`roadmap.${item.key}.title`)}</h4>
                        <span className={cn('text-xs px-2.5 py-1 rounded-full whitespace-nowrap', statusStyle[t(`roadmap.${item.key}.status`)] || 'bg-neutral-100 text-neutral-700')}>
                          {t(`roadmap.${item.key}.status`)}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-600 mt-1.5 leading-relaxed">
                        {t(`roadmap.${item.key}.desc`)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-soft rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
            <MessageCircle className="w-12 h-12 text-primary-orange mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">
              {t('contactTitle')}
            </h3>
            <p className="text-neutral-600 mb-6">
              {t('contactText')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WhatsAppLink
                intent="pregunta_ayuda"
                text={t('whatsappMessage')}
                source="centro_ayuda_asesor"
              >
                <Button size="lg">
                  {t('contactCta')}
                </Button>
              </WhatsAppLink>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

