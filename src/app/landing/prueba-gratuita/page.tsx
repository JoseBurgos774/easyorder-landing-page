'use client'

import IntentLanding from '@/components/landing/IntentLanding'
import {
  CreditCard,
  LayoutGrid,
  LifeBuoy,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'

/**
 * Landing de trafico pagado para la intencion prueba_gratuita.
 * URL de anuncio esperada:
 *   /landing/prueba-gratuita?utm_source=tiktok&utm_medium=paid
 *     &utm_content=prueba_gratuita&utm_campaign=<campana>
 */
export default function PruebaGratuitaPage() {
  return (
    <IntentLanding
      badge="PRUEBA GRATUITA"
      badgeIcon={Sparkles}
      title={
        <>
          Prueba easy order{' '}
          <span className="gradient-text">14 dias gratis.</span>
        </>
      }
      subtitle="Activa la prueba completa del plan Plus. Sin tarjeta y sin compromiso. Te ayudamos a dejar tu menu y tus mesas listas el mismo dia."
      intent="prueba_gratuita"
      waText="Hola, vi easy order y quiero empezar mi prueba gratuita. ¿Me ayudan a activarla?"
      ctaLabel="Activar mi prueba por WhatsApp"
      source="landing_prueba_gratuita"
      garantias={['Sin tarjeta', 'Cancela cuando quieras', '14 dias completos']}
      pasosTitle="Como activas tu prueba"
      pasos={[
        {
          title: 'Nos escribes',
          desc: 'Un mensaje de WhatsApp. Te pedimos solo el nombre de tu restaurante para abrirte la cuenta.',
        },
        {
          title: 'La dejamos lista',
          desc: 'Te acompañamos a cargar tu menu y a configurar tus mesas. No te dejamos con un sistema vacio.',
        },
        {
          title: 'Cobras el mismo dia',
          desc: 'Al terminar ya puedes tomar pedidos y hacer tu corte de caja. Sin esperar nada.',
        },
      ]}
      incluyeTitle="Que traen los 14 dias"
      incluye={[
        {
          icon: LayoutGrid,
          title: 'El plan Plus completo',
          desc: 'POS completo, ordenes ilimitadas, reportes diarios y WhatsApp Bot incluido. Nada bloqueado.',
        },
        {
          icon: UtensilsCrossed,
          title: 'Tu menu cargado',
          desc: 'Te ayudamos a dar de alta platillos, categorias y precios para que arranques con tu carta real.',
        },
        {
          icon: LifeBuoy,
          title: 'Soporte por WhatsApp',
          desc: 'Durante toda la prueba te contesta una persona en el mismo chat donde empezaste.',
        },
        {
          icon: CreditCard,
          title: 'Sin cargo automatico',
          desc: 'No pedimos tarjeta para activarla. Si no sigues, la cuenta simplemente se queda en plan Free.',
        },
      ]}
      cierreTitle="¿La activamos?"
      cierreText="Mandanos un mensaje y te abrimos la cuenta en el mismo chat. Normalmente contestamos el mismo dia."
    />
  )
}
