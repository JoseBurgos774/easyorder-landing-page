'use client'

import WhatsAppLink from '@/components/shared/WhatsAppLink'
import {
  trackCBQContact,
  trackCBQFooterNavigation,
  trackCBQSocialMediaClick
} from '@/lib/signals-gateway'
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const footerSections = {
  producto: {
    title: 'Producto',
    links: [
      { label: 'Características', href: '/#caracteristicas' },
      { label: 'Precios', href: '/precios' },
      { label: 'Funciones', href: '/funciones' },
      { label: 'Próximamente', href: '/proximamente' },
      { label: 'Integraciones', href: '/proximamente' },
      { label: 'API', href: '/proximamente' },
    ],
  },
  empresa: {
    title: 'Empresa',
    links: [
      { label: 'Acerca de', href: '/proximamente' },
      { label: 'Blog', href: '/proximamente' },
      { label: 'Carreras', href: '/proximamente' },
      { label: 'Contacto', href: 'https://wa.me/526672729302' },
      { label: 'Partners', href: '/proximamente' },
    ],
  },
  recursos: {
    title: 'Autoservicio',
    links: [
      { label: 'Centro de Ayuda', href: '/centro-de-ayuda' },
      { label: 'Documentación', href: '/proximamente' },
      // { label: 'Centro de Capacitación', href: '/capacitacion' },
      { label: 'Status', href: '/status' },
      { label: 'Términos y Condiciones', href: '/terminos-condiciones' },
      { label: 'Política de Privacidad', href: '/politica-privacidad' },
    ],
  },
}

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/EasyOrderhub/', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/easyorder_mx/', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/easy-order-mx', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/easy_order_mx', label: 'Twitter' },
]

export default function Footer() {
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
              Digitaliza tu restaurante con el sistema POS más moderno de México.
              Gestión integral con IA, sin comisiones excesivas.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={18} className="text-primary-yellow" />
                <span className="text-neutral-100/80">Culiacán, Sinaloa, México</span>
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
                  text="Hola, me interesa easy order. ¿Me dan más información?"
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
          {Object.values(footerSections).map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('https://wa.me/') ? (
                      // Los links de WhatsApp pasan por WhatsAppLink para no perder
                      // la atribucion de campana (Ref EO + evento Contact).
                      <WhatsAppLink
                        intent="contacto_footer"
                        text="Hola, me interesa easy order. ¿Me dan más información?"
                        source={`footer_${link.label.toLowerCase()}`}
                        onClick={() => handleFooterLinkClick(section.title, link.label, link.href)}
                        className="py-2 -my-2 text-neutral-100/70 hover:text-white transition-colors text-sm inline-block"
                      >
                        {link.label}
                      </WhatsAppLink>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={() => handleFooterLinkClick(section.title, link.label, link.href)}
                        className="py-2 -my-2 text-neutral-100/70 hover:text-white transition-colors text-sm inline-block"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-100/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} easy order. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <Link
                href="/politica-privacidad"
                className="text-neutral-100/60 hover:text-white text-sm transition-colors"
              >
                Privacidad
              </Link>
              <Link
                href="/terminos-condiciones"
                className="text-neutral-100/60 hover:text-white text-sm transition-colors"
              >
                Términos
              </Link>
              <Link
                href="/precios"
                className="text-neutral-100/60 hover:text-white text-sm transition-colors"
              >
                Precios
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
