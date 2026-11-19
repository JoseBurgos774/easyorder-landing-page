# Checklist de Deploy - EasyOrder

> **Última actualización**: Noviembre 7, 2024
> **Aplica a**: DevOps, Desarrolladores
> **Nivel**: Intermedio

## 📋 Resumen Rápido

Checklist completo para deployar cambios a producción de manera segura y verificada.

## Pre-Deploy

### 1. Verificación Local

- [ ] Ejecutar tests: `npm test`
- [ ] Ejecutar linter: `npm run lint`
- [ ] Verificar TypeScript: `npm run type-check`
- [ ] Build local exitoso: `npm run build`
- [ ] Testing manual en localhost:3002

### 2. Verificaciones Específicas

**Facebook Pixel:**
- [ ] `npm run verify-fb-pixel`
- [ ] Confirmar sin errores críticos

**Stripe:**
- [ ] Verificar Price IDs actualizados
- [ ] Confirmar STRIPE_SECRET_KEY configurada
- [ ] Testing de checkout funcional

**PWA:**
- [ ] Service Worker registrándose correctamente
- [ ] Manifest.json válido
- [ ] Iconos en todos los tamaños

### 3. Preparar Código

- [ ] Commit de todos los cambios
- [ ] Push a branch de staging/develop
- [ ] Crear Pull Request
- [ ] Code review aprobado
- [ ] Tests CI/CD pasando

---

## Deploy a Staging

### 1. Configurar Variables de Entorno

**En plataforma de hosting (Vercel/Netlify/AWS):**

```env
# General
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://staging.easyorder.mx

# Analytics
NEXT_PUBLIC_GA_ID=G-K7QHW7RJ6S
NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098

# Servicios (servidor; ver Docs/04-Tecnica/Deployment/Variables-Pagos.md)
STRIPE_SERVICE_URL=https://stripe-staging.easyorder.mx
CORE_SERVICE_URL=https://api-staging.easyorder.mx
INTERNAL_MICROSERVICES_SECRET=[secreto compartido con core y auth-service]

# APIs (Opcional)
FB_ACCESS_TOKEN=[tu token]
TOKEN_META_DATASET_QUALITY_API=[tu token]
```

### 2. Deploy

- [ ] Push a branch staging
- [ ] Esperar deploy automático
- [ ] Verificar URL de staging

### 3. Verificación en Staging

- [ ] Sitio carga correctamente
- [ ] Todas las páginas accesibles
- [ ] Formularios funcionando
- [ ] Checkout de Stripe funcional
- [ ] Facebook Pixel cargando (Pixel Helper)
- [ ] PWA instalable
- [ ] Mobile responsive

---

## Deploy a Producción

### 1. Pre-Deploy Producción

- [ ] Todos los tests en staging pasaron ✅
- [ ] Aprobación de stakeholders
- [ ] Backup de base de datos (si aplica)
- [ ] Notificar al equipo del deploy

### 2. Configurar Variables de Entorno en Producción

```env
# General
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://easyorder.mx

# Analytics
NEXT_PUBLIC_GA_ID=G-K7QHW7RJ6S
NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098

# Servicios (servidor; ver Docs/04-Tecnica/Deployment/Variables-Pagos.md)
STRIPE_SERVICE_URL=https://stripe.easyorder.mx
CORE_SERVICE_URL=https://api.easyorder.mx
INTERNAL_MICROSERVICES_SECRET=[secreto compartido con core y auth-service]

# Importante: Remover códigos de test
# NO incluir: TEST86585 u otros test codes
```

### 3. Deploy a Producción

- [ ] Merge a main/production
- [ ] Push origin main
- [ ] Esperar deploy automático
- [ ] Verificar deploy completado

### 4. Verificación Post-Deploy (INMEDIATO)

**⏰ Hacer en los primeros 15 minutos:**

- [ ] https://easyorder.mx carga correctamente
- [ ] Todas las páginas principales accesibles
- [ ] Formularios funcionando
- [ ] Checkout de Stripe funcional
- [ ] Facebook Pixel cargando (verificar con Pixel Helper)
- [ ] Google Analytics recibiendo datos
- [ ] PWA instalable
- [ ] Mobile responsive en dispositivos reales

### 5. Verificación Extendida (Primera hora)

- [ ] Testing de flujos completos de usuario
- [ ] Probar demo form → Lead event
- [ ] Probar contactform → Contact event
- [ ] Verificar eventos en Facebook Events Manager
- [ ] Verificar eventos en Google Analytics
- [ ] Revisar logs de errores (Sentry/LogRocket)
- [ ] Testing en múltiples navegadores
- [ ] Testing en múltiples dispositivos

---

## Post-Deploy (Primeras 24h)

### Monitoreo

- [ ] **Hora 1**: Revisar métricas básicas
- [ ] **Hora 4**: Verificar volumen de tráfico normal
- [ ] **Hora 12**: Revisar tasas de conversión
- [ ] **Hora 24**: Análisis completo

### Métricas a Revisar

**Google Analytics:**
- [ ] Tráfico estable o creciendo
- [ ] Bounce rate normal
- [ ] Conversiones funcionando

**Facebook Events Manager:**
- [ ] Event Match Quality >5.0
- [ ] Total Events incrementando
- [ ] Event Breakdown lógico

**Stripe Dashboard:**
- [ ] Checkout sessions creándose
- [ ] Pagos procesándose
- [ ] Webhooks funcionando

### Troubleshooting

Si algo no funciona:

**1. Sitio no carga**
- [ ] Verificar DNS
- [ ] Verificar certificado SSL
- [ ] Revisar logs de servidor
- [ ] Rollback si es crítico

**2. Funcionalidad rota**
- [ ] Identificar scope del problema
- [ ] Revisar cambios recientes
- [ ] Hotfix o rollback según severidad

**3. Métricas anormales**
- [ ] Comparar con baseline
- [ ] Identificar causa raíz
- [ ] Documentar para futuro

---

## Rollback Plan

Si necesitas revertir el deploy:

### Opción 1: Revert Git

```bash
git revert [commit-hash]
git push origin main
```

### Opción 2: Deploy de Commit Anterior

```bash
git checkout [previous-commit]
git push origin main --force
```

⚠️ **Importante**: Notificar al equipo antes de hacer rollback

---

## 📊 Métricas de Éxito

### Deploy Exitoso Si:

- ✅ Sitio accesible en < 2 minutos post-deploy
- ✅ Cero errores críticos en primera hora
- ✅ Tráfico normal en primeras 4 horas
- ✅ Conversiones funcionando en primeras 24h
- ✅ Event Match Quality >5.0 en 48h

---

## 🔗 Recursos Relacionados

- [Guía de Deploy](Guia-de-Deploy.md)
- [Troubleshooting](Troubleshooting.md)
- [Variables de Entorno](Variables-de-Entorno.md)

---

**📧 Contacto**: admin@easyorder.mx
**🌐 Website**: https://easyorder.mx

