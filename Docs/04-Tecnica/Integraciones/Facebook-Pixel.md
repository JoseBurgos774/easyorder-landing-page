# Integración de Facebook Pixel - EasyOrder

> **Última actualización**: Noviembre 7, 2024
> **Pixel ID**: 1070934041749098
> **Aplica a**: Desarrolladores, Marketing
> **Nivel**: Intermedio

## 📋 Resumen Rápido

Facebook Pixel completamente implementado en EasyOrder con tracking de eventos estándar y personalizados, listo para campañas de marketing en Facebook/Instagram.

## 📖 Tabla de Contenidos

- [¿Qué se Implementó?](#qué-se-implementó)
- [Eventos Implementados](#eventos-implementados)
- [Testing](#testing)
- [Deploy](#deploy)
- [Monitoring](#monitoring)
- [Próximas Fases](#próximas-fases)

---

## ¿Qué se Implementó?

### Archivos Core

- ✅ `src/lib/facebook-pixel.ts` - 15+ funciones de tracking
- ✅ `src/components/FacebookPixel.tsx` - Componente React para Next.js

### Configuración

- ✅ `.env.local` - Variables de entorno (NO subir a Git)
- ✅ `.env.example` - Template de ejemplo

### Integraciones

- ✅ `src/app/layout.tsx` - Facebook Pixel integrado
- ✅ `src/lib/analytics.ts` - Tracking dual (GA4 + Facebook)
- ✅ `src/hooks/useScrollTracking.ts` - Scroll depth tracking
- ✅ `src/components/SeccionContacto.jsx` - Contact form + WhatsApp
- ✅ `src/components/sections/DemoForm.tsx` - Demo form tracking

---

## Eventos Implementados

### Estándar Facebook (5 eventos)

| Evento | Valor | Cuándo |
|--------|-------|--------|
| **PageView** | - | Cada carga de página |
| **Lead** | $100 MXN | Demo form completado |
| **Contact** | $50 MXN | Contact form completado |
| **Contact** | $75 MXN | Click en WhatsApp |
| **ViewContent** | Precio | Vista de plan |

### Eventos Personalizados (10 eventos)

- `DemoFormCompleted` - Con datos completos del lead
- `ContactFormCompleted` - Con info de restaurante
- `WhatsAppClick` - Tracking de contacto directo
- `ScrollDepth` - 25%, 50%, 75%, 100%
- `VideoPlay` - Reproducciones de video
- `FAQClick` - Interacciones con preguntas
- `CTAClick` - Clicks en call-to-actions
- `Navigation` - Cambios de sección
- `TimeOnPage` - Milestones de tiempo (30s, 60s, 120s)
- `PlanSelected` - Selección de plan

---

## Testing

### Verificación Automática

```bash
npm run verify-fb-pixel
```

**Qué verifica:**
- ✅ Todos los archivos existen
- ✅ Variables de entorno configuradas
- ✅ .env.local protegido en .gitignore
- ✅ Integración en layout.tsx correcta
- ✅ Tracking en todos los componentes
- ✅ Documentación completa

### Testing Manual

```bash
# 1. Ejecutar en dev
npm run dev

# 2. Abrir DevTools → Console
# Buscar: ✅ Facebook Pixel inicializado: 1070934041749098

# 3. Probar eventos:
# - Scroll → ScrollDepth
# - Completar demo form → Lead
# - Completar contact form → Contact
# - Click WhatsApp → WhatsAppClick

# 4. Todos los eventos logean: 📊 FB Pixel Event: ...
```

### Testing con Facebook

1. **Pixel Helper** (Chrome Extension)
   - Detecta pixel automáticamente
   - Muestra eventos en tiempo real
   - Indica si hay errores

2. **Test Events** en Facebook
   - Ir a: https://www.facebook.com/events_manager2/test_events
   - Código: `TEST86585` (ya configurado)
   - Ver eventos en tiempo real mientras pruebas

---

## Deploy

### Pre-Deploy

```bash
# Verificar todo está bien
npm run verify-fb-pixel

# Debe mostrar: ✓ TODO CORRECTO
```

### Variables de Entorno en Producción

**Obligatorias:**
```env
NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098
```

**Opcionales (para Conversions API):**
```env
FB_ACCESS_TOKEN=[tu token]
TOKEN_META_DATASET_QUALITY_API=[tu token]
```

---

## Monitoring

### Facebook Events Manager

URL: https://www.facebook.com/events_manager2/list/pixel/1070934041749098

**Métricas clave:**
- **Event Match Quality**: Objetivo >7.0/10
- **Total Events**: Debe incrementar diariamente
- **Event Breakdown**: Distribución por tipo
- **Device Breakdown**: Desktop vs Mobile

### Frecuencia de Revisión

- **Primera hora post-deploy**: Cada 15 min
- **Primeras 24h**: Cada 4-6 horas
- **Primera semana**: Diario
- **Después**: Semanal

---

## Próximas Fases

### ✅ Completadas

- ✅ **Fase 1**: Setup básico del pixel
- ✅ **Fase 2**: Eventos de formularios
- ✅ **Fase 3**: Eventos de engagement

### ⏳ Pendientes

**Fase 4: Conversions API** (Semana 2)
- Server-side tracking
- Event Match Quality >9.0
- Evitar ad blockers
- Deduplicación con browser pixel

**Fase 5: Optimización** (Mes 1)
- Audiencias personalizadas
- Lookalike audiences
- Custom conversions
- Campañas de remarketing

---

## 🔗 Recursos Relacionados

- [Meta Pixel Documentation](https://developers.facebook.com/docs/meta-pixel)
- [Facebook Conversions API](Facebook-Conversions-API.md)
- [Google Analytics](Google-Analytics.md)

---

**📧 Contacto**: admin@easyorder.mx
**🌐 Website**: https://easyorder.mx

