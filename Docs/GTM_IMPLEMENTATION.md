# Google Tag Manager - Implementación en Landing Page

## Resumen

Google Tag Manager (GTM) ha sido integrado en la landing page de EasyOrder para habilitar medición, seguimiento de eventos y futuras integraciones de analítica/marketing sin depender de cambios frecuentes en código.

**Contenedor ID:** `GTM-PWB8GZ84`  
**Fecha de implementación:** 17 de marzo, 2026  
**Archivo modificado:** `src/app/layout.tsx`

---

## Ubicación de la Implementación

### Script Principal (Head)
El script principal de GTM se encuentra en la sección `<head>` del layout raíz, posicionado lo más arriba posible para garantizar carga temprana:

**Archivo:** `src/app/layout.tsx`  
**Líneas:** 127-137

```tsx
<head>
  {/* Google Tag Manager - Added as high as possible in head */}
  <script
    dangerouslySetInnerHTML={{
      __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PWB8GZ84');`,
    }}
  />
  {/* End Google Tag Manager */}
  ...
</head>
```

### Noscript Fallback (Body)
El bloque noscript se encuentra inmediatamente después de la apertura de `<body>`:

**Archivo:** `src/app/layout.tsx`  
**Líneas:** 216-225

```tsx
<body className="min-h-screen font-sans antialiased" suppressHydrationWarning>
  {/* Google Tag Manager (noscript) - Immediately after body opening tag */}
  <noscript>
    <iframe
      src="https://www.googletagmanager.com/ns.html?id=GTM-PWB8GZ84"
      height="0"
      width="0"
      style={{ display: 'none', visibility: 'hidden' }}
    ></iframe>
  </noscript>
  {/* End Google Tag Manager (noscript) */}
  ...
</body>
```

---

## Características de la Implementación

### ✅ Cumplimiento de Requisitos

- **Script en Head:** Posicionado lo más arriba posible en `<head>` para carga prioritaria
- **Noscript en Body:** Inmediatamente después de `<body>` para usuarios sin JavaScript
- **Container ID:** Configurado con `GTM-PWB8GZ84`
- **Next.js Compatible:** Usa `dangerouslySetInnerHTML` para SSR/SSG compatibility
- **No Bloquea Renderizado:** Script carga de forma asíncrona (`j.async=true`)
- **Layout Global:** Implementado en `RootLayout` para cobertura total del sitio

### 🔧 Compatibilidad con Next.js

La implementación sigue las mejores prácticas de Next.js:

1. **Server-Side Rendering (SSR):** El script se inyecta directamente en el HTML generado en el servidor
2. **Inline Script:** Usa `dangerouslySetInnerHTML` para evitar problemas de hidratación
3. **No Duplicación:** Implementado una sola vez en el layout raíz
4. **Async Loading:** El script GTM carga de forma asíncrona sin bloquear el renderizado

---

## Cómo Cambiar el Container ID

Si en el futuro se requiere cambiar el ID del contenedor GTM, sigue estos pasos:

### Opción 1: Variable de Entorno (Recomendado)

1. Agregar variable de entorno en `.env.local`:
```env
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

2. Modificar `src/app/layout.tsx`:
```tsx
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-PWB8GZ84';

// En el script:
})(window,document,'script','dataLayer','${GTM_ID}');

// En el noscript:
src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}"
```

### Opción 2: Cambio Directo en Código

Buscar y reemplazar `GTM-PWB8GZ84` en `src/app/layout.tsx`:
- Línea ~134: En el script principal
- Línea ~219: En el iframe noscript

---

## Validación de la Implementación

### Verificación en Navegador

1. **Inspeccionar Head:**
   - Abrir DevTools → Elements
   - Verificar que el script GTM aparece en `<head>`
   - Debe estar antes de otros meta tags

2. **Inspeccionar Body:**
   - Verificar que el `<noscript>` con iframe aparece inmediatamente después de `<body>`

