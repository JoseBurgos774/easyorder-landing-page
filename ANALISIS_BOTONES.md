# Análisis de Botones y Enlaces - EasyOrder Landing Page

Este documento centraliza el análisis de los botones y enlaces de la landing page para identificar fallos y proponer correcciones.

## Criterios de Revisión
- **Ruta/URL**: ¿El enlace apunta a la dirección correcta?
- **Evento onClick**: ¿La acción programada se ejecuta correctamente?
- **Configuración Router**: ¿Se usa `Link` de Next.js o `<a>` nativo correctamente?
- **UX/Negocio**: ¿El comportamiento cumple con el objetivo del usuario?

## Inventario de Fallos

| Ubicación | Elemento (Texto/ID) | Comportamiento Actual | Comportamiento Esperado | Causa Técnica | Propuesta de Corrección | Archivos Afectados | Estado |
|-----------|---------------------|-----------------------|-------------------------|---------------|-------------------------|--------------------|--------|
| Navbar | Enlaces de navegación (`#caracteristicas`, etc.) | No funcionan en subrutas (ej. `/capacitacion`) | Navegar a la sección en Home | Uso de `document.querySelector` sin verificar ruta | Usar `Link` con `href="/#section"` o lógica condicional | `src/components/shared/Navbar.tsx` | Corregido |
| Navbar | Botón "Iniciar Sesión" | Renderiza `<a>` dentro de `<button>` | HTML válido | Anidación inválida de elementos interactivos | Remover `<Button>` wrapper o usar `asChild` | `src/components/shared/Navbar.tsx` | Corregido |
| Pricing (Home) | Botón "Hablar con Ventas" | No hace nada (solo visual) | Abrir correo o ir a contacto | Falta `onClick` o `href` | Agregar `href="mailto:ventas@easyorder.mx"` | `src/components/sections/Pricing.tsx` | Corregido |
| Pricing (Home) | Botón "Comparar Planes en Detalle" | No hace nada (solo visual) | Ir a página de planes | Falta `onClick` o `href` | Agregar navegación a `/planes` | `src/components/sections/Pricing.tsx` | Corregido |
| Pricing (Home) | Plan "Free" | Recarga completa de página | Navegación SPA | Uso de `window.location.href` | Usar `router.push('/demo')` | `src/components/sections/Pricing.tsx` | Corregido |
| DemoForm | Submit Success | Recarga completa de página | Navegación SPA | Uso de `window.location.href` | Usar `router.push` con query params | `src/components/sections/DemoFormProgressive.tsx` | Corregido |
| Footer | Enlaces de navegación (`#caracteristicas`, etc.) | No funcionan en subrutas | Navegar a la sección en Home | `href` relativo a la página actual | Cambiar a `/#section` | `src/components/shared/Footer.tsx` | Corregido |
| Footer | Enlace "Contacto" (`#contacto`) | No hace nada (ID no existe) | Ir a formulario de demo | ID incorrecto | Cambiar a `/#demo` | `src/components/shared/Footer.tsx` | Corregido |
| Footer | Enlaces Placeholder (`#`) | No hacen nada | Ir a "Próximamente" o ocultar | `href="#"` | Cambiar a `/proximamente` | `src/components/shared/Footer.tsx` | Corregido |
| Planes Page | Botón "Hablar con Ventas" | Solo trackea evento | Abrir correo | Falta acción de navegación | Agregar `window.location.href = 'mailto:...'` | `src/app/planes/page.tsx` | Corregido |
| Planes Page | Plan "Free" | Recarga completa de página | Navegación SPA | Uso de `window.location.href` | Usar `router.push('/demo')` | `src/app/planes/page.tsx` | Corregido |

