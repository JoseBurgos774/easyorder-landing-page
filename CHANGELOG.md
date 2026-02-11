# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

## [1.2.1] - 2026-02-11

### 📞 Actualización de Contacto

#### Número de WhatsApp Actualizado
- **Número anterior**: `+52 667 272 9900`
- **Número nuevo**: `+52 667 272 9302`
- Actualizado en 47 archivos de documentación (.mdx y .md)

#### Email Estandarizado
- Unificado email de contacto a `admin@easyorder.mx` en toda la documentación
- Corregido `hola@easyorder.mx` → `admin@easyorder.mx` en archivos de guías

#### Archivos Actualizados
- Documentación en `src/content/docs/` (18 archivos .mdx)
- Documentación en `Docs/` (29 archivos .md)
- Incluye guías de usuario (Admin, Mesero, Cocina)
- Documentación de producto (Overview, Planes)
- Sección de soporte (FAQ, Contacto)

---

## [1.2.0] - 2026-02-11

### 🚀 Nuevas Funcionalidades

#### Página de Funciones (`/funciones`)
- Nueva página con todas las funcionalidades del producto organizadas por categorías
- 13 módulos distribuidos en 3 categorías:
  - **Operaciones del Día a Día**: POS, Mesas, KDS, Cortes de Caja, Pagos
  - **Gestión del Negocio**: Menú Digital, Inventario, Personal, Multi-sucursal, Reportes
  - **Canales y Automatización**: WhatsApp Bot, QR Codes, Integraciones Delivery
- Diseño interactivo con expansión de características por módulo

### 🔄 Cambios en Navegación

#### Menú Principal Actualizado
- ✅ Agregado: **Funciones** → `/funciones`
- ✅ Agregado: **Centro de Capacitación** → `/capacitacion`
- ❌ Eliminado: "Casos de Éxito"
- 🔄 Renombrado: `/planes` → `/precios`

#### Footer Actualizado
- Reemplazado enlace "Demo" por "Funciones"
- Enlace "Contacto" ahora redirige a WhatsApp

### 📱 Migración PLG (Product-Led Growth)

#### CTAs Actualizados
- Todos los botones "Solicitar Demo" ahora abren el modal de registro (AuthModal)
- Botones de contacto redirigen a WhatsApp (`wa.me/6672729302`)

#### Archivos Modificados
- `Navbar.tsx` - Nuevos items de navegación
- `Footer.tsx` - Enlaces actualizados
- `Pricing.tsx` - CTAs a PLG + WhatsApp
- `PricingPLG.tsx` - WhatsApp para Enterprise
- `precios/page.tsx` - PLG + WhatsApp
- `capacitacion/page.tsx` - CTAs PLG + WhatsApp
- `centro-de-ayuda/page.tsx` - Botón WhatsApp
- `FAQ.tsx` - Botón WhatsApp
- `Integrations.tsx` - WhatsApp para votar integraciones
- `politica-privacidad/page.tsx` - CTA WhatsApp
- `terminos-condiciones/page.tsx` - CTA WhatsApp
- `RecursosAdicionales.tsx` - Número y botón WhatsApp
- `SeccionContacto.jsx` - Número WhatsApp actualizado
- `SeccionCaracteristicas.jsx` - Número WhatsApp actualizado

### 📞 Contacto Unificado

#### Número de WhatsApp
- **Nuevo número**: `+52 1 667 272 9302`
- **Link**: `wa.me/6672729302`

#### Referencias Eliminadas
- `mailto:ventas@easyorder.mx` → WhatsApp
- `mailto:integraciones@easyorder.mx` → WhatsApp
- `55-1234-5678` → `+52 1 667 272 9302`
- `5216671303311` → `6672729302`

### 🗺️ SEO y Sitemap

- Eliminada ruta `/demo` del sitemap
- Agregada ruta `/funciones` al sitemap
- Actualizada ruta `/planes` → `/precios` en sitemap
- Metadata SEO actualizada para `/precios`

### 🐛 Correcciones

- Eliminado duplicado de "Precios" en Footer
- Corregidos imports en `ProblemSolution.tsx`

---

## [1.1.0] - 2026-02-10

### Migración de Landing Page
- `/landing2` migrado a `/` como página principal
- Página original movida a `/deprecated`
- Componentes PLG movidos a `components/landing/`

---

## [1.0.0] - 2026-02-01

### Lanzamiento Inicial
- Landing page con Hero, Features, Pricing, FAQ
- Sistema de demo interactivo
- Integración con Stripe para pagos
- Centro de Ayuda con FAQs
- Centro de Capacitación con tutoriales
