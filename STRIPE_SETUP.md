# Configuración de Stripe para EasyOrder Landing Page

Este documento explica cómo configurar los pagos con Stripe para los planes Plus y Pro.

## 📋 Resumen

Se ha integrado Stripe Checkout en la sección de planes de la landing page. Cuando los usuarios hacen clic en los botones de los planes Plus o Pro, se redirigen automáticamente a Stripe Checkout para completar el pago.

## 🔧 Configuración Necesaria

### 1. Obtener los Price IDs de Stripe

Necesitas reemplazar los Price IDs de prueba en el archivo `src/lib/stripe.ts` con los IDs reales de tus productos en Stripe.

#### Productos Actuales en tu Stripe:

**Plan Plus:**
- Mensual (349 MXN/mes): ID del precio a obtener
- 6 meses (1,926 MXN/6 meses): ID del precio a obtener
- Anual (3,348 MXN/año): ID del precio a obtener

**Plan Pro:**
- Mensual (899 MXN/mes): ID del precio a obtener
- 6 meses (4,962 MXN/6 meses): ID del precio a obtener
- Anual (8,628 MXN/año): ID del precio a obtener

#### Cómo obtener los Price IDs:

1. Ve a tu [Dashboard de Stripe](https://dashboard.stripe.com/)
2. Navega a **Productos** > **Catálogo de productos**
3. Encuentra "EasyOrder - Plataforma (Plus)"
4. Haz clic en el producto
5. Verás una lista de precios. Copia el ID de cada precio (comienza con `price_...`)
6. Repite para "EasyOrder - Plataforma (PRO)"

#### Actualizar el archivo de configuración:

Abre `src/lib/stripe.ts` y reemplaza los Price IDs:

```typescript
export const STRIPE_PRICES = {
  plus: {
    monthly: "price_XXXXXXXXXXXXXXXX", // Reemplaza con el ID del precio mensual
    semiannual: "price_XXXXXXXXXXXXXXXX", // Reemplaza con el ID del precio semestral (6 meses)
    annual: "price_XXXXXXXXXXXXXXXX", // Reemplaza con el ID del precio anual
  },
  pro: {
    monthly: "price_XXXXXXXXXXXXXXXX", // Reemplaza con el ID del precio mensual
    semiannual: "price_XXXXXXXXXXXXXXXX", // Reemplaza con el ID del precio semestral (6 meses)
    annual: "price_XXXXXXXXXXXXXXXX", // Reemplaza con el ID del precio anual
  },
};
```

### 2. Verificar la Publishable Key

La Publishable Key ya está configurada en `src/lib/stripe.ts`:

```typescript
publishableKey: "pk_live_51R9WDNRsSdsyUtxLfsgwp1prdVJogRiNG4PvibeuGVla0C8TCQ36V6ulmsszC3LvLBeQ1vQqukxiFwyQeQ3aw4O000Ek62j4R5"
```

**⚠️ IMPORTANTE:** Esta key es pública y está bien que esté en el código cliente, pero asegúrate de que sea tu clave LIVE y no la de prueba.

### 3. Configurar URLs de Success/Cancel (Opcional)

Las URLs de éxito y cancelación ya están configuradas:
- Success: `/planes?success=true`
- Cancel: `/planes?canceled=true`

Si quieres personalizar el comportamiento, puedes:

1. Crear páginas dedicadas para success/cancel
2. Modificar las URLs en `src/lib/stripe.ts`:

```typescript
successUrl: `${window.location.origin}/pago-exitoso`,
cancelUrl: `${window.location.origin}/pago-cancelado`,
```

### 4. Configurar Webhooks (Opcional, para después)

Para un funcionamiento completo, necesitarás configurar webhooks para:
- Confirmar suscripciones (`customer.subscription.created`)
- Manejar renovaciones (`invoice.payment_succeeded`)
- Manejar cancelaciones (`customer.subscription.deleted`)

Esto requerirá backend, que se puede agregar más adelante.

## 🎨 Funcionalidad Implementada

### Página Principal (`/`)

- Sección de planes con toggle Mensual/Anual
- Botones de CTA para cada plan
- Integración con Stripe Checkout para Plus y Pro
- Estados de carga mientras procesa el pago

### Página de Planes (`/planes`)

- Información detallada de cada plan
- Comparador de funciones
- Módulos incluidos
- FAQs
- Integración completa con Stripe

### Comportamiento de Botones

| Plan       | Acción                                    |
|------------|-------------------------------------------|
| Free       | Redirige a `/demo` (registro)             |
| Plus       | Abre Stripe Checkout (Mensual/Anual)      |
| Pro        | Abre Stripe Checkout (Mensual/Anual)      |
| Enterprise | Abre email a `ventas@easyorder.mx`        |

## 🔒 Seguridad

- ✅ Solo se usa Publishable Key (segura para cliente)
- ✅ No se expone Secret Key
- ✅ Stripe maneja todo el procesamiento de pagos
- ✅ PCI compliant automáticamente

## 📱 Testing

### Modo de Prueba (Opcional)

Si quieres probar antes de usar precios reales:

1. Cambia la Publishable Key a una de prueba:
   ```typescript
   publishableKey: "pk_test_XXXXXXXXXXXXXXXXX"
   ```

2. Crea precios de prueba en Stripe

3. Usa [tarjetas de prueba de Stripe](https://stripe.com/docs/testing):
   - Éxito: `4242 4242 4242 4242`
   - Declinada: `4000 0000 0000 0002`

### Modo Producción

1. Asegúrate de usar la Publishable Key de producción (LIVE)
2. Usa los Price IDs reales de producción
3. Prueba con una tarjeta real (¡haz un pequeño pago de prueba!)

## 🚀 Despliegue

Después de actualizar los Price IDs:

1. Haz commit de los cambios:
   ```bash
   git add src/lib/stripe.ts
   git commit -m "Configurar Price IDs de Stripe para producción"
   ```

2. Despliega a producción:
   ```bash
   git push origin main
   ```

## 📊 Monitoring

Para verificar que todo funciona:

1. Ve al [Dashboard de Stripe](https://dashboard.stripe.com/)
2. Navega a **Pagos** > **Checkout**
3. Verás las sesiones de checkout creadas
4. Monitorea conversiones exitosas

## 🆘 Troubleshooting

### "Error al cargar el sistema de pagos"
- Verifica que la Publishable Key sea correcta
- Revisa la consola del navegador para errores específicos

### "Error al procesar tu solicitud"
- Verifica que los Price IDs sean correctos
- Asegúrate de que los precios estén activos en Stripe
- Revisa que el modo (subscription) sea compatible con tus productos

### Los precios no coinciden
- Verifica que estés usando el Price ID correcto (mensual vs anual)
- Revisa la configuración en `STRIPE_PRICES`

## 📝 Notas Adicionales

- **Sin Backend:** La implementación actual no requiere backend. Stripe maneja todo el proceso de pago.
- **Webhooks:** Para funcionalidad avanzada (provisionar acceso automático, etc.), necesitarás agregar webhooks con backend más adelante.
- **Locale:** La checkout está configurada para español (`locale: 'es'`)
- **Tipo de Pago:** Configurado para suscripciones (`mode: 'subscription'`)

## 🔗 Enlaces Útiles

- [Documentación de Stripe Checkout](https://stripe.com/docs/payments/checkout)
- [Stripe Dashboard](https://dashboard.stripe.com/)
- [Testing de Stripe](https://stripe.com/docs/testing)
- [Webhooks de Stripe](https://stripe.com/docs/webhooks)

---

**Última actualización:** Noviembre 3, 2025

