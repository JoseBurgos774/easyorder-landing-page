# 🚀 Checklist de Deploy - Facebook Pixel

## Pre-Deploy

### 1. Verificación Local

- [ ] Ejecutar script de verificación:
  ```bash
  node scripts/verify-facebook-pixel.js
  ```

- [ ] Confirmar que no hay errores críticos
- [ ] Revisar advertencias y decidir si son críticas

### 2. Testing Local

- [ ] Ejecutar servidor de desarrollo:
  ```bash
  npm run dev
  ```

- [ ] Abrir http://localhost:3002
- [ ] Abrir DevTools → Console
- [ ] Verificar mensaje: `✅ Facebook Pixel inicializado: 1070934041749098`

### 3. Verificación con Pixel Helper

- [ ] Instalar [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/)
- [ ] Navegar a http://localhost:3002
- [ ] Click en extensión Pixel Helper
- [ ] Verificar:
  - [ ] Pixel detectado ✅
  - [ ] ID correcto: 1070934041749098
  - [ ] PageView fired
  - [ ] No hay errores (ícono verde)

### 4. Probar Eventos

- [ ] **PageView**: Refrescar página → Verificar en Pixel Helper
- [ ] **ScrollDepth**: Scroll 25%, 50%, 75%, 100% → Verificar en Console
- [ ] **Lead**: Completar Demo Form → Verificar evento en Console
- [ ] **Contact**: Completar Contact Form → Verificar evento en Console
- [ ] **WhatsAppClick**: Click botón WhatsApp → Verificar evento en Console

### 5. Verificar en Facebook Test Events

