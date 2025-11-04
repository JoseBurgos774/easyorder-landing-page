# ✅ Configuración de Producción - Stripe Microservice

## 🌐 URLs Configuradas

### Microservicio de Stripe
- **Dominio:** `stripeservice.easyorder.mx`
- **Puerto:** 3001
- **Protocolo:** HTTPS
- **URL Completa:** `https://stripeservice.easyorder.mx`
- **Estado:** ✅ Desplegado y funcionando
- **Secret Key:** ✅ Configurada

### Landing Page
- **Dominio:** `easyorder.mx`
- **Variable de entorno:** `NEXT_PUBLIC_STRIPE_SERVICE_URL`
- **Valor producción:** `https://stripeservice.easyorder.mx`

## 📝 Variables de Entorno

### Archivo: `.env.production` (Producción)
```bash
NEXT_PUBLIC_STRIPE_SERVICE_URL=https://stripeservice.easyorder.mx
```

### Archivo: `.env.development` (Desarrollo Local)
```bash
NEXT_PUBLIC_STRIPE_SERVICE_URL=http://localhost:3001
```

### Archivo: `.env.local` (Actualmente configurado para Producción)
```bash
NEXT_PUBLIC_STRIPE_SERVICE_URL=https://stripeservice.easyorder.mx
```

## 🚀 Cómo Funciona

### Flujo de Producción

1. **Usuario en** `https://easyorder.mx/planes`
2. **Hace clic en** "Comprar Plan"
3. **Frontend hace fetch a** `https://stripeservice.easyorder.mx/api/stripe/create-checkout-session`
4. **Microservicio crea sesión** con Stripe API (usando Secret Key real)
5. **Retorna URL de Checkout** al frontend
6. **Usuario es redirigido** a Stripe Checkout
7. **Completa el pago** en Stripe
8. **Stripe envía webhook** a `https://stripeservice.easyorder.mx/api/stripe/webhook`
9. **Microservicio procesa** el pago y activa la suscripción

## 🔧 Cambios Realizados

### ✅ Archivos Actualizados

1. **`.env.local`**
   - Cambiado de `http://localhost:3001`
   - A `https://stripeservice.easyorder.mx`

2. **`src/.env.local`**
   - Actualizado con la misma URL

3. **`.env.production`** (Nuevo)
   - Variables específicas para producción

4. **`.env.development`** (Nuevo)
   - Variables específicas para desarrollo local

### 📄 Código Actualizado

El archivo `src/lib/stripe.ts` ya está preparado para leer la variable de entorno:

```typescript
const STRIPE_SERVICE_URL =
  process.env.NEXT_PUBLIC_STRIPE_SERVICE_URL ||
  "http://localhost:3001";

const response = await fetch(
  `${STRIPE_SERVICE_URL}/api/stripe/create-checkout-session`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      planId,
      billingCycle,
    }),
  }
);
```

## 🧪 Verificación

### Probar el Health Check

```bash
curl https://stripeservice.easyorder.mx/health
```

Respuesta esperada:
```json
{
  "status": "OK",
  "message": "EasyOrder Stripe Service is running",
  "timestamp": "2025-11-03T..."
}
```

### Probar desde el Navegador

1. Abre: `https://easyorder.mx/planes`
2. Abre DevTools (F12) → Network
3. Haz clic en un botón de "Comprar"
4. Verifica que la request vaya a: `https://stripeservice.easyorder.mx/api/stripe/create-checkout-session`
5. Deberías ser redirigido a Stripe Checkout

## 🔒 Seguridad CORS

El microservicio debe tener configurado en su `.env`:

```bash
ALLOWED_ORIGINS=https://easyorder.mx,https://www.easyorder.mx
```

Esto permite que solo el dominio oficial pueda hacer requests al microservicio.

## 📊 Endpoints del Microservicio

### Base URL: `https://stripeservice.easyorder.mx`

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/stripe/create-checkout-session` | POST | Crear sesión de pago |
| `/api/stripe/webhook` | POST | Recibir webhooks de Stripe |
| `/api/stripe/session/:id` | GET | Obtener info de sesión |

## 🌍 Configuración del Webhook en Stripe

Ya deberías tener configurado en Stripe Dashboard:

1. **URL del Webhook:** `https://stripeservice.easyorder.mx/api/stripe/webhook`
2. **Eventos escuchados:**
   - `checkout.session.completed`
   - `checkout.session.expired`
   - `customer.subscription.created`
   - `customer.subscription.deleted`

## 📦 Despliegue del Frontend

### Opción 1: Si usas Amplify/Vercel/Netlify

Las variables de entorno se configuran automáticamente desde `.env.production`

### Opción 2: Manual

```bash
# Construir para producción
npm run build

# Iniciar en producción
npm start
```

La variable `NEXT_PUBLIC_STRIPE_SERVICE_URL` se embebe en el build.

## ⚠️ Importante

- ✅ El microservicio está en `https://stripeservice.easyorder.mx` (HTTPS)
- ✅ La Secret Key está configurada en el servidor
- ✅ El frontend apunta a la URL de producción
- ⚠️ **Debes reconstruir el frontend** para que tome la nueva variable de entorno

## 🔄 Para Desarrollo Local

Si quieres probar localmente con el microservicio local:

1. Inicia el microservicio local:
   ```bash
   cd "C:\Users\PC\EasyOrder Landing\easyorder-stripe-service"
   npm run dev
   ```

2. Usa `.env.development`:
   ```bash
   npm run dev
   ```

Next.js automáticamente usará `.env.development` en modo desarrollo.

## ✅ Checklist Final

- [x] Microservicio desplegado en `stripeservice.easyorder.mx`
- [x] Secret Key configurada en el microservicio
- [x] Variables de entorno actualizadas en el frontend
- [x] `.env.production` creado
- [x] `.env.development` creado para desarrollo local
- [ ] Frontend reconstruido con `npm run build`
- [ ] Frontend redesplegado
- [ ] Prueba end-to-end de un pago

## 🎉 Estado Actual

✅ **Microservicio:** Corriendo en `https://stripeservice.easyorder.mx`
✅ **Frontend:** Configurado para usar el microservicio de producción
⏳ **Pendiente:** Reconstruir y redesplegar el frontend

---

**Última actualización:** Noviembre 3, 2025
**Dominio del microservicio:** stripeservice.easyorder.mx

