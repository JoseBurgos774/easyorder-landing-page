# Setup PWA - EasyOrder

> **Última actualización**: Noviembre 7, 2024
> **Aplica a**: Desarrolladores
> **Nivel**: Intermedio

## 📋 Resumen Rápido

Sistema PWA personalizado que permite control total del popup de instalación, navegación nativa entre subdominios, atajos rápidos, funcionamiento offline y actualizaciones automáticas.

## 🎯 Características Principales

1. ✅ **Control total del popup de instalación** - Diseño propio, timing personalizado
2. ✅ **Navegación nativa entre subdominios** - admin.easyorder.mx, cocina.easyorder.mx, mesero.easyorder.mx
3. ✅ **Atajos rápidos** - Acceso directo a módulos desde el ícono de la app
4. ✅ **Funcionamiento offline** - Service Worker con estrategia Network-First
5. ✅ **Actualizaciones automáticas** - Detección y notificación de nuevas versiones

## 📂 Archivos Creados

```
src/
├── hooks/
│   └── useInstallPrompt.ts         # Hook para manejar beforeinstallprompt
├── components/
│   └── shared/
│       ├── PWAInstallBanner.tsx    # Banner personalizado de instalación
│       └── PWARegister.tsx         # Registro del Service Worker
└── app/
    └── layout.tsx                  # Integración de componentes PWA

public/
├── sw.js                           # Service Worker
└── manifest.json                   # Configuración PWA mejorada
```

## 🔧 Componentes del Sistema

### 1. Hook: `useInstallPrompt.ts`

Captura y controla el evento `beforeinstallprompt` del navegador.

**Funciones principales:**
- `isInstallable` - Detecta si la app es instalable
- `isInstalled` - Detecta si ya está instalada como PWA
- `promptInstall()` - Muestra el prompt de instalación nativo
- `dismissPrompt()` - Oculta el banner y guarda la preferencia

### 2. Service Worker: `sw.js`

**Estrategia de cache:** Network-First con fallback a Cache

**Archivos pre-cacheados:**
- `/` - Página principal
- `/favicon.png`
- `/icon-192.png`, `/icon-512.png`
- `/apple-touch-icon.png`
- `/manifest.json`

**Dominios permitidos:**
- https://easyorder.mx
- https://www.easyorder.mx
- https://admin.easyorder.mx
- https://cocina.easyorder.mx
- https://mesero.easyorder.mx
- https://demo.easyorder.mx

### 3. Manifest: `manifest.json`

**Características añadidas:**

#### Scope Extensions
Permite navegación nativa a subdominios:
```json
"scope_extensions": [
  { "origin": "https://admin.easyorder.mx" },
  { "origin": "https://cocina.easyorder.mx" },
  { "origin": "https://mesero.easyorder.mx" }
]
```

#### Shortcuts
Menú de acceso rápido:
```json
"shortcuts": [
  {
    "name": "Panel Admin",
    "url": "https://admin.easyorder.mx"
  },
  {
    "name": "Cocina",
    "url": "https://cocina.easyorder.mx"
  }
]
```

## 🧪 Testing

### Testing Local

**Desarrollo:**
```bash
npm run dev
```
⚠️ Service Worker NO se activa en desarrollo

**Build de producción local:**
```bash
npm run build
npm start
```
✅ Service Worker se activa
✅ PWA funcional completa

### Testing en Navegadores

**Chrome DevTools:**
1. Abrir DevTools → Application
2. Service Workers → Ver estado
3. Manifest → Verificar configuración
4. Storage → Ver caches

## 🚀 Deployment

### Checklist de Producción:

- [ ] Service Worker registrado en `layout.tsx` ✅
- [ ] `manifest.json` apunta a subdominios correctos
- [ ] Iconos 192x192 y 512x512 existen
- [ ] `sw.js` en carpeta `public/`
- [ ] HTTPS activado (requerido para PWA)
- [ ] Verificar en Lighthouse (score > 90)

### Variables de Entorno:

Ninguna requerida. El sistema detecta automáticamente:
- `NODE_ENV === 'production'` → Activa Service Worker
- `NODE_ENV === 'development'` → Desactiva Service Worker

## 🔍 Debugging

### Service Worker no se registra:

1. Verificar consola: `[PWA] Service Worker registered successfully`
2. Si no aparece:
   - Verificar que estés en producción
   - Verificar que HTTPS esté activo
   - Limpiar cache: DevTools → Application → Clear storage

### Banner no aparece:

1. Verificar consola: `PWA: beforeinstallprompt event captured`
2. Si no aparece:
   - Verificar que el sitio cumpla criterios de instalabilidad
   - Verificar que no esté ya instalada
   - Limpiar localStorage: `localStorage.removeItem('pwa_dismissed')`

## 📚 Recursos

- [Web.dev - PWA](https://web.dev/progressive-web-apps/)
- [MDN - Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://web.dev/add-manifest/)

---

**📧 Contacto**: admin@easyorder.mx
**🌐 Website**: https://easyorder.mx

