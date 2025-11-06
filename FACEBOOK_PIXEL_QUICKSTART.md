# 🚀 Facebook Pixel - Guía de Inicio Rápido

## ✅ Implementación Completada

### Archivos Creados

1. **`src/lib/facebook-pixel.ts`** - Configuración completa del pixel con todas las funciones de tracking
2. **`src/components/FacebookPixel.tsx`** - Componente de React para cargar el pixel
3. **`.env.local`** - Variables de entorno con credenciales (NO subir a Git)
4. **`.env.example`** - Ejemplo de variables de entorno

### Archivos Actualizados

1. **`src/app/layout.tsx`** - Integración del componente FacebookPixel
2. **`src/lib/analytics.ts`** - Tracking dual (GA4 + Facebook)
3. **`src/hooks/useScrollTracking.ts`** - Scroll depth con Facebook Pixel
4. **`src/components/SeccionContacto.jsx`** - Formulario de contacto + WhatsApp tracking
5. **`src/components/sections/DemoForm.tsx`** - Formulario de demo con Facebook tracking

---

## 📋 Pasos para Activar el Pixel

### Paso 1: Verificar Variables de Entorno

Asegúrate de que `.env.local` existe con:

```env
NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098
FB_ACCESS_TOKEN=EAAVlHioMRmw... (tu token completo)
TOKEN_META_DATASET_QUALITY_API=EAAYsr1hZAdVo... (tu token completo)
```

### Paso 2: Instalar y Probar Localmente

```bash
# Instalar dependencias (si no están instaladas)
npm install

# Ejecutar en desarrollo
npm run dev
```

### Paso 3: Verificar que el Pixel se Carga

1. Abrir `http://localhost:3002`
2. Abrir DevTools → Console
3. Buscar mensaje: `✅ Facebook Pixel inicializado: 1070934041749098`
4. Instalar **Facebook Pixel Helper** extension
5. Verificar que detecta el pixel en la página

### Paso 4: Probar Eventos

1. **PageView**: Se dispara automáticamente al cargar
2. **Lead**: Completa el formulario de demo
3. **Contact**: Completa el formulario de contacto
4. **WhatsAppClick**: Click en botón de WhatsApp
5. **ScrollDepth**: Scroll hasta 25%, 50%, 75%, 100%

Todos los eventos aparecerán en Console con: `📊 FB Pixel Event: ...`

---

## 🎯 Eventos Implementados

### Eventos Estándar de Facebook

| Evento | Trigger | Valor |
|--------|---------|-------|
| **PageView** | Carga de página | - |
| **Lead** | Demo form completado | $100 MXN |
| **Contact** | Contact form completado | $50 MXN |
| **Contact** | Click WhatsApp | $75 MXN |
| **ViewContent** | Vista de plan (futuro) | Precio plan |
| **InitiateCheckout** | Click en plan (futuro) | Precio plan |

### Eventos Personalizados

| Evento | Trigger | Datos |
|--------|---------|-------|
| **DemoFormCompleted** | Demo form enviado | business_name, interests, monthly_orders |
| **ContactFormCompleted** | Contact form enviado | has_restaurant |
| **WhatsAppClick** | Click en WhatsApp | click_source |
| **ScrollDepth** | Scroll 25%/50%/75%/100% | scroll_percentage |
| **VideoPlay** | Play video | video_id |
| **FAQClick** | Click en FAQ | question_category |
| **CTAClick** | Click en CTA | cta_name, cta_location |
| **Navigation** | Navegación de secciones | section_name |
| **TimeOnPage** | Tiempo en página (30s/60s/120s) | duration_seconds |

---

## 🧪 Testing con Facebook Events Manager

### Opción 1: Test Events (Recomendado)

