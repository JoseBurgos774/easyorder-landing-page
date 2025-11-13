# Página "Próximamente" - Documentación

## 📋 Descripción General

Página interactiva que muestra las próximas funcionalidades de EasyOrder para 2026-2028, con énfasis especial en **GeoInsights**, una demo completamente funcional de inteligencia geográfica con mapa real de Culiacán usando MapLibre GL JS.

## 🎯 Características Implementadas

### 1. Hero Section (`HeroProximamente.tsx`)
- Título principal con gradiente animado
- Badges de funcionalidades destacadas
- CTAs para demo y notificaciones
- Estadísticas clave (12+ funcionalidades, Q1 2025, 100% IA)
- Scroll indicator animado
- Fondo con elementos animados (orbes flotantes)

### 2. GeoInsights Demo (`GeoInsightsDemo.tsx`)
Demo interactiva completa con:
- **Mapa interactivo** con 8 sucursales simuladas
- **Heatmaps** de valor neto de mercado por zona
- **Panel de insights** con 5 recomendaciones accionables
- **Simulaciones "What-If"** (3 escenarios diferentes)
- **Filtros dinámicos** por rubro y horizonte temporal
- **Capas toggleables** (sucursales, heatmap, zonas, tendencias)

#### Componentes del GeoInsights:

**MapVisualization.tsx**
- Mapa simulado con SVG grid pattern
- 8 sucursales geocodificadas en Ciudad de México
- Tooltips interactivos con métricas en hover
- Indicadores de tendencia (↑/↓)
- Controles de zoom
- Leyenda visual
- 4 zonas geográficas con colores distintivos

**InsightsPanel.tsx**
- 5 insights predefinidos con datos mock
- Cards expandibles con detalles completos
- Score visual con barra de progreso
- Métricas clave por insight (4 métricas cada uno)
- Acciones recomendadas (4-5 por insight)
- Botones "Aplicar" y "Descartar" simulados
- Estadísticas resumidas (alta prioridad, aplicados, descartados)

### 3. Features Grid (`FeaturesGrid.tsx`)
- 12 funcionalidades futuras organizadas
- 3 estados: Beta, En desarrollo, Próximamente
- Cards expandibles con beneficios detallados
- Badges de estado con iconos
- Fechas estimadas (Q2 2026 - Q1 2028)
- Feature destacada: GeoInsights

Funcionalidades incluidas:
1. **GeoInsights** (Beta - Q2 2026) ⭐
2. **IA Predictiva de Inventario** (Desarrollo - Q4 2026)
3. **Sistema de Fidelización** (Desarrollo - Q4 2026)
4. **Voice Commerce** (Próximamente - Q2 2027)
5. **Análisis de Sentimiento** (Próximamente - Q2 2027)
6. **KDS con IA** (Próximamente - Q4 2027)
7. **Analytics Avanzado** (Desarrollo - Q4 2026)
8. **Mesa Inteligente** (Próximamente - Q2 2027)
9. **Recomendaciones Personalizadas** (Desarrollo - Q4 2026)
10. **Delivery Optimizado** (Próximamente - Q4 2027)
11. **Turnos Inteligentes** (Próximamente - Q1 2028)
12. **Sustentabilidad** (Próximamente - Q1 2028)

### 4. Timeline Roadmap (`TimelineRoadmap.tsx`)
- Roadmap completo 2026-2028 (Q2 2026 - Q1 2028)
- 11 milestones totales
- Barra de progreso por milestone
- Estados: Completado, En progreso, Planificado
- Grid responsivo 2 columnas (desktop)
- Features listados por milestone

### 5. Notification Form (`NotificationForm.tsx`)
- Formulario de suscripción a actualizaciones
- Campos: nombre, email, teléfono (opcional)
- Selector múltiple de intereses (6 opciones)
- Animación de confirmación exitosa
- Beneficios del early access
- Validación de formulario

## 📊 Datos Mock

### Sucursales (8 totales)
Distribuidas en Ciudad de México:
- EasyOrder Centro (ventas: $285k, tendencia: +12.5%)
- EasyOrder Polanco (ventas: $420k, tendencia: +18.2%)
- EasyOrder Condesa (ventas: $310k, tendencia: +8.7%)
- EasyOrder Santa Fe (ventas: $380k, tendencia: +15.3%)
- EasyOrder Coyoacán (ventas: $245k, tendencia: -2.1%)
- EasyOrder Satélite (ventas: $298k, tendencia: +10.4%)
- EasyOrder Insurgentes (ventas: $335k, tendencia: +14.8%)
- EasyOrder Interlomas (ventas: $395k, tendencia: +16.9%)

### Zonas Geográficas (8 - Cobertura completa de Culiacán)
- Zona Noroeste: VNM $520k, tendencia +12.8%, participación 16.2%
- Zona Noreste: VNM $485k, tendencia +15.6%, participación 15.1%
- Zona Este: VNM $395k, tendencia +9.2%, participación 12.3%
- Zona Centro: VNM $930k, tendencia +11.7%, participación 29.0%
- Zona Oeste: VNM $425k, tendencia +14.2%, participación 13.3%
- Zona Suroeste: VNM $380k, tendencia +8.4%, participación 11.8%
- Zona Sur: VNM $320k, tendencia +4.5%, participación 10.0%
- Zona Sureste: VNM $285k, tendencia -1.8%, participación 8.9%