3. **Network Tab:**
   - Buscar request a `https://www.googletagmanager.com/gtm.js?id=GTM-PWB8GZ84`
   - Status debe ser 200 OK

### Google Tag Assistant

1. Instalar extensión [Tag Assistant Legacy](https://chrome.google.com/webstore/detail/tag-assistant-legacy-by-g/kejbdjndbnbjgmefkgdddjlbokphdefk)
2. Navegar a la landing page
3. Click en el ícono de Tag Assistant
4. Verificar que GTM aparece como "Working"

### GTM Preview Mode

1. Acceder a [Google Tag Manager](https://tagmanager.google.com/)
2. Seleccionar contenedor `GTM-PWB8GZ84`
3. Click en "Preview"
4. Ingresar URL de la landing: `https://easyorder.mx`
5. Verificar que el debugger se conecta correctamente

### Consola del Navegador

Ejecutar en la consola:
```javascript
// Verificar que dataLayer existe
console.log(window.dataLayer);

// Debe retornar un array con eventos GTM
```

---

## Plan de Pruebas Ejecutado

### ✅ Checklist de Validación

- [ ] Script GTM aparece en `<head>` del HTML renderizado
- [ ] Noscript iframe aparece al inicio de `<body>`
- [ ] Request a GTM se realiza correctamente (Network tab)
- [ ] Tag Assistant confirma que GTM está funcionando
- [ ] No hay errores en consola relacionados con GTM
- [ ] Navegación principal funciona correctamente
- [ ] Formulario de contacto/registro funciona sin problemas
- [ ] Performance no se ve afectada negativamente

### Ambientes de Validación

- **Staging:** [URL de staging]
- **Producción:** https://easyorder.mx

---

## Integración con Otras Herramientas

La landing page ya cuenta con:
- ✅ Google Analytics (via componente `GoogleAnalytics`)
- ✅ Facebook Pixel (via componente `FacebookPixel`)
- ✅ Rybbit Analytics (via `RybbitInit`)
- ✅ **Google Tag Manager** (nueva integración)

### Orden de Carga

1. **GTM** (head - primera prioridad)
2. Schema.org structured data
3. Rybbit script
4. Google Analytics (body - Suspense)
5. Facebook Pixel (body - Suspense)

---

## Próximos Pasos (Fuera de Alcance)

Los siguientes items NO están incluidos en esta implementación inicial:

- Configuración de tags específicos dentro de GTM
- Implementación de eventos personalizados (ej: form submissions, clicks)
- Migración de GA4 o Meta Pixel a través de GTM
- Configuración de conversiones y objetivos
- Setup de dashboards de analytics

Estos pueden configurarse directamente en la interfaz de GTM sin requerir cambios en el código.

---

## Troubleshooting

### GTM no carga

1. Verificar que el Container ID es correcto: `GTM-PWB8GZ84`
2. Revisar Network tab para errores de red
3. Verificar que no hay bloqueadores de ads/trackers activos
4. Confirmar que el contenedor está publicado en GTM

### Errores de Hidratación en Next.js

Si aparecen warnings de hydration:
- Verificar que `suppressHydrationWarning` está en `<body>`
- Confirmar que el script usa `dangerouslySetInnerHTML`

### Duplicación de Eventos

Si los eventos se disparan dos veces:
- Verificar que GTM solo está implementado en `RootLayout`
- Revisar que no hay múltiples contenedores GTM activos

---

## Referencias

- [Google Tag Manager - Guía de Instalación](https://support.google.com/tagmanager/answer/6103696)
- [Next.js - Script Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/scripts)
- [GTM Container ID: GTM-PWB8GZ84](https://tagmanager.google.com/)

---

## Contacto y Soporte

Para preguntas sobre esta implementación:
- **Equipo:** Marketing & Producto
- **Documentación:** Este archivo
- **Última actualización:** 17 de marzo, 2026
