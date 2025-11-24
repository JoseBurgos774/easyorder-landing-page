# 📱 Sistema PWA Personalizado - EasyOrder

## 🎯 Descripción General

EasyOrder ahora cuenta con un **sistema PWA (Progressive Web App) completamente personalizado** que permite:

1. ✅ **Control total del popup de instalación** - Diseño propio, timing personalizado
2. ✅ **Navegación nativa entre subdominios** - admin.easyorder.mx, cocina.easyorder.mx, mesero.easyorder.mx
3. ✅ **Atajos rápidos** - Acceso directo a módulos desde el ícono de la app
4. ✅ **Funcionamiento offline** - Service Worker con estrategia Network-First
5. ✅ **Actualizaciones automáticas** - Detección y notificación de nuevas versiones

---

## 🏗️ Arquitectura del Sistema

### 📂 Archivos Creados/Modificados

```
src/
├── hooks/
│   └── useInstallPrompt.ts         # Hook para manejar el evento beforeinstallprompt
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

---

## 🔧 Componentes del Sistema

### 1. **Hook: `useInstallPrompt.ts`**

**Propósito:** Capturar y controlar el evento `beforeinstallprompt` del navegador.

**Funciones principales:**
- `isInstallable` - Detecta si la app es instalable
- `isInstalled` - Detecta si ya está instalada como PWA
- `promptInstall()` - Muestra el prompt de instalación nativo
- `dismissPrompt()` - Oculta el banner y guarda la preferencia del usuario

**Ejemplo de uso:**
```typescript
const { isInstallable, promptInstall, dismissPrompt } = useInstallPrompt()

// Mostrar botón solo si es instalable
{isInstallable && (
  <button onClick={promptInstall}>
    Instalar App
  </button>
)}
```

**Características:**
- ✅ Detecta modo standalone (ya instalada)
- ✅ Compatible con iOS
- ✅ Respeta preferencias del usuario (no molesta por 7 días si rechaza)
- ✅ Tracking en Google Analytics

---

### 2. **Componente: `PWAInstallBanner.tsx`**

**Propósito:** Banner visual personalizado para promover la instalación.

**Estrategia de visualización:**
- 📱 **Móvil:** Banner inferior (bottom) con animación de slide-up
- 💻 **Desktop:** Card flotante superior derecha (top-right)
- ⏱️ **Timing:** Aparece después de:
  - 10 segundos de navegación, O
  - 30% de scroll en la página

**Características especiales:**
- ✅ Diseño responsive (diferente en móvil/desktop)
- ✅ Detección de iOS para mostrar instrucciones manuales
- ✅ Animaciones con Framer Motion
- ✅ Botón de cerrar con persistencia en localStorage
- ✅ Lista de beneficios de instalación

---

### 3. **Componente: `PWARegister.tsx`**

**Propósito:** Registrar el Service Worker automáticamente.

**Funcionalidades:**
- ✅ Solo se activa en producción
- ✅ Registro automático al cargar la página
- ✅ Detección de actualizaciones cada hora
- ✅ Notificación al usuario cuando hay nueva versión
- ✅ Recarga automática tras actualización

**Flujo de actualización:**
```
Nueva versión detectada →
Mostrar confirmación al usuario →
Usuario acepta →
Activar nuevo SW →
Recargar página
```

---

### 4. **Service Worker: `sw.js`**

**Propósito:** Cacheo inteligente y funcionamiento offline.

**Estrategia de cache:** Network-First con fallback a Cache
```
Intentar red →
  Si éxito: cachear y retornar
  Si fallo: buscar en cache →
    Si existe: retornar cache
    Si no existe: retornar offline message
```

**Archivos pre-cacheados:**
- `/` - Página principal
- `/favicon.png`
- `/icon-192.png`, `/icon-512.png`
- `/apple-touch-icon.png`
- `/manifest.json`

**Dominios permitidos:**
```javascript
const ALLOWED_ORIGINS = [
  'https://easyorder.mx',
  'https://www.easyorder.mx',
  'https://admin.easyorder.mx',
  'https://cocina.easyorder.mx',
  'https://mesero.easyorder.mx',
  'https://demo.easyorder.mx',
]
```

**Capacidades:**
- ✅ Cache de recursos estáticos
- ✅ Cache runtime de API calls
- ✅ Funcionalidad offline básica
- ✅ Limpieza automática de caches antiguos
- ✅ Soporte para notificaciones push (preparado para futuro)

---

### 5. **Manifest: `manifest.json` (Mejorado)**

**Nuevas características añadidas:**

#### **a) Scope Extensions**
Permite que la PWA navegue nativamente a subdominios:
```json
"scope_extensions": [
  { "origin": "https://admin.easyorder.mx" },
  { "origin": "https://cocina.easyorder.mx" },
  { "origin": "https://mesero.easyorder.mx" },
  { "origin": "https://demo.easyorder.mx" }
]
```

**Beneficio:** Los usuarios pueden navegar entre módulos sin salir de la PWA.

#### **b) Shortcuts (Atajos rápidos)**
Menú de acceso rápido al presionar largo el ícono:
```json
"shortcuts": [
  {
    "name": "Panel Admin",
    "url": "https://admin.easyorder.mx",
    "icons": [{ "src": "/icon-192.png", "sizes": "192x192" }]
  },
  {
    "name": "Cocina",
    "url": "https://cocina.easyorder.mx"
  },
  {
    "name": "Mesero",
    "url": "https://mesero.easyorder.mx"
  }
]
```

**Beneficio:** Acceso directo a módulos específicos desde la pantalla de inicio.

#### **c) Related Applications**
Declara apps relacionadas para cross-promotion:
```json
"related_applications": [
  {
    "platform": "webapp",
    "url": "https://admin.easyorder.mx/manifest.json"
  }
]
```

#### **d) Protocol Handlers**
Permite abrir la app con URLs personalizadas:
```json
"protocol_handlers": [
  {
    "protocol": "web+easyorder",
    "url": "/?action=%s"
  }
]
```

**Ejemplo de uso:** `web+easyorder://order/123` abre la app en el pedido 123.

