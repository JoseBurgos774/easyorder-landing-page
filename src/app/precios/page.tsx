'use client'

import { openWhatsApp } from '@/lib/whatsapp'
import WhatsAppLink from '@/components/shared/WhatsAppLink'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { Button, buttonVariants } from '@/components/ui/button'
import { useAuthModal } from '@/contexts/AuthModalContext'
import * as gtag from '@/lib/gtag'
import {
    type BillingCycle,
    type CatalogoPlan,
    type PlanId,
    consultarEstadoPago,
    fetchCatalogoPlanes,
    formatearPrecio,
    guardarCorreoCheckout,
    iniciarCheckout,
    leerCorreoCheckout,
    leerCorreoVerificado,
    leerDiasPrueba,
} from '@/lib/stripe'
import {
    decidirPostPago,
    leerIntencionCompra,
    rutaVerificacionCompra,
} from '@/lib/postPago'
import { registerOwnerEmail } from '@/lib/api/auth'
import CheckoutEmailModal from '@/components/landing/CheckoutEmailModal'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import {
    BarChart3,
    Building2,
    Check,
    ChefHat,
    ChevronDown,
    ChevronRight,
    Clock,
    Crown,
    HelpCircle,
    Package,
    Rocket,
    Server,
    Shield,
    Smartphone,
    Sparkles,
    TrendingUp,
    Users,
    Utensils,
    X,
    Zap,
    Plus
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

// Los MONTOS ya no viven aquí (decisión C3, 2026-10-26): salen del catálogo de
// easyorder-core vía /api/planes. Lo que queda es la presentación de cada tarjeta
// (nombre, funciones, badges). Antes había aquí una tercera lista de precios que ya
// no coincidía con la tabla de planes ni con lo que cobraba Stripe.
const plans = [
  {
    id: 'free',
    name: 'Free',
    description: 'Perfecto para empezar',
    icon: Sparkles,
    color: 'from-green-500 to-emerald-500',
    popular: false,
    badge: null,
    cta: 'Comenzar Gratis',
    ctaTooltip: 'Sin tarjeta de crédito requerida',
    features: {
      sucursales: '1',
      empleados: '3',
      pos: 'Básico',
      ordenes: '1,000/mes',
      inventario: 'Básico',
      reportes: 'Básicos',
      api: false,
      soporte: 'Email',
      sla: false,
      empleadoex: 'No',
      sucursalex: 'No',
    },
  },
  {
    id: 'plus',
    name: 'Plus',
    description: 'El favorito de los restaurantes',
    icon: TrendingUp,
    color: 'from-primary-yellow to-primary-orange',
    popular: true,
    badge: 'MÁS POPULAR',
    cta: 'Empezar Prueba de 14 días',
    ctaTooltip: 'Cancela cuando quieras, sin compromisos',
    features: {
      sucursales: '2',
      empleados: '10',
      pos: 'Completo',
      ordenes: 'Ilimitadas',
      inventario: 'Avanzado',
      reportes: 'Diarios',
      api: false,
      soporte: 'Prioritario',
      sla: false,
      empleadoex: '3 x Compra',
      sucursalex: '1 x Compra',
    },
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para negocios en crecimiento',
    icon: Rocket,
    color: 'from-purple-500 to-pink-500',
    popular: false,
    badge: 'RECOMENDADO',
    cta: 'Empezar Prueba de 14 días',
    ctaTooltip: 'Todas las funciones Pro sin límites',
    features: {
      sucursales: '3',
      empleados: '30',
      pos: 'POS + KDS',
      ordenes: 'Ilimitadas',
      inventario: 'Predicción',
      reportes: 'Analytics avanzado',
      api: 'Incluida',
      soporte: 'Prioritario',
      sla: false,
      empleadoex: '3 x Compra',
      sucursalex: '1 x Compra',
    },
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    // Precio a medida: no se compra en línea, se cotiza con ventas.
    cotizacion: true,
    description: 'Soluciones a medida',
    icon: Crown,
    color: 'from-neutral-700 to-neutral-900',
    popular: false,
    badge: null,
    cta: 'Contactar Ventas',
    ctaTooltip: 'Cotización personalizada para tu empresa',
    features: {
      sucursales: 'Ilimitadas',
      empleados: 'Ilimitados',
      pos: 'Todas las funciones',
      ordenes: 'Ilimitadas',
      inventario: 'Predicción + Custom',
      reportes: 'Analytics + BI',
      api: 'Prioritaria',
      soporte: 'Dedicado 24/7',
      sla: '99.9% garantizado',
      empleadoex: 'Ilimitados',
      sucursalex: 'Ilimitados',
    },
  },
]

const comparisonFeatures = [
  {
    category: 'General',
    icon: Building2,
    features: [
      { name: 'Sucursales', key: 'sucursales', tooltip: 'Número de ubicaciones que puedes gestionar' },
      { name: 'Empleados', key: 'empleados', tooltip: 'Usuarios del equipo que pueden usar el sistema' },
      { name: 'POS', key: 'pos', tooltip: 'Sistema punto de venta para procesar pedidos' },
      { name: 'Órdenes/día', key: 'ordenes', tooltip: 'Límite de pedidos que puedes procesar diariamente' },
    ],
  },
  {
    category: 'Gestión',
    icon: Package,
    features: [
      { name: 'Inventario', key: 'inventario', tooltip: 'Control de stock y productos' },
      { name: 'Reportes', key: 'reportes', tooltip: 'Análisis y métricas de tu negocio' },
    ],
  },
  {
    category: 'Automatización',
    icon: Zap,
    features: [
      { name: 'API externa', key: 'api', tooltip: 'Acceso programático a la plataforma' },
    ],
  },
  {
    category: 'Soporte',
    icon: Shield,
    features: [
      { name: 'Soporte', key: 'soporte', tooltip: 'Tipo de atención al cliente incluida' },
      { name: 'SLA', key: 'sla', tooltip: 'Garantía de tiempo de actividad del servicio' },
    ],
  },
  {
    category:'Extra',
    icon: Plus,
    features: [
      { name: 'Empleado Extra', key: 'empleadoex', tooltip: 'Empleado adicional para tu equipo' },
      { name: 'Sucursal Extra', key: 'sucursalex', tooltip: 'Sucursal adicional para tu negocio' },
    
    ],
  }
]

const modules = [
  {
    title: 'Módulo Comensal',
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
    features: [
      'Escaneo de QR para acceder al menú',
      'Sesión individual por comensal',
      'Menú digital en tiempo real',
      'Pedidos desde el móvil con instrucciones por producto',
      'Solicitud de asistencia al mesero',
      'Llamado para pago desde el dispositivo',
    ],
  },
  {
    title: 'Módulo Mesero',
    icon: Utensils,
    color: 'from-orange-500 to-red-500',
    features: [
      'Vista de mesas disponibles/ocupadas',
      'Asignación (ocupar/liberar)',
      'Creación y gestión de pedidos por mesa',
      'Notas y comentarios en los pedidos',
      'Actualización (modificar, cancelar, confirmar)',
      'Ventas de mostrador (sin mesa)',
      'Cierre individual o grupal',
      'Liberación automática de mesa al pagar',
      'Corte de caja (resumen diario)',
      'Roles de cajero/mesero con permisos',
      'Notificaciones en tiempo real',
    ],
  },
  {
    title: 'Módulo Cocina (KDS en Pro+)',
    icon: ChefHat,
    color: 'from-purple-500 to-pink-500',
    features: [
      'Vista de pedidos activos (meseros/comensales)',
      'Estados: pendiente / en preparación / listo',
      'Impresión automática de comandas por pedido o producto',
    ],
  },
  {
    title: 'Módulo de Gestión Administrativa',
    icon: BarChart3,
    color: 'from-green-500 to-emerald-500',
    features: [
      'Métricas por sucursal: ingresos, pedidos por periodo, ticket promedio',
      'Tabla de ingresos, clientes, ticket promedio por hora',
      'Ingresos por categoría, métodos de pago',
      'Productos más vendidos',
      'Pedidos en tiempo real para monitoreo',
      'Gestión de salas y mesas con mapa visual',
      'Estadísticas de uso de mesas',
      'Descarga de QR por mesa o sucursal',
      'Cajas y cortes de caja con reportes',
      'Asignación de cajas a cajeros',
      'Empleados y roles (altas, bajas, permisos)',
      'Menús: creación/edición completa',
      'Estadísticas avanzadas de productos por fecha',
    ],
  },
]

const faqs = [
  {
    question: '¿Puedo cambiar de plan en cualquier momento?',
    answer:
      'Sí. Los upgrades aplican de inmediato (prorrateo cuando corresponda). Los downgrades aplican al siguiente ciclo.',
  },
  {
    question: '¿Cómo funciona la prueba de 14 días?',
    answer:
      'Acceso completo al plan seleccionado con límites razonables de uso. Puede requerir método de pago. Si no continúas, cancela antes del final de la prueba para evitar cargos.',
  },
  {
    question: '¿Ofrecen reembolsos?',
    answer:
      'En general, no. Podrían otorgarse créditos por SLA en planes con garantía (ver Términos y Condiciones).',
  },
  {
    question: '¿Los precios incluyen impuestos?',
    answer: 'Los precios se muestran en MXN y no incluyen IVA, salvo que se indique lo contrario en la orden de compra.',
  },
  {
    question: '¿Cómo exporto mis datos si cancelo?',
    answer:
      'Desde el panel puedes solicitar exportación. Conservamos/anonimizamos datos conforme a la Política de Privacidad y a la ley aplicable.',
  },
]

export default function PlanesPage() {
  const { openModal } = useAuthModal()
  const router = useRouter()
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual')
  const [expandedCategory, setExpandedCategory] = useState<string | null>('General')
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [showCancelMessage, setShowCancelMessage] = useState(false)

  // Catálogo de precios (fuente única: la tabla de planes de core).
  const [catalogo, setCatalogo] = useState<CatalogoPlan[] | null>(null)
  const [catalogoMoneda, setCatalogoMoneda] = useState('MXN')
  const [catalogoError, setCatalogoError] = useState<string | null>(null)
  const [cargandoCatalogo, setCargandoCatalogo] = useState(true)

  // Aviso de cobro: solo se celebra con evidencia del servicio de pagos.
  // `prueba` no celebra un cobro: informa que la prueba ya corre y que hoy no se cobró.
  const [avisoCobro, setAvisoCobro] = useState<{
    tipo: 'exito' | 'prueba' | 'confirmando' | 'fallido'
    titulo: string
    texto: string
  } | null>(null)

  // Correo antes de la pasarela (B2.1).
  const [planPendiente, setPlanPendiente] = useState<string | null>(null)
  const [correoComprador, setCorreoComprador] = useState('')
  const [errorCheckout, setErrorCheckout] = useState<string | null>(null)
  const [creandoSesion, setCreandoSesion] = useState(false)

  React.useEffect(() => {
    let cancelado = false

    fetchCatalogoPlanes().then((resultado) => {
      if (cancelado) return
      if (resultado.ok) {
        setCatalogo(resultado.planes)
        setCatalogoMoneda(resultado.moneda)
        setCatalogoError(null)
      } else {
        setCatalogo(null)
        setCatalogoError(resultado.mensaje)
      }
      setCargandoCatalogo(false)
    })

    return () => {
      cancelado = true
    }
  }, [])

  // Al volver de la pasarela NO se celebra por la dirección: se pregunta al
  // servicio de pagos por el estado real de esa sesión. `?success=true` sin
  // `session_id` (o sin poder verificarlo) cae en el mensaje neutro.
  React.useEffect(() => {
    if (typeof window === 'undefined') return

    const params = new URLSearchParams(window.location.search)
    const success = params.get('success')
    const canceled = params.get('canceled')
    const sessionId = params.get('session_id')

    if (success !== 'true' && canceled !== 'true') return

    window.history.replaceState({}, '', '/precios')

    if (canceled === 'true') {
      setShowCancelMessage(true)
      setTimeout(() => setShowCancelMessage(false), 8000)
      return
    }

    let cancelado = false

    consultarEstadoPago(sessionId).then((estado) => {
      if (cancelado) return

      // EASY-2830: con el cobro (o la prueba) confirmados la cuenta ya existe.
      // Si el correo NO se verificó en esta pestaña, se va directo a la pantalla
      // del código: es la red de seguridad para quien llegó a Stripe sin pasar
      // por el registro. Si ya se verificó aquí, no se le vuelve a pedir (eso
      // era un bucle: pagar, verificar, pagar, verificar) y se le informa.
      // `pendiente`, `fallido` y `no_verificable` no navegan.
      const decision = decidirPostPago(
        estado.estado,
        leerCorreoCheckout(),
        leerCorreoVerificado(),
      )
      if (decision.navegar) {
        window.location.replace(decision.destino)
        return
      }

      if (estado.estado === 'confirmado') {
        setAvisoCobro({
          tipo: 'exito',
          titulo: '¡Pago confirmado!',
          texto:
            'Tu suscripción ha sido procesada correctamente. Entra a la app con la contraseña temporal que te enviamos por correo.',
        })
      } else if (estado.estado === 'prueba_iniciada') {
        // La prueba arrancó sin cobro: se dice tal cual, sin prometer un pago que
        // no existió. El número de días solo si el checkout lo dejó registrado.
        const dias = leerDiasPrueba()
        setAvisoCobro({
          tipo: 'prueba',
          titulo: 'Tu prueba ya empezó',
          texto: dias
            ? `Tu prueba de ${dias} días ya empezó. No se te cobró nada hoy. Entra a la app con la contraseña temporal que te enviamos por correo.`
            : 'Tu prueba ya empezó. No se te cobró nada hoy. Entra a la app con la contraseña temporal que te enviamos por correo.',
        })
      } else if (estado.estado === 'fallido' && estado.motivo === 'sesion_no_encontrada') {
        // El servicio no conoce ese id: no es un cobro fallido, es una compra que no
        // existe. Prometer reintento no ayudaría; se dice lo que pasó.
        setAvisoCobro({
          tipo: 'fallido',
          titulo: 'No encontramos esa compra',
          texto:
            'No encontramos una compra con ese identificador. No se te cobró nada. Si acabas de pagar, revisa el correo de confirmación o escríbenos.',
        })
      } else if (estado.estado === 'fallido') {
        setAvisoCobro({
          tipo: 'fallido',
          titulo: 'No pudimos confirmar el pago',
          texto:
            'El cobro no se completó. No se realizó ningún cargo; puedes intentarlo de nuevo cuando quieras.',
        })
      } else {
        setAvisoCobro({
          tipo: 'confirmando',
          titulo: 'Estamos confirmando tu pago',
          texto:
            'En cuanto el banco nos confirme el cobro te avisaremos por correo. No necesitas hacer nada más.',
        })
      }
    })

    return () => {
      cancelado = true
    }
  }, [])

  // EASY-2830: la persona vuelve aquí después de verificar su correo, con la
  // compra a medias en la dirección. Se retoma sin obligarla a elegir el plan
  // otra vez: se crea la sesión y se va a la pasarela.
  React.useEffect(() => {
    if (typeof window === 'undefined') return

    const intencion = leerIntencionCompra(new URLSearchParams(window.location.search))
    if (!intencion) return

    window.history.replaceState({}, '', '/precios')

    // El correo viene en la dirección (y si no, del almacenamiento): sin él no
    // se puede crear la sesión, y antes se abandonaba en silencio dejando a la
    // persona en la lista de planes como si no hubiera elegido nada.
    const correo = intencion.correo || leerCorreoCheckout()

    let cancelado = false

    const plan = intencion.planId as PlanId
    const ciclo = intencion.billingCycle as BillingCycle

    setBillingCycle(ciclo)

    if (!correo) {
      setPlanPendiente(plan)
      setErrorCheckout('Escribe el correo con el que verificaste tu cuenta para continuar con el pago.')
      return
    }

    iniciarCheckout({ planId: plan, billingCycle: ciclo, customerEmail: correo }).then(
      (resultado) => {
        if (cancelado) return

        if (resultado.ok) {
          window.location.replace(resultado.url)
          return
        }

        // No se pudo retomar sola: se abre el diálogo con el correo puesto y el
        // motivo, para que la persona termine la compra a mano.
        setPlanPendiente(plan)
        setCorreoComprador(correo)
        setErrorCheckout(resultado.mensaje)
      },
    )

    return () => {
      cancelado = true
    }
  }, [])

  const planCatalogo = (planId: string): CatalogoPlan | undefined =>
    catalogo?.find((plan) => plan.clave === planId)

  const cicloCatalogo = (planId: string) => {
    const plan = planCatalogo(planId)
    if (!plan) return null
    return billingCycle === 'annual' ? plan.ciclos.anual : plan.ciclos.mensual
  }

  const getPrice = (plan: (typeof plans)[number]) => {
    if ('cotizacion' in plan && plan.cotizacion) return 'Custom'
    if (cargandoCatalogo) return '...'
    if (catalogoError) return 'No disponible'

    const monto = precioMostrable(plan.id)
    if (monto === null) return 'No disponible'
    if (monto === 0) return formatearPrecio(0, catalogoMoneda)

    // En anual se muestra el equivalente mensual, como antes, pero calculado del
    // total anual real del plan.
    const equivalente = billingCycle === 'annual' ? monto / 12 : monto
    return formatearPrecio(Math.round(equivalente), catalogoMoneda)
  }

  const getSavings = (plan: (typeof plans)[number]) => {
    const planCat = planCatalogo(plan.id)
    if (!planCat) return 0
    return Math.max(0, Math.round(planCat.ciclos.mensual.precio * 12 - planCat.ciclos.anual.precio))
  }

  // Ahorro del ciclo anual según el catálogo (no un 20% escrito a mano). Solo cuenta
  // si ambos precios están disponibles; el chip de la cabecera usa el menor de los
  // planes para no prometer un ahorro que ningún plan alcance.
  const porcentajeAhorro = (planId: string): number | null => {
    const plan = planCatalogo(planId)
    if (!plan) return null
    const { mensual, anual } = plan.ciclos
    if (!mensual.disponible || !anual.disponible) return null
    if (mensual.precio <= 0 || anual.precio <= 0) return null
    const porcentaje = Math.round((1 - anual.precio / (mensual.precio * 12)) * 100)
    return porcentaje > 0 ? porcentaje : null
  }

  const ahorroAnual = (): number | null => {
    const porcentajes = plans
      .map((plan) => porcentajeAhorro(plan.id))
      .filter((porcentaje): porcentaje is number => porcentaje !== null)
    if (porcentajes.length === 0) return null
    return Math.min(...porcentajes)
  }

  const getTotalAnual = (planId: string) => {
    const plan = planCatalogo(planId)
    if (!plan) return null
    return plan.ciclos.anual.disponible ? plan.ciclos.anual.precio : null
  }

  const precioParaAnalitica = (planId: string) =>
    cicloCatalogo(planId)?.precio || 0

  // Enterprise no se compra en línea (se cotiza) y el resto sí necesita un precio
  // con identificador de Stripe para poder pagar.
  const esCotizacion = (plan: (typeof plans)[number]) =>
    'cotizacion' in plan && Boolean(plan.cotizacion)

  const cicloDisponible = (planId: string) => Boolean(cicloCatalogo(planId)?.disponible)

  // Precio que se puede MOSTRAR. Un plan de $0 (Free) no tiene price de Stripe
  // porque no se compra, pero su precio sí es real y debe mostrarse.
  const precioMostrable = (planId: string): number | null => {
    const ciclo = cicloCatalogo(planId)
    if (!ciclo) return null
    if (ciclo.precio === 0) return 0
    return ciclo.disponible ? ciclo.precio : null
  }

  const mostrarPeriodo = (plan: (typeof plans)[number]) => {
    if (esCotizacion(plan)) return false
    const monto = precioMostrable(plan.id)
    return monto !== null && monto > 0
  }

  const handlePlanClick = (planId: string, planName: string) => {
    // Track analytics
    gtag.event({
      action: 'click_plan_cta',
      category: 'Pricing',
      label: `${planName} - ${billingCycle}`,
      value: precioParaAnalitica(planId),
    })

    // Manejar Free y Enterprise
    if (planId === 'free') {
      openModal()
      return
    }

    if (planId === 'enterprise') {
      // Mensaje con Ref EO (fuente/intencion/campana) + evento Contact del pixel.
      openWhatsApp({
        intent: 'plan_enterprise',
        text: 'Hola, me interesa el plan Enterprise',
        source: 'precios_enterprise',
      })
      return
    }

    // Plus y Pro: primero el correo (B2.1) y después la pasarela.
    if (planId === 'plus' || planId === 'pro') {
      if (!cicloCatalogo(planId)?.disponible) {
        setAvisoCobro({
          tipo: 'fallido',
          titulo: 'Precio no disponible',
          texto:
            'No pudimos consultar el precio en este momento. Recarga la página o intenta más tarde.',
        })
        return
      }
      setErrorCheckout(null)
      setPlanPendiente(planId)
    }
  }

  const continuarAlPago = async (correo: string) => {
    if (!planPendiente) return

    setCreandoSesion(true)
    setErrorCheckout(null)
    setCorreoComprador(correo)

    const planElegido = planPendiente as PlanId
    const cicloElegido = billingCycle as BillingCycle

    // EASY-2830: primero la cuenta y su verificación, después el cobro. Crear la
    // cuenta aquí (y no en el webhook del pago) es lo que permite verificar el
    // correo ANTES de que se le cobre nada.
    try {
      const registro = await registerOwnerEmail(correo, {
        source: 'precios',
        metadata: { flujo: 'suscripcion', plan: planElegido },
        detectarYaVerificado: true,
      })

      if (!registro.yaVerificado) {
        // Cuenta nueva o pendiente de verificar: se guarda el correo ANTES de
        // salir (al volver ya no existe) y se manda al código.
        guardarCorreoCheckout(correo)
        window.location.replace(
          rutaVerificacionCompra(correo, {
            planId: planElegido,
            billingCycle: cicloElegido,
          }),
        )
        return
      }
      // Ya verificada: no hay nada que verificar, se va directo a cobrar.
    } catch (error) {
      // Si no se pudo crear/confirmar la cuenta, NO se cobra. Antes se seguía a
      // la pasarela "para no perder la venta", y eso es peor: con un correo mal
      // escrito la persona pagaría por una cuenta que no puede usar, y el plan
      // quedaría en un correo al que nadie entra. Sin cuenta no hay dónde
      // entregar lo que se cobra.
      console.error('No se pudo registrar el correo antes del pago:', error)
      setCreandoSesion(false)
      setErrorCheckout(
        'No pudimos confirmar tu correo antes del pago. No se te ha cobrado nada: revisa que esté bien escrito e intenta de nuevo en unos segundos.',
      )
      return
    }

    const resultado = await iniciarCheckout({
      planId: planElegido,
      billingCycle: cicloElegido,
      customerEmail: correo,
    })

    setCreandoSesion(false)

    if (resultado.ok) {
      window.location.href = resultado.url
      return
    }

    // 409: ese correo ya tiene plan. No se le manda a pagar otra vez.
    if (resultado.code === 'YA_TIENE_PLAN') {
      setErrorCheckout(resultado.mensaje)
      return
    }

    setErrorCheckout(resultado.mensaje)
    setPlanPendiente(null)
    setAvisoCobro({
      tipo: 'fallido',
      titulo: 'No pudimos iniciar el pago',
      texto: resultado.mensaje,
    })
  }

  const ahorro = ahorroAnual()

  return (
    <>
      <Navbar />

      {/* Aviso de cobro: solo celebra si el servicio de pagos lo confirma */}
      <AnimatePresence>
        {avisoCobro && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4"
          >
            <div
              className={cn(
                'text-white rounded-xl shadow-2xl p-6',
                avisoCobro.tipo === 'exito' ? 'bg-success' : 'bg-neutral-800'
              )}
            >
              <div className="flex items-start gap-4">
                {avisoCobro.tipo === 'exito' ? (
                  <Check className="w-6 h-6 flex-shrink-0 mt-0.5" />
                ) : (
                  <div className="w-6 h-6 flex-shrink-0 mt-0.5 bg-white/20 rounded-full flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{avisoCobro.titulo}</h3>
                  <p className={cn('text-sm', avisoCobro.tipo === 'exito' ? 'text-white/90' : 'text-white/80')}>
                    {avisoCobro.texto}
                  </p>
                </div>
                <button
                  onClick={() => setAvisoCobro(null)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cancel Message */}
      <AnimatePresence>
        {showCancelMessage && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-md w-full mx-4"
          >
            <div className="bg-neutral-800 text-white rounded-xl shadow-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 flex-shrink-0 mt-0.5 bg-white/20 rounded-full flex items-center justify-center">
                  <X className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">Pago Cancelado</h3>
                  <p className="text-white/80 text-sm">
                    No te preocupes, no se realizó ningún cargo. Puedes intentar de nuevo cuando estés listo.
                  </p>
                </div>
                <button
                  onClick={() => setShowCancelMessage(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="bg-white">
        {/* Hero Section */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="inline-block px-4 py-2 bg-primary-yellow/10 text-primary-orange rounded-full text-sm font-semibold mb-4">
                PLANES Y PRECIOS
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Todo lo que necesitas para operar
                <br />
                <span className="gradient-text">tu restaurante</span>
              </h1>
              <p className="text-xl text-neutral-700 mb-8">
                Desde el primer día hasta escala nacional
              </p>

              {/* Billing Toggle */}
              <div className="flex items-center justify-center gap-4 mb-4">
                <span
                  className={cn(
                    'font-medium transition-colors text-lg',
                    billingCycle === 'monthly' ? 'text-neutral-900' : 'text-neutral-400'
                  )}
                >
                  Mensual
                </span>
                <button
                  onClick={() => {
                    const newCycle = billingCycle === 'monthly' ? 'annual' : 'monthly'
                    setBillingCycle(newCycle)
                    gtag.event({
                      action: 'toggle_billing',
                      category: 'Pricing',
                      label: newCycle,
                    })
                  }}
                  className="relative w-16 h-8 bg-neutral-200 rounded-full transition-colors data-[checked=true]:bg-gradient-primary"
                  data-checked={billingCycle === 'annual'}
                  aria-label={`Cambiar a facturación ${billingCycle === 'monthly' ? 'anual' : 'mensual'}`}
                >
                  <motion.div
                    animate={{ x: billingCycle === 'annual' ? 32 : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"
                  />
                </button>
                <span
                  className={cn(
                    'font-medium transition-colors text-lg',
                    billingCycle === 'annual' ? 'text-neutral-900' : 'text-neutral-400'
                  )}
                >
                  Anual
                  {ahorro !== null && (
                    <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-success/10 text-success">
                      <Zap className="w-3 h-3 mr-1" />
                      Ahorra {ahorro}%
                    </span>
                  )}
                </span>
              </div>
              <p className="text-sm text-neutral-600">
                Los precios y funciones pueden cambiar. Ver detalles en{' '}
                <Link href="/terminos-condiciones" className="text-primary-orange hover:underline font-semibold">
                  Términos y Condiciones
                </Link>
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {plans.map((plan, index) => {
                const Icon = plan.icon
                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={cn(
                      'relative bg-white rounded-2xl shadow-soft hover:shadow-xl transition-all duration-300 group flex flex-col h-full',
                      plan.popular && 'ring-2 ring-primary-orange lg:scale-105'
                    )}
                  >
                    {/* Badge */}
                    {plan.badge && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                        <div className="bg-gradient-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                          {plan.badge}
                        </div>
                      </div>
                    )}

                    <div className="p-6 flex flex-col h-full">
                      {/* Plan Icon & Name */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className={`w-12 h-12 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                          >
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{plan.name}</h3>
                            <p className="text-xs text-neutral-600">{plan.description}</p>
                          </div>
                        </div>
                      </div>

                      {/* Price (siempre desde el catálogo; "No disponible" si core no responde) */}
                      <div className="mb-6">
                        <div className="flex items-baseline gap-1 mb-1">
                          <span className="text-4xl font-bold">{getPrice(plan)}</span>
                          {mostrarPeriodo(plan) && <span className="text-neutral-600">/mes</span>}
                        </div>
                        {billingCycle === 'annual' && mostrarPeriodo(plan) && (
                          <div className="space-y-1">
                            <p className="text-sm text-success font-semibold">
                              Ahorras {formatearPrecio(getSavings(plan), catalogoMoneda)}/año
                            </p>
                            <p className="text-xs text-neutral-500">
                              {formatearPrecio(getTotalAnual(plan.id), catalogoMoneda)} facturado anualmente
                            </p>
                          </div>
                        )}
                        {!cargandoCatalogo && !esCotizacion(plan) && precioMostrable(plan.id) === null && (
                          <p className="text-xs text-neutral-500">
                            Precio no disponible por el momento
                          </p>
                        )}
                      </div>

                      {/* CTA Button */}
                      <div className="relative group/tooltip mb-6">
                        <Button
                          variant={plan.popular ? 'primary' : 'outline'}
                          className="w-full"
                          size="lg"
                          onClick={() => handlePlanClick(plan.id, plan.name)}
                          disabled={
                            (creandoSesion && planPendiente === plan.id) ||
                            (!esCotizacion(plan) && plan.id !== 'free' && !cicloDisponible(plan.id))
                          }
                        >
                          {creandoSesion && planPendiente === plan.id ? 'Procesando...' : plan.cta}
                        </Button>
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-neutral-900 text-white text-xs rounded-lg opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                          {plan.ctaTooltip}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-neutral-900"></div>
                        </div>
                      </div>

                      {/* Quick Features */}
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-neutral-700">
                          <Building2 className="w-4 h-4 text-primary-orange" />
                          <span className="font-medium">{plan.features.sucursales}</span>
                          <span className="text-neutral-500">sucursales</span>
                        </div>
                        <div className="flex items-center gap-2 text-neutral-700">
                          <Users className="w-4 h-4 text-primary-orange" />
                          <span className="font-medium">{plan.features.empleados}</span>
                          <span className="text-neutral-500">empleados</span>
                        </div>
                        
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Comparison Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-soft overflow-hidden"
            >
              <div className="bg-gradient-primary text-white p-6">
                <h2 className="text-2xl font-bold text-center">Comparador completo de funciones</h2>
                <p className="text-center text-white/90 mt-2">
                  Todas las características en detalle
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-neutral-100 border-b-2 border-neutral-200">
                    <tr>
                      <th className="text-left p-4 font-semibold text-neutral-900">Característica</th>
                      {plans.map((plan) => (
                        <th key={plan.id} className="text-center p-4 font-semibold text-neutral-900 min-w-[120px]">
                          {plan.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((category, categoryIndex) => {
                      const CategoryIcon = category.icon
                      const isExpanded = expandedCategory === category.category

                      return (
                        <React.Fragment key={category.category}>
                          {/* Category Header */}
                          <tr
                            className="bg-neutral-50 cursor-pointer hover:bg-neutral-100 transition-colors"
                            onClick={() => setExpandedCategory(isExpanded ? null : category.category)}
                          >
                            <td colSpan={5} className="p-4">
                              <div className="flex items-center gap-3">
                                <CategoryIcon className="w-5 h-5 text-primary-orange" />
                                <span className="font-bold text-neutral-900">{category.category}</span>
                                {isExpanded ? (
                                  <ChevronDown className="w-5 h-5 text-neutral-600 ml-auto" />
                                ) : (
                                  <ChevronRight className="w-5 h-5 text-neutral-600 ml-auto" />
                                )}
                              </div>
                            </td>
                          </tr>

                          {/* Category Features */}
                          <AnimatePresence>
                            {isExpanded &&
                              category.features.map((feature, featureIndex) => (
                                <motion.tr
                                  key={feature.key}
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className={cn(
                                    'border-b border-neutral-100',
                                    featureIndex % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'
                                  )}
                                >
                                  <td className="p-4">
                                    <div className="flex items-center gap-2 group/help">
                                      <span className="text-neutral-700">{feature.name}</span>
                                      <div className="relative">
                                        <HelpCircle className="w-4 h-4 text-neutral-400 cursor-help" />
                                        <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-neutral-900 text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover/help:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 max-w-xs">
                                          {feature.tooltip}
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                  {plans.map((plan) => {
                                    const value = plan.features[feature.key as keyof typeof plan.features]
                                    const isBoolean = typeof value === 'boolean'

                                    return (
                                      <td key={plan.id} className="p-4 text-center">
                                        {isBoolean ? (
                                          value ? (
                                            <Check className="w-5 h-5 text-success mx-auto" />
                                          ) : (
                                            <X className="w-5 h-5 text-neutral-300 mx-auto" />
                                          )
                                        ) : (
                                          <span className="font-medium text-neutral-900">{value}</span>
                                        )}
                                      </td>
                                    )
                                  })}
                                </motion.tr>
                              ))}
                          </AnimatePresence>
                        </React.Fragment>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <div className="bg-neutral-50 p-6 text-center border-t border-neutral-200">
                <p className="text-sm text-neutral-600">
                  Haz clic en cada categoría para ver todas las características en detalle
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Modules Section */}
        <section className="section-padding bg-neutral-100">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Módulos funcionales <span className="gradient-text">incluidos</span>
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Sistema integral para gestionar cada aspecto de tu restaurante
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {modules.map((module, index) => {
                const ModuleIcon = module.icon
                return (
                  <motion.div
                    key={module.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-soft p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${module.color} rounded-lg flex items-center justify-center`}>
                        <ModuleIcon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900">{module.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {module.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-neutral-700">
                          <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Detailed Features by Plan */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Detalle de funciones <span className="gradient-text">por plan</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Package className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Inventario</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-green-600 min-w-[80px]">Free:</span>
                    <span>Básico (altas/bajas manuales)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary-orange min-w-[80px]">Plus:</span>
                    <span>Avanzado (alertas, mermas, costos)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-purple-600 min-w-[80px]">Pro/Ent:</span>
                    <span>Predicción de stock, reposición sugerida</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Reportes & Analytics</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-green-600 min-w-[80px]">Free:</span>
                    <span>Reportes básicos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary-orange min-w-[80px]">Plus:</span>
                    <span>Reportes diarios</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-purple-600 min-w-[80px]">Pro:</span>
                    <span>Analytics avanzado (cohortes, comparativas, picos horarios)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-neutral-700 min-w-[80px]">Enterprise:</span>
                    <span>BI y tableros personalizados</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Soporte</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-green-600 min-w-[80px]">Free:</span>
                    <span>Email en horario laboral</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary-orange min-w-[80px]">Plus/Pro:</span>
                    <span>Soporte prioritario</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-neutral-700 min-w-[80px]">Enterprise:</span>
                    <span>24/7 con gerente técnico asignado</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-soft p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Server className="w-6 h-6 text-primary-orange" />
                  <h3 className="text-xl font-bold">Disponibilidad</h3>
                </div>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-neutral-700 min-w-[80px]">Enterprise:</span>
                    <span>SLA 99.9% garantizado con créditos de servicio como remedio exclusivo</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section-padding bg-neutral-100">
          <div className="container-custom max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Preguntas <span className="gradient-text">frecuentes</span>
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isExpanded = expandedFaq === index
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-soft overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFaq(isExpanded ? null : index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-neutral-50 transition-colors"
                    >
                      <span className="font-semibold text-neutral-900 pr-4">{faq.question}</span>
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-primary-orange flex-shrink-0" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                      )}
                    </button>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-6 text-neutral-700">{faq.answer}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-gradient-dark text-white">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿No estás seguro qué plan elegir?</h2>
              <p className="text-xl text-white/90 mb-8">
                Agenda una llamada con nuestro equipo y te ayudamos a encontrar el plan perfecto para tu restaurante. Sin
                compromiso.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <WhatsAppLink
                  intent="asesoria_plan"
                  text="Hola, necesito ayuda para elegir un plan"
                  source="precios_bottom_cta"
                  className={buttonVariants({
                    size: 'lg',
                    className: "bg-white text-neutral-900 hover:bg-neutral-100 cursor-pointer"
                  })}
                  onClick={() => {
                    gtag.event({
                      action: 'click_contact_sales',
                      category: 'Pricing',
                      label: 'Bottom CTA',
                    })
                  }}
                >
                  Hablar con Ventas
                </WhatsAppLink>
                <Link href="/terminos-condiciones">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                    Ver Términos y Condiciones
                  </Button>
                </Link>
              </div>

              {/* Trust Elements */}
              <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>Cancela cuando quieras</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>Sin contratos forzosos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>Migración gratuita</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-success" />
                  <span>Soporte incluido</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />

      <CheckoutEmailModal
        abierto={planPendiente !== null}
        planNombre={plans.find((plan) => plan.id === planPendiente)?.name || 'Plus'}
        cargando={creandoSesion}
        error={errorCheckout}
        correoInicial={correoComprador}
        onCerrar={() => {
          if (creandoSesion) return
          setPlanPendiente(null)
          setErrorCheckout(null)
        }}
        onContinuar={continuarAlPago}
      />
    </>
  )
}



