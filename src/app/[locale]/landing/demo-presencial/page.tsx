'use client'

import IntentLanding from '@/components/landing/IntentLanding'
import {
  CalendarCheck,
  Handshake,
  MapPin,
  Settings2,
  Users,
} from 'lucide-react'

/**
 * Landing de trafico pagado para la intencion demo_presencial.
 * URL de anuncio esperada:
 *   /landing/demo-presencial?utm_source=meta&utm_medium=paid
 *     &utm_content=demo_presencial&utm_campaign=<campana>
 */
export default function DemoPresencialPage() {
  return (
    <IntentLanding
      badge="DEMO PRESENCIAL"
      badgeIcon={CalendarCheck}
      title={
        <>
          Te mostramos easy order{' '}
          <span className="gradient-text">en tu restaurante.</span>
        </>
      }
      subtitle="Agenda una demo sin costo. Vamos contigo, revisamos como trabajas hoy y te enseñamos exactamente como quedaria tu punto de venta."
      intent="demo_presencial"
      waText="Hola, quiero agendar una demo presencial de easy order."
      ctaLabel="Agendar mi demo por WhatsApp"
      source="landing_demo_presencial"
      garantias={['Sin costo', 'Sin compromiso', 'Dura 45 minutos']}
      pasosTitle="Como es el proceso"
      pasos={[
        {
          title: 'Nos escribes',
          desc: 'Un mensaje de WhatsApp con el nombre de tu restaurante. Te contesta una persona, no un bot.',
        },
        {
          title: 'Agendamos',
          desc: 'Elegimos dia y hora que no te choque con tu servicio. Nos acomodamos a tu operacion.',
        },
        {
          title: 'Vamos contigo',
          desc: 'Llegamos a tu restaurante, vemos tu flujo real y te mostramos el sistema con tu propio menu.',
        },
      ]}
      incluyeTitle="Que pasa en la demo"
      incluye={[
        {
          icon: MapPin,
          title: 'En tu piso, no en una sala',
          desc: 'Revisamos tus mesas, tu barra y tu cocina para ver donde se te va el tiempo hoy.',
        },
        {
          icon: Settings2,
          title: 'Con tu menu cargado',
          desc: 'Damos de alta algunos de tus platillos en vivo para que veas como se ve con tus precios.',
        },
        {
          icon: Users,
          title: 'Con tu equipo',
          desc: 'Si tus meseros pueden estar, mejor: prueban la toma de pedido ahi mismo.',
        },
        {
          icon: Handshake,
          title: 'Sin presion de venta',
          desc: 'Si al final no te conviene, te lo decimos. No hay contrato que firmar ese dia.',
        },
      ]}
      cierreTitle="¿Agendamos?"
      cierreText="Mandanos un mensaje y en el mismo chat cerramos dia y hora. Normalmente contestamos el mismo dia."
    />
  )
}