#### **e) Launch Handler**
Controla cómo se abre la app:
```json
"launch_handler": {
  "client_mode": "navigate-existing"
}
```

**Beneficio:** Al hacer click en un enlace, navega en la ventana existente en vez de abrir nueva.

---

## 📊 Flujo de Usuario

### Primera Visita:
```
Usuario entra a easyorder.mx →
Service Worker se registra →
Manifest se carga →
Usuario navega por el sitio →
(Después de 10s o 30% scroll) →
Banner de instalación aparece →
Usuario decide:
  ├─ Instalar → PWA se instala → Banner desaparece
  ├─ Cerrar → Banner se oculta por 7 días
  └─ Ignorar → Banner sigue visible
```

### Visitas Posteriores (Ya instalada):
```
Usuario abre PWA desde ícono →
Service Worker activo →
Contenido se carga (cache o red) →
Verificación de actualizaciones →
Si hay actualización:
  Notificar al usuario →
  Usuario acepta →
  Recargar con nueva versión
```

### Navegación entre subdominios:
```
Usuario en easyorder.mx (PWA) →
Click en "Admin Panel" →
Navega a admin.easyorder.mx →
Permanece en PWA (sin abrir navegador) →
Experiencia nativa continua
```

---

## 🎨 Personalización del Banner

### Timing
Editar en `PWAInstallBanner.tsx`:
```typescript
// Tiempo de espera
timeTimer = setTimeout(() => {
  setShowBanner(true)
}, 10000) // Cambiar 10000 a los milisegundos deseados

// Porcentaje de scroll
if (scrollPercentage > 30) // Cambiar 30 al % deseado
```

### Diseño
- **Móvil:** Clase `md:hidden` (línea 76)
- **Desktop:** Clase `hidden md:block` (línea 125)

### Contenido
Editar textos en las líneas:
- 90-96: Texto móvil
- 144-152: Texto desktop
- 154-165: Lista de beneficios

---

## 📈 Analytics Integration

El sistema envía eventos a Google Analytics:

**Eventos trackeados:**
1. `pwa_installed` - App instalada exitosamente
2. `pwa_install_prompt` - Respuesta del usuario (Accepted/Dismissed)
3. `pwa_banner_dismissed` - Usuario cerró el banner manualmente

**Uso en reportes:**
```
GA4 → Events → pwa_installed
Métrica: Cuántos usuarios instalaron la app

GA4 → Events → pwa_install_prompt
Dimensión: Accepted vs Dismissed
Métrica: Tasa de conversión del prompt
```

---

## 🧪 Testing

### Testing Local

1. **Desarrollo:**
   ```bash
   npm run dev
   ```
   ⚠️ Service Worker NO se activa en desarrollo

2. **Build de producción local:**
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

**Simular instalación:**
1. Chrome → Menú (⋮) → "Instalar EasyOrder..."
2. O usar el banner personalizado

**Lighthouse:**
```bash
npm run build
npm start
```
Chrome DevTools → Lighthouse → Run PWA audit

---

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

---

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

### Subdominios no abren en PWA:

1. Verificar `scope_extensions` en manifest.json
2. Verificar que subdominios tengan HTTPS
3. Los subdominios también necesitan su propio manifest.json

---

## 🎯 Mejoras Futuras

### Roadmap:

- [ ] **Push Notifications** - Notificaciones de pedidos nuevos
- [ ] **Background Sync** - Sincronización de datos offline
- [ ] **Periodic Background Sync** - Actualización automática de datos
- [ ] **Share Target API** - Compartir contenido a la app
- [ ] **File Handling API** - Abrir archivos con la app
- [ ] **Badging API** - Mostrar contador de notificaciones en ícono

---

## 📚 Recursos

**Documentación oficial:**
- [Web.dev - PWA](https://web.dev/progressive-web-apps/)
- [MDN - Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://web.dev/add-manifest/)

**Herramientas:**
- [PWA Builder](https://www.pwabuilder.com/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
- [Workbox](https://developers.google.com/web/tools/workbox) (alternativa avanzada)

---

## ✅ Resumen de Beneficios

### Para el Negocio:
- 📈 **Mayor engagement** - Los usuarios instalan y vuelven más
- 🔔 **Push notifications** - Comunicación directa (próximamente)
- 💰 **Reducción de costos** - No hay comisiones de App Store
- 🚀 **Deploy instantáneo** - Sin esperar aprobación de tiendas

### Para los Usuarios:
- ⚡ **Más rápido** - Recursos cacheados localmente
- 📱 **Experiencia nativa** - Pantalla completa, sin barra de navegador
- 🔌 **Funciona offline** - Acceso básico sin internet
- 🎯 **Acceso rápido** - Ícono en pantalla de inicio
- 🔗 **Navegación fluida** - Entre módulos sin fricción

---

**Desarrollado para EasyOrder - Sistema POS #1 para Restaurantes en México** 🇲🇽

