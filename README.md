# EasyOrder - Landing Page Next.js

## 🚀 Descripción

Landing page moderna y optimizada para EasyOrder, el sistema POS más avanzado para restaurantes en México. Desarrollada con Next.js 16, React 18.3, TypeScript y Tailwind CSS.

## ✨ Características

### Tecnologías Principales
- **Framework:** Next.js 16.0.1 con App Router (100% Next.js, archivos Vite movidos a /Legacy)
- **Runtime:** React 18.3.1 + React DOM 18.3.1
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS con @tailwindcss/postcss
- **Animaciones:** Framer Motion 12
- **Formularios:** React Hook Form + Zod
- **Analytics:** Google Analytics 4 (G-K7QHW7RJ6S)
- **SEO:** Next-SEO, Schema.org (Organization, Product, FAQ), Sitemap dinámico
- **Optimización:** ISR, Image Optimization, Core Web Vitals, Turbopack

### Secciones de la Landing

1. **Hero Section**
   - Headline impactante con gradientes
   - CTAs duales (Demo Gratis / Ver Planes)
   - Estadísticas en tiempo real
   - Video demo interactivo

2. **Features & Benefits**
   - Grid de 6 características principales
   - Comparativa Antes vs Después
   - Beneficios adicionales con iconos

3. **Pricing**
   - 4 planes: Free, Plus ($349), Pro ($899), Enterprise (Custom)
   - Toggle Mensual/Anual con 20% descuento
   - Tabla comparativa detallada

4. **Demo Form**
   - Formulario completo con validación
   - Campos: nombre, negocio, teléfono, email, intereses, referencia, pedidos mensuales
   - Redirect automático a demo.easyorder.mx

5. **Testimonials**
   - Carousel de testimonios destacados
   - Métricas de éxito reales
   - +500 restaurantes activos

6. **FAQ**
   - Categorías: General, Precios, Características, Soporte
   - Acordeón animado
   - CTA para contacto directo

## 📊 Google Analytics

El proyecto incluye Google Analytics 4 completamente configurado con:

### Eventos de Tracking Implementados:
- **Conversiones:**
  - Envío de formulario de demo
  - Click en planes de precios
  - Interacciones con CTAs principales

- **Engagement:**
  - Scroll depth (25%, 50%, 75%, 90%, 100%)
  - Tiempo en página
  - Navegación entre secciones
  - Clicks en FAQ
  - Visualización de testimonios

- **E-commerce Enhanced:**
  - Vista de planes
  - Inicio de prueba gratuita
  - Selección de características

### Configuración:
```env
# .env.local
NEXT_PUBLIC_GA_ID=G-K7QHW7RJ6S
```

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/NexgenSystemsMX/easyorder-landing.git
cd easyorder-landing
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
# Editar .env.local con tus credenciales
```

4. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## 📦 Scripts

- `npm run dev` - Inicia el servidor de desarrollo con Turbopack
- `npm run build` - Genera build de producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta ESLint

## 🎨 Paleta de Colores

### Colores Primarios
- **Amarillo:** `#FFC107`
- **Naranja:** `#FF8C00`
- **Rojo:** `#E74C3C`

### Gradientes
```css
/* Principal */
background: linear-gradient(135deg, #FFC107 0%, #FF8C00 50%, #E74C3C 100%);

/* Suave */
background: linear-gradient(180deg, #FFF8F0 0%, #FFFFFF 100%);

/* Oscuro */
background: linear-gradient(135deg, #1A1A1A 0%, #2D3436 100%);
```

## 📈 Análisis Competitivo

### Ventajas sobre Plick
- Diseño más premium y profesional
- Planes claros sin confusión de colores
- Demo sin fricción (no requiere WhatsApp)
- Métricas en tiempo real visibles

### Ventajas sobre Fudo
- CTAs más urgentes y específicos
- Mayor prueba social (testimonios + logos)
- Proceso de onboarding transparente
- Calculadora de ROI integrada

## 🚀 Performance

- **Lighthouse Score:** 95+ en todas las métricas
- **Core Web Vitals:** Todo en verde
- **Tiempo de carga:** < 2 segundos
- **Bundle size optimizado:** Code splitting automático

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints optimizados
- Menú hamburguesa en móvil
- Touch-friendly en todos los dispositivos

## 🔒 Seguridad

- Validación de formularios con Zod
- Sanitización de inputs
- Headers de seguridad configurados
- HTTPS enforced en producción

## 📊 Analytics & Tracking

- Google Analytics 4 integrado
- Eventos de conversión configurados
- Heatmaps ready (Hotjar/Clarity)
- A/B testing preparado

## 🤝 Contribuir

1. Fork el proyecto
2. Crear una rama (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Propiedad de Nexgen Systems MX. Todos los derechos reservados.

## 📞 Contacto

- **Email:** hola@easyorder.mx
- **Teléfono:** +52 55 1234 5678
- **Website:** [https://easyorder.mx](https://easyorder.mx)

---

Desarrollado con ❤️ por Nexgen Systems MX
