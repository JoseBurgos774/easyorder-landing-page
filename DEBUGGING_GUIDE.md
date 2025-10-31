# 🔍 Guía Completa de Debugging - EasyOrder Landing Page

## 📋 Tabla de Contenidos

1. [Debugging con VS Code](#debugging-con-vs-code)
2. [Debugging con Chrome DevTools](#debugging-con-chrome-devtools)
3. [Debugging con Firefox DevTools](#debugging-con-firefox-devtools)
4. [Debugging de Errores Comunes](#debugging-de-errores-comunes)
5. [React Developer Tools](#react-developer-tools)
6. [Performance Debugging](#performance-debugging)

---

## 🎯 Debugging con VS Code

### Configuración Inicial

Ya tienes configurado el archivo `.vscode/launch.json` con 5 configuraciones diferentes:

### 1. **Debug Server-Side** (Node.js)
```json
"Next.js: debug server-side"
```
- **Uso**: Para depurar código del servidor (API routes, Server Components, layout.tsx)
- **Breakpoints**: Archivos en `src/app/`, `src/lib/`, componentes del servidor
- **Cómo usar**:
  1. Abre el panel Debug (Ctrl+Shift+D o ⇧+⌘+D)
  2. Selecciona "Next.js: debug server-side"
  3. Presiona F5
  4. Coloca breakpoints en archivos del servidor

### 2. **Debug Client-Side (Chrome)**
```json
"Next.js: debug client-side"
```
- **Uso**: Para depurar código del cliente (componentes 'use client', interacciones)
- **Breakpoints**: Componentes en `src/components/`, hooks, etc.
- **Cómo usar**:
  1. Inicia el servidor: `npm run dev`
  2. Abre el panel Debug
  3. Selecciona "Next.js: debug client-side"
  4. Presiona F5 (abrirá Chrome automáticamente)

### 3. **Debug Client-Side (Firefox)**
```json
"Next.js: debug client-side (Firefox)"
```
- **Requisito**: Instalar [Firefox Debugger extension](https://marketplace.visualstudio.com/items?itemName=firefox-devtools.vscode-firefox-debug)
- **Uso**: Similar a Chrome pero usando Firefox

### 4. **Debug Full Stack (Chrome)**
```json
"Next.js: debug full stack"
```
- **Uso**: Depurar servidor Y cliente simultáneamente
- **Mejor opción**: Para debugging completo
- **Características**:
  - Inicia el servidor automáticamente
  - Abre Chrome con puerto 3002
  - Usa Turbopack para compilación rápida
  - Breakpoints en cliente y servidor

### 5. **Debug Full Stack (Edge)**
```json
"Next.js: debug full stack (Edge)"
```
- **Uso**: Igual que Full Stack pero usando Microsoft Edge

---

## 🌐 Debugging con Chrome DevTools

### Inicio Rápido
```bash
npm run dev
```

Luego abre Chrome y ve a: http://localhost:3002

### Abrir DevTools
- **Windows/Linux**: `Ctrl + Shift + J` o `F12`
- **macOS**: `⌥ + ⌘ + I`

### Paneles Importantes

#### 1. **Console** (Consola)
- Ver errores en tiempo real
- Ejecutar JavaScript en el contexto de la página
- Ver `console.log()` statements

**Comandos útiles**:
```javascript
// Ver estado de React
$r.state  // Estado del componente seleccionado
$r.props  // Props del componente

// Inspeccionar variables globales
window.location
localStorage
sessionStorage
```

#### 2. **Sources** (Fuentes)
- Colocar breakpoints
- Step through code
- Watch variables
- Call stack

**Buscar archivos**:
- `Ctrl + P` (Windows/Linux) o `⌘ + P` (macOS)
- Tus archivos estarán en: `webpack://_N_E/./src/`

**Breakpoints**:
- Click en el número de línea para agregar breakpoint
- Click derecho → "Add conditional breakpoint" para breakpoints condicionales

#### 3. **Network** (Red)
- Monitorear requests HTTP
- Ver tiempos de carga
- Inspeccionar headers y responses

**Filtros útiles**:
- `XHR` - API calls
- `JS` - Scripts JavaScript
- `Img` - Imágenes
- `Doc` - Documentos HTML

#### 4. **Performance** (Rendimiento)
- Grabar sesión de rendimiento
- Identificar bottlenecks
- Analizar re-renders

#### 5. **Application** (Aplicación)
- LocalStorage
- SessionStorage
- Cookies
- Service Workers
- Manifest (PWA)

---

## 🦊 Debugging con Firefox DevTools

### Inicio
```bash
npm run dev
```

Abre Firefox: http://localhost:3002

### Abrir DevTools
- **Windows/Linux**: `Ctrl + Shift + I`
- **macOS**: `⌥ + ⌘ + I`

### Panel Debugger
- Similar a Sources de Chrome
- Buscar archivos: `Ctrl/⌘ + P`
- Archivos en: `webpack://_N_E/./src/`

### Ventajas de Firefox
- Mejor grid inspector
- Mejor fonts inspector
- Accessibility inspector más robusto

---

## 🐛 Debugging de Errores Comunes

### 1. **Hydration Errors**

**Síntomas**:
```
Error: Hydration failed because the server rendered HTML didn't match the client
```

**Debugging**:
1. Abre DevTools → Console
2. Lee el mensaje de error (indica qué componente)
3. Busca código que genere HTML diferente en servidor vs cliente:
   - `new Date()` sin control
   - `Math.random()`
   - `window` o `document` en renderizado inicial
   - Diferencias en timestamps

**Solución**:
```jsx
// ❌ Mal
<div>{new Date().toString()}</div>

// ✅ Bien
const [date, setDate] = useState(null)
useEffect(() => {
  setDate(new Date().toString())
}, [])
<div>{date || 'Loading...'}</div>
```

### 2. **Image Optimization Errors**

**Síntomas**:
```
Error: Invalid src prop
```

**Debugging**:
1. Verificar que la imagen existe en `/public`
2. Comprobar la ruta (debe empezar con `/`)
3. Verificar extensión del archivo

**Tu configuración actual**:
```jsx
<Image
  src="/EasyOrder.png"  // ✅ Correcto
  alt="EasyOrder Logo"
  fill
  className="object-contain"
  priority
/>
```

### 3. **Client Component Errors**

**Síntomas**:
```
Error: useState can only be used in Client Components
```

**Solución**:
```jsx
'use client'  // ✅ Agregar al inicio del archivo

import { useState } from 'react'
```

### 4. **Import Errors**

**Síntomas**:
```
Module not found: Can't resolve '@/components/...'
```

**Debugging**:
1. Verificar path alias en `tsconfig.json`
2. Verificar mayúsculas/minúsculas
3. Verificar que el archivo existe

---

## ⚛️ React Developer Tools

### Instalación
- [Chrome Extension](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Firefox Extension](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

### Uso

#### 1. **Components Tab**
- Ver árbol de componentes
- Inspeccionar props y state
- Editar props en tiempo real
- Ver qué componentes se re-renderizan

**Features útiles**:
```
🔍 Buscar componentes: Ctrl/⌘ + F
👁️ Ver renders: Settings → Highlight updates
📊 Ver props/state: Click en componente
```

#### 2. **Profiler Tab**
- Grabar sesión de rendering
- Identificar componentes lentos
- Ver flame chart
- Análisis de renders innecesarios

**Cómo usar**:
1. Click en "Record"
2. Interactúa con la aplicación
3. Click en "Stop"
4. Analiza los resultados

---

## 📈 Performance Debugging

### Core Web Vitals

#### 1. **Lighthouse** (Chrome)
```
DevTools → Lighthouse → Generate Report
```

**Métricas clave**:
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

#### 2. **Performance Monitor**
```
DevTools → Performance → Record
```

**Qué analizar**:
- Main thread activity
- Frame rate (debe ser ~60fps)
- Memory usage
- Network requests

### Optimizaciones Específicas para EasyOrder

#### 1. **Image Loading**
Tu configuración actual usa `priority` en logos:
```jsx
<Image
  src="/EasyOrder.png"
  priority  // ✅ Carga inmediata
/>
```

Para imágenes below the fold, quita `priority` para lazy loading.

#### 2. **Code Splitting**
Next.js lo hace automáticamente, pero puedes optimizar más:

```jsx
// Lazy loading de componentes pesados
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>
})
```

#### 3. **Analytics Performance**
Tu configuración actual:
```jsx
<Suspense fallback={null}>
  <GoogleAnalytics />
</Suspense>
```
✅ Correcto: No bloquea el renderizado

---

## 🛠️ Comandos de Debugging Útiles

### Terminal

```bash
# Dev con inspector
npm run dev -- --inspect

# Build con análisis de bundle
npm run analyze

# Type checking
npm run type-check

# Linting
npm run lint
```

### Browser Console

```javascript
// Ver variables de entorno
console.log(process.env.NEXT_PUBLIC_GA_ID)

// Ver props de componente React (con React DevTools)
$r.props

// Ver estado de componente
$r.state

// Limpiar consola
clear()

// Ver performance
performance.now()
```

---

## 🎯 Debugging Workflow Recomendado

### Para Errores en Desarrollo

1. **Lee el error en la consola**
   - Error overlay de Next.js es muy descriptivo
   - Click en el stack trace para ver el código

2. **Usa React DevTools**
   - Inspecciona el componente problemático
   - Verifica props y state

3. **Agrega breakpoints**
   - VS Code (mejor para lógica compleja)
   - Chrome DevTools (mejor para inspección rápida)

4. **Verifica Network tab**
   - Para errores de API
   - Para imágenes que no cargan

5. **Usa Console.log estratégicamente**
   ```jsx
   console.log('Props:', props)
   console.log('State before:', state)
   // ... código
   console.log('State after:', state)
   ```

### Para Problemas de Performance

1. **Lighthouse Report**
2. **React Profiler**
3. **Network tab** (verificar tamaño de assets)
4. **Coverage tab** (código no usado)

---

## 📝 Shortcuts Útiles

### VS Code
- `F5` - Start debugging
- `F9` - Toggle breakpoint
- `F10` - Step over
- `F11` - Step into
- `Shift+F11` - Step out
- `Ctrl+Shift+D` - Open debug panel

### Chrome DevTools
- `Ctrl+Shift+C` - Inspect element
- `Ctrl+Shift+P` - Command menu
- `Ctrl+]` - Next panel
- `Ctrl+[` - Previous panel
- `Esc` - Toggle drawer

---

## ✅ Checklist de Debugging

Antes de reportar un bug, verifica:

- [ ] ¿El error aparece en consola?
- [ ] ¿Revisaste el Network tab?
- [ ] ¿Probaste en modo incógnito?
- [ ] ¿Limpiaste caché y cookies?
- [ ] ¿Revisaste el código con React DevTools?
- [ ] ¿Probaste con breakpoints?
- [ ] ¿El error es reproducible?
- [ ] ¿Revisaste la documentación de Next.js?

---

## 🆘 Recursos Adicionales

- [Next.js Debugging Docs](https://nextjs.org/docs/app/building-your-application/configuring/debugging)
- [React DevTools Guide](https://react.dev/learn/react-developer-tools)
- [Chrome DevTools Docs](https://developer.chrome.com/docs/devtools/)
- [Node.js Debugging Guide](https://nodejs.org/en/docs/guides/debugging-getting-started/)
- [VS Code Debugging](https://code.visualstudio.com/docs/editor/debugging)

---

## 🎓 Tips Pro

1. **Usa Source Maps**: Ya están habilitadas en Next.js
2. **Nombra funciones**: Ayuda en stack traces
3. **Console.time()**: Para medir performance
   ```javascript
   console.time('operation')
   // ... código
   console.timeEnd('operation')
   ```
4. **Debugger statement**: Breakpoint en código
   ```javascript
   if (condition) debugger;
   ```
5. **Error Boundaries**: Para capturar errores en producción

---

**¡Happy Debugging! 🐛🔨**