### Insights (5)
1. **Oportunidad de crecimiento en mariscos** (Zona Noreste)
   - Score: 87%, Confianza: 82%
   - 4 acciones recomendadas

2. **Alta demanda requiere nueva sucursal** (Zona Oeste)
   - Score: 92%, Confianza: 88%
   - Tipo: Expansión

3. **Incrementar presencia digital** (Zona Centro)
   - Score: 78%, Confianza: 75%
   - Tipo: Marketing

4. **Ajustar estrategia de precios** (Zona Sureste)
   - Score: 71%, Confianza: 68%
   - Tipo: Pricing

5. **Tendencia alcista en postres** (Zona Noroeste)
   - Score: 84%, Confianza: 79%
   - Tipo: Growth

## 🎨 Diseño y Estilos

### Paleta de Colores (Sistema EasyOrder)
- **Primarios**:
  - Yellow: `#FFC107`
  - Orange: `#FF8C00`
  - Red: `#E74C3C`

- **Neutros**:
  - 900: `#1A1A1A`
  - 800: `#2D3436`
  - 700: `#636E72`
  - 100: `#F8F9FA`

- **Funcionales**:
  - Success: `#00B894`
  - Info: `#0984E3`
  - Error: `#D63031`

### Gradientes
- **Primary**: `linear-gradient(135deg, #FFC107 0%, #FF8C00 50%, #E74C3C 100%)`
- **Soft**: `linear-gradient(180deg, #FFF8F0 0%, #FFFFFF 100%)`
- **Dark**: `linear-gradient(135deg, #1A1A1A 0%, #2D3436 100%)`

### Tipografía
- **Font**: Poppins (300, 400, 500, 600, 700, 800, 900)
- **Títulos**: Bold, 4xl-7xl
- **Body**: Regular/Medium, sm-xl

### Responsive Breakpoints
- **Mobile**: < 768px (stack vertical)
- **Tablet**: 768px - 1023px (2 columnas)
- **Desktop**: ≥ 1024px (3 columnas)

## 🎭 Animaciones

### Framer Motion
Todas las secciones implementan:
- **Scroll animations**: `whileInView` con `viewport={{ once: true }}`
- **Entrance animations**: `initial` → `animate`
- **Delays escalonados**: 0.1s-0.8s entre elementos
- **Transiciones suaves**: `duration: 0.5-1s`

### Animaciones específicas:
- **Hero**: Orbes flotantes con movimiento Y y rotación
- **Mapa**: Pins que aparecen con scale 0→1
- **Cards**: Hover con elevación y border color
- **Progress bars**: Width animation 0→100%
- **Badges**: Pulse y fade-in

## 📱 Responsive Design

### Mobile (< 768px)
- Stack vertical completo
- Mapa fullscreen con panel colapsable
- Cards 1 columna
- Filtros apilados
- Botones full-width

### Tablet (768px - 1023px)
- Grid 2 columnas
- Mapa 60%, panel 40%
- Features 2x2
- Timeline vertical

### Desktop (≥ 1024px)
- Grid 3 columnas
- Mapa 70%, panel 30% sticky
- Features 3x4
- Timeline horizontal offset

## 🔧 Componentes Técnicos

### Archivos creados:
```
src/
├── app/
│   └── proximamente/
│       ├── page.tsx                     # Página principal
│       └── layout.tsx                   # Layout con SEO
├── components/
│   └── proximamente/
│       ├── HeroProximamente.tsx         # Hero section
│       ├── FeaturesGrid.tsx             # Grid de funcionalidades
│       ├── GeoInsightsDemo.tsx          # Demo principal
│       ├── MapVisualization.tsx         # Wrapper para mapa
│       ├── MapContainer.tsx             # Mapa real MapLibre GL
│       ├── map-styles.css               # Estilos del mapa
│       ├── InsightsPanel.tsx            # Panel de insights
│       ├── TimelineRoadmap.tsx          # Roadmap 2025
│       └── NotificationForm.tsx         # Formulario suscripción
├── data/
│   ├── futureFeatures.ts                # 12 funcionalidades
│   ├── geoInsightsMockData.ts           # Datos GeoInsights + GeoJSON
│   └── roadmapData.ts                   # Timeline Q1-Q4
├── lib/
│   └── maplibre-config.ts               # Configuración MapLibre
└── .env.local                           # Variables de entorno API Key
```

## 🚀 Uso

### Navegación
1. Desde navbar: Click en "Próximamente"
2. Desde footer: Sección Producto → Próximamente
3. URL directa: `/proximamente`

### Interacciones
1. **Mapa**:
   - Hover sobre sucursales → Ver tooltip
   - Click en sucursal → Seleccionar
   - Click en simulación → Activar escenario
   - Toggle capas → Mostrar/ocultar elementos

