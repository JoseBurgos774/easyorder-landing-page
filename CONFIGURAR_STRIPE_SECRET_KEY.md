# Configuración de Stripe Secret Key

## ⚠️ IMPORTANTE: Debes configurar tu Secret Key

Para que la integración de Stripe funcione correctamente, necesitas obtener tu **Secret Key** del Dashboard de Stripe y agregarla al archivo `.env.local`.

## Pasos para Configurar

### 1. Obtén tu Secret Key de Stripe

1. Ve a https://dashboard.stripe.com/apikeys
2. En la sección **"Secret key"**, haz clic en **"Reveal live key"** (o usa la de prueba para testing)
3. **Copia la clave** (comienza con `sk_live_` o `sk_test_`)

### 2. Agrega la Secret Key al archivo .env.local

Abre el archivo `.env.local` en la raíz del proyecto y reemplaza:

```bash
STRIPE_SECRET_KEY=sk_live_REEMPLAZAR_CON_TU_SECRET_KEY
```

Con tu clave real:

```bash
STRIPE_SECRET_KEY=sk_live_51R9WDNRsSdsyUtxL...
```

### 3. Reinicia el Servidor de Desarrollo

Después de agregar la Secret Key, **DEBES REINICIAR** el servidor de desarrollo:

```bash
# Detén el servidor (Ctrl+C)
# Luego inicia de nuevo:
npm run dev
```

## 🔒 Seguridad

- ✅ **NUNCA** compartas tu Secret Key públicamente
- ✅ **NUNCA** la subas a GitHub o repositorios públicos
- ✅ La Secret Key solo debe usarse en el servidor (API Routes)
- ✅ El archivo `.env.local` está en `.gitignore` y no se sube a git

## 🧪 Modo de Prueba vs Producción

### Modo de Prueba (Testing)
- Secret Key: `sk_test_...`
- Publishable Key: `pk_test_...`
- Los pagos no son reales
- Puedes usar tarjetas de prueba

### Modo de Producción (Live)
- Secret Key: `sk_live_...`
- Publishable Key: `pk_live_...`
- Los pagos son reales
- Usa las mismas claves en ambos archivos:
  - Secret Key en `.env.local`
  - Publishable Key en `src/lib/stripe.ts`

## ✅ Verificación

Después de configurar la Secret Key, puedes verificar que todo funciona:

1. Inicia el servidor: `npm run dev`
2. Ve a la página de planes: http://localhost:3002/planes
3. Intenta hacer clic en un botón de compra
4. Deberías ser redirigido a la página de pago de Stripe

## 🐛 Solución de Problemas

### Error: "STRIPE_SECRET_KEY is not defined"
- Verifica que el archivo `.env.local` existe en la raíz del proyecto
- Verifica que la clave está correctamente escrita sin espacios extra
- **Reinicia el servidor** después de agregar la clave

### Error: "Invalid API Key provided"
- Verifica que copiaste la clave completa
- Verifica que no hay espacios al inicio o final
- Verifica que estás usando la clave correcta (live vs test)

### Error: "The Checkout client-only integration is not enabled"
- Este error ya no debería aparecer porque ahora usamos Checkout Sessions con backend
- Si persiste, verifica que el archivo `src/app/api/create-checkout-session/route.ts` existe

## 📚 Recursos

- [Documentación de Stripe API Keys](https://stripe.com/docs/keys)
- [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
- [Documentación de Checkout Sessions](https://stripe.com/docs/payments/checkout)