- [ ] Ir a [Facebook Events Manager](https://www.facebook.com/events_manager2/)
- [ ] Seleccionar Pixel ID: 1070934041749098
- [ ] Click en **Test Events** (menú lateral)
- [ ] Código de prueba: **TEST86585** (ya configurado)
- [ ] Realizar eventos en el sitio local
- [ ] Verificar que aparecen en Test Events
- [ ] Revisar parámetros enviados (value, currency, etc.)

---

## Deploy a Staging

### 1. Preparar Código

- [ ] Commit de todos los cambios:
  ```bash
  git status
  git add .
  git commit -m "feat: Implementar Facebook Pixel tracking completo"
  ```

- [ ] Verificar que .env.local NO se va a subir:
  ```bash
  git status --ignored
  # .env.local debe aparecer en ignored
  ```

### 2. Configurar Variables de Entorno en Staging

**Importante**: Configurar en tu plataforma de hosting (Vercel/Netlify/AWS/etc.)

- [ ] `NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098`
- [ ] `FB_ACCESS_TOKEN=[tu token]` (opcional en Fase 1-3)
- [ ] `TOKEN_META_DATASET_QUALITY_API=[tu token]` (opcional)

### 3. Deploy

- [ ] Push a branch de staging:
  ```bash
  git push origin staging
  ```

- [ ] Esperar a que el deploy se complete
- [ ] Verificar URL de staging

### 4. Verificación en Staging

- [ ] Abrir URL de staging en navegador
- [ ] Verificar con Pixel Helper que el pixel se carga
- [ ] Revisar Console para mensajes del pixel
- [ ] Probar todos los eventos:
  - [ ] PageView
  - [ ] ScrollDepth
  - [ ] Lead (Demo Form)
  - [ ] Contact (Contact Form)
  - [ ] WhatsAppClick

### 5. Verificar en Facebook Events Manager

- [ ] Ir a Events Manager → Test Events
- [ ] Realizar eventos en staging
- [ ] Verificar que aparecen correctamente
- [ ] Revisar Event Match Quality (si ya hay datos)

---

## Deploy a Producción

### 1. Pre-Deploy Producción

- [ ] Todos los tests en staging pasaron ✅
- [ ] Pixel Helper muestra pixel correcto en staging ✅
- [ ] Test Events funcionando correctamente ✅
- [ ] **IMPORTANTE**: Remover código de prueba si es necesario

  En `src/lib/facebook-conversions-api.ts` (si lo implementaste):
  ```typescript
  // REMOVER esta línea en producción:
  .setTestEventCode('TEST86585')
  ```

### 2. Configurar Variables de Entorno en Producción

- [ ] `NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098`
- [ ] `FB_ACCESS_TOKEN=[tu token]` (si usas Conversions API)
- [ ] `TOKEN_META_DATASET_QUALITY_API=[tu token]` (si lo usas)
- [ ] Otras variables necesarias (GA_ID, etc.)

### 3. Deploy a Producción

- [ ] Merge a main/production:
  ```bash
  git checkout main
  git merge staging
  git push origin main
  ```

- [ ] Esperar deploy automático
- [ ] Verificar que deploy se completó exitosamente

### 4. Verificación Post-Deploy (INMEDIATO)

**⏰ Hacer en los primeros 15 minutos:**

- [ ] Abrir https://easyorder.mx
- [ ] Verificar con Pixel Helper:
  - [ ] Pixel detectado ✅
  - [ ] ID correcto
  - [ ] PageView fired
  - [ ] No hay errores

- [ ] Verificar Console:
  - [ ] Mensaje de inicialización del pixel
  - [ ] Eventos se disparan correctamente

- [ ] Probar eventos críticos:
  - [ ] Demo Form → Lead event
  - [ ] Contact Form → Contact event
  - [ ] WhatsApp → WhatsAppClick event

### 5. Verificación en Facebook Events Manager

- [ ] Ir a [Events Manager](https://www.facebook.com/events_manager2/)
- [ ] Seleccionar Pixel 1070934041749098
- [ ] Ver sección **Events** (no Test Events)
- [ ] Filtrar últimas 24h
- [ ] Verificar que eventos de producción aparecen
- [ ] Revisar parámetros

---

## Post-Deploy (Primeras 24h)

### Monitoreo

- [ ] **Hora 1**: Revisar que eventos fluyen correctamente
- [ ] **Hora 4**: Verificar volumen de eventos es normal
- [ ] **Hora 12**: Revisar Event Match Quality
- [ ] **Hora 24**: Análisis completo

### Métricas a Revisar

En Facebook Events Manager:

- [ ] **Event Match Quality**: Debe ser >5.0 (objetivo >7.0)
  - Si es bajo, considerar implementar Conversions API

- [ ] **Total Events**: Debe incrementar consistentemente
  - Comparar con tráfico de Google Analytics

- [ ] **Event Breakdown**: Distribución lógica
  - PageView (mayoría)
  - ScrollDepth (muchos)
  - Lead, Contact (menos, pero presentes)

- [ ] **Device Breakdown**: Desktop vs Mobile
  - Debe reflejar tu tráfico típico

- [ ] **No hay errores**: Pixel Helper no muestra warnings

### Troubleshooting

Si algo no funciona:

1. **Pixel no se carga**
   - [ ] Verificar variables de entorno en producción
   - [ ] Revisar Console para errores JavaScript
   - [ ] Verificar que build de Next.js incluyó el código
   - [ ] Probar en modo incógnito

2. **Eventos no aparecen en Events Manager**
   - [ ] Verificar que saliste de Test Events
   - [ ] Esperar 5-10 minutos (puede haber delay)
   - [ ] Verificar en Console que eventos se disparan
   - [ ] Revisar ad blockers (pueden bloquear)

3. **Event Match Quality bajo**
   - [ ] Normal en primeras 24-48h
   - [ ] Implementar Conversions API mejorará esto
   - [ ] Enviar más parámetros de usuario (email hashed, etc.)

---

## Configuración de Facebook Business Manager

### 1. Verificar Dominio

- [ ] Ir a **Business Settings** → **Brand Safety** → **Domains**
- [ ] Click **Add** → Agregar `easyorder.mx`
- [ ] Método: **Meta-tag HTML** (debería detectarlo automáticamente)
- [ ] Click **Verify Domain**
- [ ] Esperar confirmación ✅

### 2. Configurar Data Sources

- [ ] Ir a **Events Manager** → Pixel 1070934041749098
- [ ] Click **Settings** → **Data Sources**
- [ ] Click **Add Platform**
- [ ] Seleccionar **Website**
- [ ] URL: `https://easyorder.mx`
- [ ] Métodos de tracking:
  - [x] **Meta Pixel** (browser-side)
  - [ ] **Conversions API** (implementar después)

### 3. Crear Custom Conversions

- [ ] En Events Manager → **Custom Conversions** → **Create Custom Conversion**

**Conversión 1: Demo Lead**
- Nombre: Demo Lead - EasyOrder
- Data Source: Pixel 1070934041749098
- Conversion Event: Lead
- Rules: URL contains `demo` OR Event parameter `content_name` = "Demo Form Submission"
- Category: Lead
- Value: 100 MXN
- Click **Create**

**Conversión 2: Contact Lead**
- Nombre: Contact Lead - EasyOrder
- Data Source: Pixel 1070934041749098
- Conversion Event: Contact
- Category: Lead
- Value: 50 MXN
- Click **Create**

**Conversión 3: WhatsApp Lead**
- Nombre: WhatsApp Contact - EasyOrder
- Data Source: Pixel 1070934041749098
- Conversion Event: Custom Event → WhatsAppClick
- Category: Lead
- Value: 75 MXN
- Click **Create**

### 4. Configurar Aggregated Event Measurement (iOS 14+)

- [ ] Ir a **Events Manager** → **Aggregated Event Measurement**
- [ ] Click **Configure Web Events**
- [ ] Seleccionar dominio: `easyorder.mx`
- [ ] Priorizar eventos (máximo 8, orden de importancia):
  1. Lead (Demo Form)
  2. Contact (Contact Form)
  3. ViewContent
  4. InitiateCheckout
  5. WhatsAppClick
  6. PageView
  7. (reservar para futuro)
  8. (reservar para futuro)
- [ ] Click **Submit**

### 5. Crear Audiencias Personalizadas (Remarketing)

- [ ] Ir a **Audiences** → **Create Audience** → **Custom Audience**

**Audiencia 1: Website Visitors (180 días)**
- Source: Website
- Events: All website visitors
- Retention: 180 days
- Name: "Website Visitors - EasyOrder (180d)"

**Audiencia 2: Pricing Page Visitors (30 días)**
- Source: Website
- Events: People who visited specific web pages
- URL contains: `/planes` or `/pricing`
- Retention: 30 days
- Name: "Pricing Page Viewers - EasyOrder (30d)"

**Audiencia 3: Demo Form Starters - No Completers (14 días)**
- Source: Website
- Include: PageView where URL contains `/demo`
- Exclude: Lead event
- Retention: 14 days
- Name: "Demo Form Abandoners - EasyOrder (14d)"

**Audiencia 4: Demo Leads (7 días)**
- Source: Website
- Events: Lead event
- Retention: 7 days
- Name: "Demo Leads - EasyOrder (7d)"

**Audiencia 5: Engaged Users (30 días)**
- Source: Website
- Events: ScrollDepth custom event where scroll_percentage >= 75
- Retention: 30 days
- Name: "Engaged Users - EasyOrder (30d)"

---

## Semana 1 Post-Deploy

### Lunes

- [ ] Revisar métricas del fin de semana
- [ ] Comparar eventos Facebook vs GA4
- [ ] Verificar Event Match Quality
- [ ] Documentar cualquier issue

### Miércoles

- [ ] Revisar audiencias (si ya tienen >100 usuarios)
- [ ] Analizar Event Breakdown
- [ ] Identificar eventos más comunes
- [ ] Optimizar si es necesario

### Viernes

- [ ] Análisis semanal completo
- [ ] Preparar reporte:
  - Total de eventos
  - Event Match Quality
  - Device breakdown
  - Top events
  - Issues encontrados
- [ ] Decidir si proceder con Conversions API

---

## Siguiente Fase: Conversions API

**Cuándo implementar:**
- ✅ Si Event Match Quality < 7.0 después de 1 semana
- ✅ Si planeas campañas grandes (>$5,000 MXN/mes)
- ✅ Si muchos usuarios usan ad blockers
- ⏳ Puede esperar si todo funciona bien en Fase 1-3

**Beneficios:**
- Mejora Event Match Quality a >9.0
- Evita ad blockers (100% de eventos capturados)
- Mejor atribución
- Más datos para optimización

**Estimado de implementación:** 6-8 horas

Ver: `FACEBOOK_PIXEL_IMPLEMENTATION_PLAN.md` Fase 4 para instrucciones completas.

---

## 🎉 Checklist Completado

Una vez que todos los checkboxes estén marcados:

- ✅ Pixel implementado y funcionando
- ✅ Eventos trackeándose correctamente
- ✅ Configuración en Facebook completa
- ✅ Audiencias creadas
- ✅ Monitoreo en marcha

**¡Listo para lanzar campañas! 🚀**

---

**Nota**: Este checklist es una guía. Adapta según tus necesidades específicas.

**Soporte**: Ver documentación completa en:
- `FACEBOOK_PIXEL_IMPLEMENTATION_PLAN.md`
- `FACEBOOK_PIXEL_QUICKSTART.md`
- `IMPLEMENTACION_PIXEL_RESUMEN.md`

