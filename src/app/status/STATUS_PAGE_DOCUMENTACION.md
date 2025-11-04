# 🧠 Documentación de la Página de Estado del Sistema (`/status`)

## 📌 Contexto
Se implementó una nueva página de **Estado del Sistema** para EasyOrder con el objetivo de ofrecer transparencia sobre la disponibilidad y rendimiento de los servicios principales (API, paneles, login, landing, etc.).  
El diseño sigue la identidad visual de la marca EasyOrder y se inspira en el estilo de [Railway Status](https://status.railway.com/).

---

## 🚀 Objetivo de la implementación
1. Mostrar de manera clara y moderna el estado actual de los servicios de EasyOrder.
2. Integrar visualmente la página al ecosistema existente (landing y secciones internas).
3. Mantener la estructura modular de Next.js con `layout.tsx` independiente.
4. Preparar la base para integrar métricas reales de disponibilidad (actualmente mock).

---

## 🧩 Estructura del módulo `/status`

```
src/
└── app/
    └── status/
        ├── layout.tsx
        └── page.tsx
```

### `layout.tsx`
- Define metadatos de SEO y Open Graph.
- Incluye los componentes globales de navegación y pie de página.
- Aplica el fondo degradado suave característico de la landing page.
- Uso de componentes:
  ```tsx
  import Navbar from '@/components/shared/Navbar'
  import Footer from '@/components/shared/Footer'
  ```

### `page.tsx`
- Renderiza la información de estado de los servicios con datos **mockeados**.
- Muestra:
  - Estado general (todos los sistemas operativos).
  - Lista de servicios con descripción, uptime y gráfico de disponibilidad.
  - Métricas globales (uptime promedio, incidentes, respuesta promedio).
- Estilo visual:
  - Fondo blanco con degradado cálido (`bg-gradient-soft`).
  - Tarjetas blancas con sombras suaves (`shadow-soft`).
  - Colores de marca:
    - Primario: `#FF7A00`  
    - Secundario: `#FFD24C`
    - Verde éxito: `#22C55E`

---

## 🧱 Tecnologías y librerías utilizadas

| Elemento | Descripción |
|-----------|--------------|
| **Next.js (App Router)** | Estructura modular con layouts por sección |
| **TailwindCSS** | Estilado con clases utilitarias personalizadas |
| **Lucide Icons** | Iconos (`CheckCircle2`, etc.) |
| **Framer Motion** *(pendiente)* | Para animaciones futuras (si se desea igualar comportamiento de Railway) |

---

## 📊 Datos actuales (mock)
Actualmente, los servicios están definidos estáticamente en `page.tsx` con un arreglo:

```ts
const services = [
  { name: 'API Principal', status: 'operational', uptime: 99.95, ... },
  { name: 'Base de Datos', status: 'operational', ... },
  { name: 'Panel de Administración', status: 'operational', ... },
  ...
]
```

Cada servicio genera un gráfico de disponibilidad simulado mediante valores aleatorios para las últimas 90 columnas (días).

---

## 🎨 Diseño visual

- Se replicó la estética de **Railway Status** pero adaptada al esquema de EasyOrder:
  - Fondo: blanco degradado con sombra cálida.
  - Tarjetas: esquinas redondeadas y bordes sutiles.
  - Tipografía coherente con la landing.
  - Uso de `text-primary-orange` y `text-neutral-700`.

---

## 🧭 Pendientes / Próximos pasos

### 1. 🔗 Conexión con datos reales
- Integrar endpoints internos para obtener métricas reales de uptime, incidentes o estado de servicios (API principal, DB, paneles, etc.).
- Posible integración con **Railway API**, **UptimeRobot**, o un endpoint propio.

### 2. 📈 Mejoras de UI/UX
- Añadir **barra superior de estado general** (verde, amarilla o roja) visible bajo el navbar, con mensaje dinámico:  
  `"Todos los sistemas operativos"`, `"Algunos servicios presentan inconvenientes"`, `"Fuera de servicio"`.
- Incorporar animaciones suaves con **Framer Motion** (fade-in, hover, scroll).

### 3. 📱 Versión mobile
- Optimizar visualización de la cuadrícula y los gráficos de uptime para pantallas pequeñas.
- Asegurar espaciado y legibilidad en dispositivos móviles.

### 4. 🕓 Historial de incidentes
- Crear una sección adicional para mostrar incidentes pasados o mantenimientos programados.
- Formato sugerido:
  ```
  🟡 2025-10-30 - Panel de Meseros con latencia alta (Resuelto)
  🔴 2025-10-15 - API Principal fuera de servicio (Resuelto)
  ```

### 5. ⚙️ Integración con Analytics
- Registrar visualizaciones del `/status` page en Google Analytics (evento: `view_status_page`).
- Posible registro de clics en botones “Reportar problema” o “Recibir actualizaciones”.

---

## ✅ Estado actual del módulo

| Elemento | Estado |
|-----------|--------|
| Diseño visual principal | ✅ Completado |
| Estructura y mock funcional | ✅ Completado |
| Integración con header/footer globales | ✅ Completado |
| SEO y metadatos configurados | ✅ Completado |
| Datos dinámicos reales | 🔜 Pendiente |
| Barra de estado general superior | 🔜 Pendiente |
| Historial de incidentes | 🔜 Pendiente |
| Conexión con métricas o API | 🔜 Pendiente |

---

## 📂 Archivos principales

| Archivo | Descripción |
|----------|--------------|
| `/app/status/layout.tsx` | Layout general con Navbar/Footer |
| `/app/status/page.tsx` | Lógica de UI, componentes y mocks |
| `/components/shared/Navbar.tsx` | Cabecera general reutilizada |
| `/components/shared/Footer.tsx` | Pie de página reutilizado |

---

## 🧾 Autor / Contexto
**Responsable:** José Burgos  
**Proyecto:** EasyOrder Landing Page v2  
**Sección:** Estado del Sistema (`/status`)  
**Fecha de implementación:** Noviembre 2025  
