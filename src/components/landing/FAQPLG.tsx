'use client'

import { Button } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { useTranslations } from 'next-intl'

const faqKeys = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9'] as const

export default function FAQPLG() {
  const t = useTranslations('home.faq')
  const { openModal } = useAuthModal()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section-padding bg-gradient-soft">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
            {t('badge')}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            {t('title')} <span className="gradient-text">{t('titleHighlight')}</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto">
          {faqKeys.map((faqKey, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="mb-3"
            >
              <button
                onClick={() => toggleQuestion(index)}
                style={{ touchAction: 'manipulation' }}
                className={cn(
                  'w-full text-left bg-white rounded-xl shadow-soft hover:shadow-md transition-all duration-200 p-5 min-h-[56px]',
                  openIndex === index && 'ring-2 ring-primary-orange/20'
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <HelpCircle
                      className={cn(
                        'w-5 h-5 mt-0.5 flex-shrink-0 transition-colors',
                        openIndex === index ? 'text-primary-orange' : 'text-neutral-400'
                      )}
                    />
                    <h3
                      className={cn(
                        'font-semibold transition-colors',
                        openIndex === index ? 'text-primary-orange' : 'text-neutral-900'
                      )}
                    >
                      {t(`${faqKey}.q`)}
                    </h3>
                  </div>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-neutral-400 flex-shrink-0 transition-transform duration-200',
                      openIndex === index && 'rotate-180 text-primary-orange'
                    )}
                  />
                </div>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-neutral-600 leading-relaxed pl-8">
                        {t(`${faqKey}.a`)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="bg-white rounded-2xl shadow-soft p-8 max-w-2xl mx-auto">
            <MessageCircle className="w-12 h-12 text-primary-orange mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-3">{t('ctaTitle')}</h3>
            <p className="text-neutral-600 mb-6">
              {t('ctaSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg">
                <a href="/auth" onClick={(e) => { e.preventDefault(); openModal(); }}>
                  {t('ctaButton')}
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