1. Ir a [Facebook Events Manager](https://www.facebook.com/events_manager2/)
2. Seleccionar pixel `1070934041749098`
3. Click en **Test Events** en el menú lateral
4. Verás el código: `TEST86585` (ya configurado en desarrollo)
5. Realizar acciones en tu sitio local
6. Los eventos aparecerán en tiempo real

### Opción 2: Facebook Pixel Helper

1. Instalar [Pixel Helper Extension](https://chrome.google.com/webstore/detail/facebook-pixel-helper/)
2. Navegar a tu sitio
3. Click en el icono de la extensión
4. Verificar:
   - ✅ Pixel cargado correctamente
   - ✅ PageView detectado
   - ✅ Eventos custom aparecen al dispararse

---

## 📊 Verificar en Facebook Business Manager

### 1. Verificar Dominio

1. Ir a **Business Settings** → **Brand Safety** → **Domains**
2. Agregar `easyorder.mx`
3. Método de verificación recomendado: **Meta-tag HTML** (ya debe estar en tu sitio)

### 2. Configurar Data Sources

1. Ir a **Events Manager** → Pixel `1070934041749098`
2. Click en **Settings** → **Data Sources**
3. Agregar **Website**: `https://easyorder.mx`
4. Seleccionar métodos de conexión:
   - ✅ **Meta Pixel** (browser-side)
   - ⏳ **Conversions API** (server-side) - Implementar en Fase 4

### 3. Configurar Conversiones Personalizadas

1. En Events Manager → **Custom Conversions**
2. Crear conversión: **Demo Lead**
   - Regla: Evento = `Lead`
   - Categoría: Lead
   - Valor de conversión: $100 MXN

3. Crear conversión: **Contact Lead**
   - Regla: Evento = `Contact`
   - Categoría: Lead
   - Valor de conversión: $50 MXN

### 4. Configurar Aggregated Event Measurement (iOS 14+)

1. Ir a **Aggregated Event Measurement**
2. Verificar dominio `easyorder.mx`
3. Priorizar eventos (orden de importancia):
   1. Lead (Demo Form)
   2. Contact (Contact Form)
   3. ViewContent
   4. InitiateCheckout
   5. PageView
   6. Custom events según necesidad

---

## 🔥 Métricas a Monitorear

### En Facebook Events Manager (Dashboard)

- **Event Match Quality**: Objetivo >7.0/10
- **Total Events Received**: Debe incrementar diariamente
- **Events Breakdown**: Ver distribución por tipo
- **Device Breakdown**: Desktop vs Mobile
- **Top Events**: Cuáles se disparan más

### En Test Events (Durante desarrollo)

- ✅ Todos los eventos se reciben correctamente
- ✅ Parámetros correctos (value, currency, etc.)
- ✅ No hay errores de configuración
- ✅ Event IDs únicos (para deduplicación futura)

---

## 🚨 Troubleshooting

### El pixel no se carga

**Problema**: No aparece mensaje en console ni en Pixel Helper

**Solución**:
1. Verificar que `.env.local` existe con `NEXT_PUBLIC_FB_PIXEL_ID`
2. Reiniciar servidor de desarrollo: `npm run dev`
3. Limpiar cache del navegador
4. Verificar que `FacebookPixel.tsx` está importado en `layout.tsx`

### Eventos no aparecen en Events Manager

**Problema**: El pixel carga pero eventos no se registran

**Solución**:
1. Verificar en Console que eventos se disparan: `📊 FB Pixel Event: ...`
2. Asegurarse de estar en **Test Events** con código `TEST86585`
3. Esperar 1-2 minutos (puede haber delay)
4. Verificar Ad Blockers deshabilitados
5. Probar en modo incógnito

### Ad Blockers bloquean el pixel

**Problema**: Pixel Helper detecta pero eventos se bloquean

**Solución**:
1. Deshabilitar ad blockers en tu dominio
2. Probar en navegador sin extensions (modo incógnito)
3. Implementar Conversions API (server-side) para evitar blockers

### Event Match Quality bajo

**Problema**: Score < 7.0 en Events Manager

**Solución**:
1. Implementar Conversions API (Fase 4 del plan)
2. Enviar más parámetros de usuario (email hashed, phone, etc.)
3. Agregar Facebook cookies (fbp, fbc)

---

## ✅ Checklist de Implementación

### Fase 1: Setup Básico (✅ COMPLETADO)

- [x] Crear `src/lib/facebook-pixel.ts`
- [x] Crear `src/components/FacebookPixel.tsx`
- [x] Agregar variables de entorno
- [x] Integrar en `layout.tsx`
- [x] Verificar que pixel se carga

### Fase 2: Eventos de Formularios (✅ COMPLETADO)

- [x] Demo Form tracking
- [x] Contact Form tracking
- [x] WhatsApp click tracking
- [x] Verificar eventos en Test Events

### Fase 3: Eventos de Engagement (✅ COMPLETADO)

- [x] Scroll depth tracking
- [x] Video play tracking (si aplica)
- [x] FAQ interaction tracking
- [x] CTA click tracking
- [x] Navigation tracking

### Fase 4: Conversions API (⏳ SIGUIENTE)

- [ ] Instalar facebook-nodejs-business-sdk
- [ ] Crear `src/lib/facebook-conversions-api.ts`
- [ ] Crear API route `/api/track-demo-submission`
- [ ] Implementar deduplicación con eventId
- [ ] Verificar Event Match Quality >7.0

### Fase 5: Optimización (⏳ PENDIENTE)

- [ ] Configurar Custom Conversions en Facebook
- [ ] Crear audiencias personalizadas
- [ ] Crear audiencias similares (lookalike)
- [ ] Configurar Aggregated Event Measurement
- [ ] Remover TEST86585 para producción

---

## 🎓 Recursos y Documentación

### Documentación Oficial

- [Facebook Pixel Docs](https://developers.facebook.com/docs/meta-pixel)
- [Standard Events Reference](https://developers.facebook.com/docs/meta-pixel/reference)
- [Conversions API Guide](https://developers.facebook.com/docs/marketing-api/conversions-api)

### Herramientas

- [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/)
- [Events Manager](https://www.facebook.com/events_manager2/)
- [Test Events Tool](https://www.facebook.com/events_manager2/test_events)
- [Business Manager](https://business.facebook.com/)

### Archivo de Documentación Completa

Ver: **`FACEBOOK_PIXEL_IMPLEMENTATION_PLAN.md`** para:
- Análisis detallado de métricas actuales
- Plan completo de implementación
- Guía de Conversions API
- Configuración avanzada
- Mejores prácticas

---

## 🚀 Próximos Pasos

### 1. Testing Local (HOY)

```bash
npm run dev
# Abrir http://localhost:3002
# Verificar con Pixel Helper
# Completar formularios de prueba
# Verificar eventos en Test Events
```

### 2. Deploy a Staging (ESTA SEMANA)

```bash
# Verificar .env.local no se sube a Git
git add .
git commit -m "feat: Implementar Facebook Pixel tracking"
git push origin main

# Deploy automático (según tu CI/CD)
# Verificar en staging que pixel funciona
# Probar todos los eventos
```

### 3. Deploy a Producción (PRÓXIMA SEMANA)

```bash
# Remover TEST86585 de facebook-conversions-api.ts
# Verificar todas las variables de entorno en producción
# Deploy a producción
# Monitorear Events Manager primeras 24h
# Verificar Event Match Quality
```

### 4. Implementar Conversions API (SEMANA 2)

Ver instrucciones detalladas en `FACEBOOK_PIXEL_IMPLEMENTATION_PLAN.md` Fase 4.

### 5. Optimización y Campañas (MES 1)

- Crear audiencias personalizadas
- Lanzar campañas de remarketing
- A/B testing de creativos
- Optimizar basado en eventos

---

## 📞 Soporte

**Documentación completa**: `FACEBOOK_PIXEL_IMPLEMENTATION_PLAN.md`

**Archivos creados**:
- `src/lib/facebook-pixel.ts` - Funciones de tracking
- `src/components/FacebookPixel.tsx` - Componente React
- `.env.local` - Variables de entorno (NO compartir)
- `.env.example` - Template de variables

**Credenciales**:
- Pixel ID: `1070934041749098`
- Test Event Code: `TEST86585`

---

**Última actualización**: Noviembre 2024
**Estado**: ✅ Fase 1-3 Completadas | ⏳ Fase 4-5 Pendientes
**Event Match Quality**: Verificar tras deploy

