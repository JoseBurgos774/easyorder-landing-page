//agregar resend'use client'

import RegisterForm from '@/components/register/RegisterForm'
import { registerOwnerEmail } from '@/lib/api/auth'

// Esta página conecta el formulario con el microservicio de autenticación.
// En el futuro el email podría venir de Stripe (customer email) antes de enviar.
// Mantener la función desacoplada permite extender el payload sin tocar el componente.

// --- Escalabilidad con Stripe (ejemplo comentado) ---
// La integración con Stripe debe realizarse del lado del servidor (API route o Server Action),
// nunca exponiendo claves secretas en el cliente. Un flujo típico sería:
//
// 1) El cliente obtiene un sessionId de Stripe (p. ej., tras completar Checkout).
// 2) El cliente llama a un endpoint interno /api/stripe/session/:id para obtener email y metadata seguras.
// 3) Con esos datos, llamamos a registerOwnerEmail(email, { source: 'stripe', stripeCustomerId, metadata }).
//
// import { getStripeCustomerFromSession } from '@/lib/server/stripe' // (lado servidor)
// async function handleRegisterWithStripe(sessionId: string) {
//   const { email, customerId, planTier } = await getStripeCustomerFromSession(sessionId)
//   await registerOwnerEmail(email, {
//     source: 'stripe',
//     stripeCustomerId: customerId,
//     metadata: { planTier },
//   })
// }
// ----------------------------------------------------

async function handleRegister(email: string) {

  // FUTURO (comentado): si tienes un sessionId de Stripe en el cliente, puedes resolver
  // el email y otros datos llamando a tu API interna y luego registrarlo.
  // const sessionId = typeof window !== 'undefined' ? (window as any).stripeSessionId : undefined
  // if (sessionId) {
  //   try {
  //     const r = await fetch(`/api/stripe/session/${sessionId}`)
  //     if (r.ok) {
  //       const { email: stripeEmail, customerId, planTier } = await r.json()
  //       await registerOwnerEmail(stripeEmail, {
  //         source: 'stripe',
  //         stripeCustomerId: customerId,
  //         metadata: { planTier },
  //       })
  //       return
  //     }
  //   } catch (_) {
  //     // Si falla, caemos al flujo actual con el email del formulario
  //   }
  // }

  // Podemos agregar extras (source, stripeCustomerId, metadata) si están disponibles.
  await registerOwnerEmail(email, { source: 'landing' })
}

export default function RegisterPage() {
  return (
    <main className="bg-white min-h-screen flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md">
        <RegisterForm onSubmitEmail={handleRegister} buttonLabel="Registrarme" />
      </div>
    </main>
  )
}