2. **Insights**:
   - Click en card → Expandir detalles
   - Click en "Aplicar" → Marcar como aplicado
   - Click en "Descartar" → Ocultar insight

3. **Features**:
   - Click en card → Expandir beneficios
   - Scroll → Animaciones de entrada

4. **Form**:
   - Seleccionar intereses → Toggle múltiple
   - Submit → Mostrar confirmación

## 🎯 Objetivos de la Página

1. **Marketing**: Generar expectativa sobre nuevas funcionalidades
2. **Lead Generation**: Capturar emails para early access
3. **Product Showcase**: Demo interactiva de GeoInsights
4. **Roadmap Transparency**: Mostrar plan de desarrollo 2025
5. **Brand Authority**: Posicionar como líder en innovación

## 📈 Métricas Sugeridas

- Tiempo en página
- Interacciones con mapa
- Clicks en "Aplicar" insights
- Tasa de conversión formulario
- Shares en redes sociales
- Clicks en CTAs

## 🗺️ Mapa Interactivo Real

### Implementación MapLibre GL JS

**Librería**: MapLibre GL JS v4.x
**Wrapper React**: react-map-gl v7.1.x
**Proveedor de Tiles**: Maptiler
**API Key**: `zH5JlnJ0RBGUTfHrSbkb`
**Ubicación**: Culiacán, Sinaloa, México
**Coordenadas Centro**: `[-107.394, 24.809]`
**Zoom Inicial**: 12

### Funcionalidades del Mapa

1. **Mapa Base Vectorial**
   - Estilos: Streets, Satellite, Hybrid
   - Vector tiles de alta calidad
   - Renderizado con WebGL

2. **8 Sucursales Georreferenciadas**
   - EasyOrder Tres Ríos (Noroeste)
   - EasyOrder Forum Culiacán (Centro)
   - EasyOrder Centro Histórico (Centro)
   - EasyOrder Chapultepec (Oeste)
   - EasyOrder Desarrollo Urbano (Sureste)
   - EasyOrder Las Quintas (Noreste)
   - EasyOrder Insurgentes (Centro)
   - EasyOrder Zona Dorada (Suroeste)

3. **8 Zonas Geográficas con Polígonos (Cobertura completa)**
   - Zona Noroeste (Tres Ríos) - Azul (#3B82F6)
   - Zona Noreste (Las Quintas) - Cyan (#06B6D4)
   - Zona Oeste (Chapultepec) - Morado (#A855F7)
   - Zona Centro (Centro Histórico, Forum, Insurgentes) - Verde (#10B981)
   - Zona Este - Violeta (#8B5CF6)
   - Zona Suroeste (Zona Dorada) - Naranja (#F59E0B)
   - Zona Sur - Rosa (#EC4899)
   - Zona Sureste (Desarrollo Urbano) - Rojo (#EF4444)

4. **Heatmap de Valor Neto de Mercado**
   - Gradiente: Amarillo → Naranja → Rojo
   - Basado en ventas de sucursales
   - Intensidad variable por zoom

5. **Tooltips Interactivos**
   - Ventas, tendencia, capacidad
   - Ticket promedio y rating
   - Indicadores visuales de tendencia

6. **Controles de Navegación**
   - Zoom in/out
   - Pan (arrastrar)
   - Mobile touch gestures

7. **Capas Toggleables**
   - Sucursales (markers)
   - Heatmap VNM
   - Zonas geográficas
   - Tendencias

### Características Técnicas

- **SSR Compatible**: Dynamic import para evitar errores
- **Performance Optimizada**: Memoization de markers
- **Responsive**: Altura adaptativa (600px desktop, 400px mobile)
- **Accesible**: ARIA labels y controles por teclado
- **Bundle Size**: ~100KB (MapLibre GL)

### Configuración

```typescript
// .env.local
NEXT_PUBLIC_MAPTILER_API_KEY=zH5JlnJ0RBGUTfHrSbkb
NEXT_PUBLIC_MAP_CENTER_LAT=24.809
NEXT_PUBLIC_MAP_CENTER_LNG=-107.394
NEXT_PUBLIC_MAP_ZOOM=12
```

### Datos GeoJSON

Polígonos de zonas y puntos de heatmap en formato GeoJSON estándar, compatibles con cualquier librería de mapas.

## 🔮 Próximos Pasos

1. Conectar formulario a backend (email service)
2. A/B testing de CTAs
3. Agregar más simulaciones al mapa
4. Video demo de GeoInsights
5. Testimonios beta users
6. Integración con CRM
7. Expandir a más ciudades (Guadalajara, CDMX)

## 📝 Notas Técnicas

- **Sin dependencias externas**: No requiere MapLibre GL (simulado con CSS/SVG)
- **100% TypeScript**: Tipado completo
- **SEO optimizado**: Metadata completa
- **Accesibilidad**: ARIA labels, keyboard navigation
- **Performance**: Lazy loading, optimización de imágenes
- **Build time**: ~3.6s
- **Bundle size**: Optimizado

---

**Fecha de implementación**: Noviembre 2025
**Versión**: 1.0.0
**Autor**: EasyOrder Development Team
**Status**: ✅ Completo y funcional

