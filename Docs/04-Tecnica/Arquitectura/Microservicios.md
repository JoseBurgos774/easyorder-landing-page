# Arquitectura de Microservicios - EasyOrder

> **Última actualización**: Noviembre 7, 2024
> **Aplica a**: Desarrolladores, DevOps
> **Nivel**: Avanzado

## 📋 Resumen Rápido

El sistema de pagos de Stripe ha sido separado en un **microservicio independiente** para mejorar la seguridad, escalabilidad y mantenimiento del código. Este documento describe la arquitectura actual de microservicios de EasyOrder.

## 📖 Tabla de Contenidos

- [Arquitectura Actual](#arquitectura-actual)
- [Repositorios](#repositorios)
- [Seguridad](#seguridad)
- [Flujo de Pago](#flujo-de-pago)
- [Configuración de Desarrollo](#configuración-de-desarrollo)
- [Configuración de Producción](#configuración-de-producción)
- [Endpoints del Microservicio](#endpoints-del-microservicio)
- [Troubleshooting](#troubleshooting)
- [Ventajas de esta Arquitectura](#ventajas-de-esta-arquitectura)

---

## Arquitectura Actual

```
┌─────────────────────────────────────────────────────────┐
│          Landing Page (Next.js)                         │
│         easyorder-landing-page                          │
│                                                          │
│  • Interfaz de usuario                                  │
│  • Presentación de planes                               │
│  • Redirección a Stripe Checkout                        │
│                                                          │
│  URL: https://easyorder.mx                              │
└───────────────────┬─────────────────────────────────────┘
                    │
                    │ HTTPS
                    │ fetch()
                    ▼
┌─────────────────────────────────────────────────────────┐
│      Microservicio de Stripe (Express.js)               │
│      easyorder-stripe-service                           │
│                                                          │
│  • Creación de Checkout Sessions                        │
│  • Manejo de webhooks                                   │
│  • Validación de pagos                                  │
│  • Rate limiting & seguridad                            │
│                                                          │
│  URL: http://localhost:3001 (dev)                       │
│       https://stripe.easyorder.mx (prod)                │
│       (canónico: Docs/04-Tecnica/Deployment/             │
│        Variables-Pagos.md)                               │
└───────────────────┬─────────────────────────────────────┘
                    │
                    │ Stripe API
                    ▼
┌─────────────────────────────────────────────────────────┐
│                    Stripe API                           │
│                                                          │
│  • Procesamiento de pagos                               │
│  • Gestión de suscripciones                             │
│  • Webhooks                                              │
└─────────────────────────────────────────────────────────┘
```

---

## Repositorios

### 1. Landing Page
- **Repositorio:** `easyorder-landing-page`
- **Tecnología:** Next.js 16
- **Puerto:** 3002
- **Responsabilidad:** Frontend y presentación

### 2. Microservicio de Stripe
- **Repositorio:** `NexgenSystemsMX/easyorder-stripe-service` (privado)
- **Tecnología:** Express.js + Stripe SDK
- **Puerto:** 3001
- **Responsabilidad:** Backend de pagos

---

## Seguridad

### Antes (Monolito)
❌ Secret Key en el proyecto del landing
❌ Riesgo de exposición de claves
❌ Difícil de escalar

### Ahora (Microservicio)
✅ Secret Key solo en el microservicio
✅ Aislamiento de responsabilidades
✅ Rate limiting independiente
✅ CORS configurado
✅ Fácil de escalar horizontalmente

---

## Flujo de Pago

1. **Usuario hace clic en "Comprar Plan"**
   - Landing page (`/planes`)

2. **Landing envía solicitud al microservicio**
   ```javascript
   fetch('http://localhost:3001/api/stripe/create-checkout-session', {
     method: 'POST',
     body: JSON.stringify({ planId: 'plus', billingCycle: 'monthly' })
   })
   ```

3. **Microservicio crea Checkout Session**
   - Valida parámetros
   - Crea sesión con Stripe API
   - Retorna URL de Checkout

4. **Landing redirige al usuario**
   - `window.location.href = checkoutUrl`

5. **Usuario completa el pago en Stripe**
   - Stripe procesa el pago
   - Envía webhook al microservicio

6. **Microservicio procesa webhook**
   - Valida firma de Stripe
   - Activa suscripción
   - (Opcional) Envía confirmación por email

---

## Configuración de Desarrollo

### Paso 1: Iniciar el Microservicio

```bash
cd "C:\Users\PC\EasyOrder Landing\easyorder-stripe-service"

# Copiar y configurar .env
cp .env.example .env
# Editar .env con tu STRIPE_SECRET_KEY

# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev
```

El microservicio estará en: **http://localhost:3001**

### Paso 2: Iniciar el Landing Page

```bash
cd "C:\Users\PC\EasyOrder Landing\easyorder-landing-page"

# El .env.local ya está configurado con:
# STRIPE_SERVICE_URL=http://localhost:3001   (variable de servidor, no NEXT_PUBLIC)

# Iniciar Next.js
npm run dev
```

El landing estará en: **http://localhost:3002**

---

## Configuración de Producción

### Microservicio de Stripe

1. **Desplegar el microservicio** (Railway, Render, AWS, etc.)
2. **Configurar variables de entorno:**
   ```bash
   PORT=3001
   STRIPE_SECRET_KEY=sk_live_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   FRONTEND_URL=https://easyorder.mx
   ALLOWED_ORIGINS=https://easyorder.mx,https://www.easyorder.mx
   NODE_ENV=production
   ```

3. **Obtener la URL del servicio** (ej: `https://stripe.easyorder.mx`; el valor
   canónico de cada entorno vive en `Docs/04-Tecnica/Deployment/Variables-Pagos.md`)

### Landing Page

1. **Configurar variables de entorno** (en la consola de Amplify, ámbito servidor):

   ```bash
   STRIPE_SERVICE_URL=https://stripe.easyorder.mx
   CORE_SERVICE_URL=https://api.easyorder.mx
   INTERNAL_MICROSERVICES_SECRET=<la misma de core y auth-service>
   ```

   Ya no se usa `NEXT_PUBLIC_STRIPE_SERVICE_URL`: el navegador no llama al
   servicio de pagos, lo hace `/api/checkout` en el servidor. Ver
   `Docs/04-Tecnica/Deployment/Variables-Pagos.md`.

2. **Reconstruir y desplegar:**
   ```bash
   npm run build
   npm start
   ```

---

## Endpoints del Microservicio

### POST /api/stripe/create-checkout-session
Crea una sesión de Checkout de Stripe.

**Request:**
```json
{
  "planId": "plus",
  "billingCycle": "monthly"
}
```

**Response:**
```json
{
  "url": "https://checkout.stripe.com/...",
  "sessionId": "cs_..."
}
```

### POST /api/stripe/webhook
Recibe webhooks de Stripe (solo para Stripe).

### GET /api/stripe/session/:sessionId
Obtiene información de una sesión de Checkout.

### GET /health
Health check del servicio.

---

## Troubleshooting

### Error: "fetch failed" o "ECONNREFUSED"

**Causa:** El microservicio no está corriendo.

**Solución:**
```bash
cd "C:\Users\PC\EasyOrder Landing\easyorder-stripe-service"
npm run dev
```

### Error: "STRIPE_SECRET_KEY no está configurada"

**Causa:** Falta configurar el `.env` en el microservicio.

**Solución:**
```bash
cd "C:\Users\PC\EasyOrder Landing\easyorder-stripe-service"
cp .env.example .env
# Editar .env y agregar tu STRIPE_SECRET_KEY
```

### El pago funciona en desarrollo pero no en producción

**Causa:** `NEXT_PUBLIC_STRIPE_SERVICE_URL` apunta a localhost.

**Solución:**
1. Actualizar `.env.local` con la URL de producción
2. Reconstruir el landing: `npm run build`

---

## Ventajas de esta Arquitectura

| Aspecto | Antes | Ahora |
|---------|-------|-------|
| **Seguridad** | Secret Key en landing | Secret Key aislada en microservicio |
| **Escalabilidad** | Limitada | Escalar servicios independientemente |
| **Mantenimiento** | Todo en un repo | Responsabilidades separadas |
| **Despliegue** | Desplegar todo | Desplegar solo lo que cambió |
| **Testing** | Acoplado | Testear servicios independientemente |
| **Rate Limiting** | Global | Por servicio |

---

## 🔗 Recursos Relacionados

- [Documentación de Stripe](https://stripe.com/docs)
- [Express.js](https://expressjs.com)
- [Integración de Stripe Payments](../Integraciones/Stripe-Payments.md)
- [Guía de Deploy](../Deployment/Guia-de-Deploy.md)

---

## 💬 ¿Necesitas ayuda?

Para soporte técnico con la arquitectura de microservicios, contacta al equipo de desarrollo.

---

**📧 Contacto**: admin@easyorder.mx
**🌐 Website**: https://easyorder.mx
**📱 WhatsApp**: +52 667 272 9302

