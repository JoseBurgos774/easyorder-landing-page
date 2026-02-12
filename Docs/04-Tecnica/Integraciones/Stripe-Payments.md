# Integración de Stripe Payments - EasyOrder

> **Última actualización**: Noviembre 7, 2024
> **Aplica a**: Desarrolladores, DevOps
> **Nivel**: Intermedio

## 📋 Resumen Rápido

Guía completa para configurar la integración de pagos con Stripe en EasyOrder, incluyendo Checkout Sessions, webhooks y gestión de suscripciones.

## 📖 Tabla de Contenidos

- [Configuración Necesaria](#configuración-necesaria)
- [Productos y Precios en Stripe](#productos-y-precios-en-stripe)
- [Funcionalidad Implementada](#funcionalidad-implementada)
- [Testing](#testing)
- [Despliegue](#despliegue)
- [Monitoring](#monitoring)
- [Troubleshooting](#troubleshooting)

---

## Configuración Necesaria

### 1. Obtener los Price IDs de Stripe

Necesitas reemplazar los Price IDs de prueba con los IDs reales de tus productos en Stripe.

#### Productos Actuales:

**Plan Plus:**
- Mensual (349 MXN/mes)
- 6 meses (1,926 MXN/6 meses)
- Anual (3,348 MXN/año)

**Plan Pro:**
- Mensual (899 MXN/mes)
- 6 meses (4,962 MXN/6 meses)
- Anual (8,628 MXN/año)

#### Cómo obtener los Price IDs:

1. Ve a tu [Dashboard de Stripe](https://dashboard.stripe.com/)
2. Navega a **Productos** > **Catálogo de productos**
3. Encuentra "EasyOrder - Plataforma (Plus)"
4. Haz clic en el producto
5. Verás una lista de precios. Copia el ID de cada precio (comienza con `price_...`)
6. Repite para "EasyOrder - Plataforma (PRO)"

---

## Productos y Precios en Stripe

Los Price IDs están configurados en el microservicio de Stripe:

Ubicación: `easyorder-stripe-service/src/config/prices.js`

```javascript
export const STRIPE_PRICES = {
  plus: {
    monthly: "price_XXXXXXXXXXXXXXXX",
    semiannual: "price_XXXXXXXXXXXXXXXX",
    annual: "price_XXXXXXXXXXXXXXXX",
  },
  pro: {
    monthly: "price_XXXXXXXXXXXXXXXX",
    semiannual: "price_XXXXXXXXXXXXXXXX",
    annual: "price_XXXXXXXXXXXXXXXX",
  },
};
```

---

## Funcionalidad Implementada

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

---

## Testing

### Modo de Prueba

Si quieres probar antes de usar precios reales:

1. Cambia la Publishable Key a una de prueba:
   ```typescript
   publishableKey: "pk_test_XXXXXXXXXXXXXXXXX"
   ```

2. Crea precios de prueba en Stripe

3. Usa tarjetas de prueba de Stripe:
   - Éxito: `4242 4242 4242 4242`
   - Declinada: `4000 0000 0000 0002`

### Modo Producción

1. Asegúrate de usar la Publishable Key de producción (LIVE)
2. Usa los Price IDs reales de producción
3. Prueba con una tarjeta real (¡haz un pequeño pago de prueba!)

---

## Despliegue

Después de actualizar los Price IDs:

1. Haz commit de los cambios:
   ```bash
   git add src/config/prices.js
   git commit -m "Configurar Price IDs de Stripe para producción"
   ```

2. Despliega a producción:
   ```bash
   git push origin main
   ```

---

## Monitoring

Para verificar que todo funciona:

1. Ve al [Dashboard de Stripe](https://dashboard.stripe.com/)
2. Navega a **Pagos** > **Checkout**
3. Verás las sesiones de checkout creadas
4. Monitorea conversiones exitosas

---

## Troubleshooting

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

---

## 🔗 Recursos Relacionados

- [Documentación de Stripe Checkout](https://stripe.com/docs/payments/checkout)
- [Arquitectura de Microservicios](../Arquitectura/Microservicios.md)
- [Guía de Deploy](../Deployment/Guia-de-Deploy.md)
- [Testing de Stripe](https://stripe.com/docs/testing)

---

**📧 Contacto**: admin@easyorder.mx
**🌐 Website**: https://easyorder.mx

