'use client'

import WhatsAppLink from '@/components/shared/WhatsAppLink'
import {
  trackCBQContact,
  trackCBQFooterNavigation,
  trackCBQSocialMediaClick
} from '@/lib/signals-gateway'
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

/**
 * El href es la ruta interna (sin prefijo de mercado): `Link` de i18n la
 * resuelve al pathname publico del locale activo. Los enlaces externos
 * (WhatsApp) se dejan tal cual y se renderizan con <a>.
 */
const footerSections: Array<{
  key: string
  titleKey: string
  links: Array<{ labelKey: string; href: string }>
}> = [
  {
    key: 'product',
    titleKey: 'sections.product',
    links: [
      { labelKey: 'links.features', href: '/#caracteristicas' },
      { labelKey: 'links.pricing', href: '/precios' },
      { labelKey: 'links.functions', href: '/funciones' },
      { labelKey: 'links.comingSoon', href: '/proximamente' },
      { labelKey: 'links.integrations', href: '/proximamente' },
      { labelKey: 'links.api', href: '/proximamente' },
    ],
  },
  {
    key: 'company',
    titleKey: 'sections.company',
    links: [
      { labelKey: 'links.about', href: '/proximamente' },
      { labelKey: 'links.blog', href: '/proximamente' },
      { labelKey: 'links.careers', href: '/proximamente' },
      { labelKey: 'links.contact', href: 'https://wa.me/526672729302' },
      { labelKey: 'links.partners', href: '/proximamente' },
    ],
  },
  {
    key: 'selfService',
    titleKey: 'sections.selfService',
    links: [
      { labelKey: 'links.helpCenter', href: '/centro-de-ayuda' },
      { labelKey: 'links.documentation', href: '/proximamente' },
      { labelKey: 'links.status', href: '/status' },
      { labelKey: 'links.terms', href: '/terminos-condiciones' },
      { labelKey: 'links.privacy', href: '/politica-privacidad' },
    ],
  },
] as const

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/EasyOrderhub/', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/easyorder_mx/', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/easy-order-mx', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/easy_order_mx', label: 'Twitter' },
]

export default function Footer() {
  const t = useTranslations('footer')
  const handleFooterLinkClick = (section: string, label: string, href: string) => {
    trackCBQFooterNavigation({
      section,
      linkText: label,
      linkDestination: href
    })
  }

  const handleSocialClick = (platform: string) => {
    trackCBQSocialMediaClick({
      platform,
      source: 'footer'
    })
  }

  const handleContactClick = (method: string) => {
    trackCBQContact({
      contentName: `${method} Click Footer`,
      contactMethod: method.toLowerCase(),
      value: 30
    })
  }

  return (
    <footer className="bg-gradient-dark text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12">
                <Image
                  src="/EasyOrder.png"
                  alt="easy order Logo"
                  fill
                  className="object-contain brightness-0 invert"
                  priority
                />
              </div>
              <span className="font-bold text-xl">easy order</span>
            </div>
            <p className="text-neutral-100/80 mb-6 max-w-sm">
              {t('tagline')}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={18} className="text-primary-yellow" />
                <span className="text-neutral-100/80">{t('location')}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone size={18} className="text-primary-yellow" />
                <a
                  href="tel:+526671303311"
                  className="py-2 -my-2 text-neutral-100/80 hover:text-white transition-colors inline-block"
                  onClick={() => handleContactClick('Phone')}
                >
                  +52 667 130 3311
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail size={18} className="text-primary-yellow" />
                <WhatsAppLink
                  intent="contacto_footer"
                  text={t('whatsappMessage')}
                  source="footer_contacto"
                  className="py-2 -my-2 text-neutral-100/80 hover:text-white transition-colors inline-block"
                  onClick={() => handleContactClick('WhatsApp')}
                >
                  admin@easyorder.mx
                </WhatsAppLink>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    onClick={() => handleSocialClick(social.label)}
                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-gradient-primary transition-all duration-200 group"
                  >
                    <Icon size={18} className="group-hover:scale-110 transition-transform" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.key}>
              <h3 className="font-semibold text-lg mb-4">{t(section.titleKey)}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => {
                  const label = t(link.labelKey)
                  return (
                    <li key={link.labelKey}>
                      {link.href.startsWith('https://wa.me/') ? (
                        // Los links de WhatsApp pasan por WhatsAppLink para no perder
                        // la atribucion de campana (Ref EO + evento Contact).
                        <WhatsAppLink
                          intent="contacto_footer"
                          text={t('whatsappMessage')}
                          source={`footer_${link.labelKey}`}
                          onClick={() => handleFooterLinkClick(t(section.titleKey), label, link.href)}
                          className="py-2 -my-2 text-neutral-100/70 hover:text-white transition-colors text-sm inline-block"
                        >
                          {label}
                        </WhatsAppLink>
                      ) : link.href.startsWith('/#') ? (
                        // Anclas a una seccion de la home: no son rutas del
                        // mapa de pathnames, asi que no pasan por el Link tipado.
                        <a
                          href={link.href}
                          onClick={() => handleFooterLinkClick(t(section.titleKey), label, link.href)}
                          className="py-2 -my-2 text-neutral-100/70 hover:text-white transition-colors text-sm inline-block"
                        >
                          {label}
                        </a>
                      ) : (
                        <Link
                          href={link.href as Parameters<typeof Link>[0]['href']}
                          onClick={() => handleFooterLinkClick(t(section.titleKey), label, link.href)}
                          className="py-2 -my-2 text-neutral-100/70 hover:text-white transition-colors text-sm inline-block"
                        >
                          {label}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-100/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} easy order. {t('rights')}
            </p>
            <div className="flex gap-6">
              <Link
                href="/politica-privacidad"
                className="text-neutral-100/60 hover:text-white text-sm transition-colors"
              >
                {t('links.privacy')}
              </Link>
              <Link
                href="/terminos-condiciones"
                className="text-neutral-100/60 hover:text-white text-sm transition-colors"
              >
                {t('links.terms')}
              </Link>
              <Link
                href="/precios"
                className="text-neutral-100/60 hover:text-white text-sm transition-colors"
              >
                {t('links.pricing')}
              </Link>
              <Link
                href="/cookies"
                className="text-neutral-100/60 hover:text-white text-sm transition-colors"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
