# 📊 Guía Práctica: Cómo Analizar Campañas con Parámetros UTM

**Objetivo:** Identificar qué campañas generan más conversiones e interacciones en EasyOrder.mx

---

## 🎯 ¿Qué son los Parámetros UTM?

Los parámetros UTM son etiquetas que agregas al final de una URL para rastrear de dónde viene tu tráfico.

### Estructura de una URL con UTM:
```
https://easyorder.mx/?utm_source=facebook&utm_medium=social&utm_campaign=post_promocion_enero
                     └─────────────────────────────────────────────────────────┘
                                      Parámetros UTM
```

### Los 5 Parámetros UTM Principales:

| Parámetro | Descripción | Ejemplo |
|-----------|-------------|---------|
| `utm_source` | **De dónde viene el tráfico** | `facebook`, `google`, `instagram`, `email` |
| `utm_medium` | **Tipo de tráfico** | `cpc` (pago), `social` (orgánico), `email`, `referral` |
| `utm_campaign` | **Nombre de la campaña** | `promocion_enero`, `black_friday`, `lanzamiento` |
| `utm_term` | **Palabra clave** (para búsquedas de pago) | `pos_restaurante`, `menu_digital` |
| `utm_content` | **Variante del anuncio** | `video_demo`, `imagen_hero`, `boton_azul` |

---

## 📱 Ejemplos de URLs para Diferentes Campañas

### 1. **Campaña de Facebook Ads**
```
https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025&utm_content=video_restaurante
```

**Qué nos dice:**
- Tráfico desde **Facebook**
- **Pago** (CPC = Cost Per Click)
- Campaña: **enero_2025**
- Anuncio con **video de restaurante**

---

### 2. **Post Orgánico en Instagram**
```
https://easyorder.mx/?utm_source=instagram&utm_medium=social&utm_campaign=tips_restaurantes&utm_content=carrusel_estadisticas
```

**Qué nos dice:**
- Tráfico desde **Instagram**
- **Orgánico** (social)
- Campaña: **tips_restaurantes**
- Post tipo **carrusel con estadísticas**

---

### 3. **Email Marketing**
```
https://easyorder.mx/?utm_source=mailchimp&utm_medium=email&utm_campaign=newsletter_semanal&utm_content=cta_superior
```

**Qué nos dice:**
- Tráfico desde **Mailchimp** (email)
- Tipo: **Email**
- Campaña: **Newsletter Semanal**
- Click en **CTA superior** del email

---

### 4. **Google Ads (Búsqueda de Pago)**
```
https://easyorder.mx/?utm_source=google&utm_medium=cpc&utm_campaign=keywords_pos&utm_term=sistema+pos+restaurante
```

**Qué nos dice:**
- Tráfico desde **Google Ads**
- **Pago** (CPC)
- Campaña: **keywords_pos**
- Palabra clave: **"sistema pos restaurante"**

---

### 5. **WhatsApp Business**
```
https://easyorder.mx/?utm_source=whatsapp&utm_medium=social&utm_campaign=respuestas_automaticas
```

**Qué nos dice:**
- Tráfico desde **WhatsApp**
- Tipo: **Social**
- Campaña: **respuestas_automaticas**

---

### 6. **Referido por Partner**
```
https://easyorder.mx/?utm_source=proveedor_abc&utm_medium=referral&utm_campaign=programa_referidos
```

**Qué nos dice:**
- Tráfico desde **Proveedor ABC**
- Tipo: **Referido**
- Campaña: **Programa de Referidos**

---

## 📊 Cómo Ver los Datos en Facebook Events Manager

### Paso 1: Acceder a Events Manager
```
https://business.facebook.com/events_manager2/list/pixel/1070934041749098/overview
```

### Paso 2: Filtrar por parámetros UTM

En "Event Source Group" > "Custom Parameters", podrás ver:
```
utm_source: facebook
utm_medium: cpc
utm_campaign: enero_2025
utm_content: video_restaurante
```

### Paso 3: Comparar rendimiento

| Campaña | Impresiones | Clicks | Leads | CPL | Conversión % |
|---------|-------------|--------|-------|-----|--------------|
| enero_2025 | 50,000 | 2,500 | 125 | $120 | 5% |
| diciembre_2024 | 40,000 | 1,800 | 72 | $180 | 4% |
| black_friday | 80,000 | 5,000 | 300 | $100 | 6% |

**Análisis:**
✅ `black_friday` tiene mejor CPL ($100) y mejor conversión (6%)
⚠️ `diciembre_2024` tiene peor CPL ($180) - revisar o pausar
✅ `enero_2025` mejora vs diciembre - continuar optimizando

---

## 📈 Cómo Ver los Datos en Google Analytics 4

### Paso 1: Acceder a GA4
```
https://analytics.google.com/
```

### Paso 2: Ir a "Acquisition" > "Traffic acquisition"

Verás una tabla como esta:

| Source / Medium | Users | Sessions | Conversions | Conv. Rate |
|-----------------|-------|----------|-------------|------------|
| facebook / cpc | 2,450 | 3,200 | 125 | 3.9% |
| google / cpc | 1,800 | 2,100 | 89 | 4.2% |
| instagram / social | 1,200 | 1,500 | 45 | 3.0% |
| email / mailchimp | 800 | 1,000 | 67 | 6.7% |
| whatsapp / social | 600 | 700 | 42 | 6.0% |

**Análisis:**
🏆 **Email** tiene la mejor tasa de conversión (6.7%)
🏆 **WhatsApp** también convierte muy bien (6.0%)
⚠️ **Instagram orgánico** convierte menos (3.0%)

---

## 🎯 Preguntas que Podrás Responder

### 1. **¿Qué fuente genera más leads?**

**Query de ejemplo:**
```sql
SELECT
  utm_source,
  COUNT(*) as total_leads,
  AVG(value) as valor_promedio
FROM events
WHERE event = 'Lead'
  AND created_at >= '2025-01-01'
GROUP BY utm_source
ORDER BY total_leads DESC
```

**Resultado esperado:**
```
utm_source    | total_leads | valor_promedio
--------------+-------------+---------------
facebook      | 245         | $100
google        | 189         | $100
instagram     | 112         | $100
email         | 89          | $100
whatsapp      | 67          | $100
```

**Decisión:** Invertir más presupuesto en Facebook y Google.

---

### 2. **¿Qué campaña tiene mejor ROI?**

**Fórmula:**
```
ROI = ((Ingresos - Costos) / Costos) * 100
```

**Ejemplo:**
```
Campaña: enero_2025
- Gasto en Facebook Ads: $15,000 MXN
- Leads generados: 125
- Conversiones a clientes: 15 (12%)
- Ingresos (15 clientes x $349/mes x 12 meses): $62,820 MXN

ROI = (($62,820 - $15,000) / $15,000) * 100
ROI = 318.8%
```

**Decisión:** ROI > 300% es excelente, continuar campaña.

---

### 3. **¿Qué contenido de anuncio funciona mejor?**

**Comparación:**

| utm_content | Clicks | Leads | Conv. Rate | CPL |
|-------------|--------|-------|------------|-----|
| video_restaurante | 1,500 | 90 | 6.0% | $125 |
| imagen_menu | 1,200 | 60 | 5.0% | $150 |
| carrusel_beneficios | 1,800 | 72 | 4.0% | $167 |
| testimonio_cliente | 900 | 63 | 7.0% | $119 |

**Análisis:**
🏆 `testimonio_cliente` tiene mejor conversión (7.0%) y mejor CPL ($119)
✅ `video_restaurante` también funciona bien (6.0%, $125)
⚠️ `carrusel_beneficios` no convierte bien (4.0%, $167) - pausar o rediseñar

**Decisión:** Crear más anuncios tipo "testimonio_cliente" y "video_restaurante".

---

### 4. **¿Qué medio es más rentable?**

**Análisis por medio:**

| utm_medium | Gasto | Leads | CPL | Conversiones | CAC | ROI |
|------------|-------|-------|-----|--------------|-----|-----|
| cpc (pago) | $45,000 | 350 | $128 | 42 | $1,071 | 295% |
| social (orgánico) | $0 | 180 | $0 | 18 | $0 | ∞ |
| email | $2,500 | 89 | $28 | 15 | $166 | 1,800% |
| referral | $0 | 67 | $0 | 12 | $0 | ∞ |

**Análisis:**
🏆 **Email** tiene el mejor ROI (1,800%) y CAC más bajo ($166)
🏆 **Social orgánico** y **Referral** son gratis (ROI infinito)
✅ **CPC** es rentable (ROI 295%) pero mejorable

**Decisión:**
- Aumentar inversión en email marketing
- Crear más contenido orgánico para social
- Potenciar programa de referidos

---

### 5. **¿En qué fase del embudo pierdo más usuarios?**

**Embudo de conversión:**

```
1. Landing (PageView)     → 10,000 usuarios (100%)
   ↓ -40%
2. Scroll 50%             → 6,000 usuarios (60%)
   ↓ -50%
3. Sección Precios        → 3,000 usuarios (30%)
   ↓ -67%
4. Click "Demo Gratis"    → 1,000 usuarios (10%)
   ↓ -85%
5. Completar Paso 1       → 150 usuarios (1.5%)
   ↓ -40%
6. Completar Paso 2       → 90 usuarios (0.9%)
```

**Análisis de puntos críticos:**
⚠️ **Mayor pérdida:** Entre "Sección Precios" y "Click Demo" (67%)
⚠️ **Segunda mayor pérdida:** Entre "Click Demo" y "Completar Paso 1" (85%)

**Hipótesis:**
- Los precios pueden estar altos o poco claros
- El formulario puede ser demasiado largo o confuso
- Falta de confianza (testimonios, garantías)

**Acciones:**
1. A/B test en sección de precios
2. Simplificar formulario (menos campos)
3. Agregar badges de confianza cerca del formulario

---

## 🔍 Casos de Uso Específicos de EasyOrder

### Caso 1: Comparar anuncios de Facebook

**Escenario:** Tienes 3 anuncios diferentes para la misma campaña.

**URLs:**
```
Anuncio A (video):
https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025&utm_content=video_demo

Anuncio B (imagen):
https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025&utm_content=imagen_hero

Anuncio C (carrusel):
https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025&utm_content=carrusel_beneficios
```

**En Facebook Ads Manager:**
- Ve a "Ads" > Filtra por `utm_campaign=enero_2025`
- Compara por `utm_content`

**Resultados:**
```
video_demo:              CTR 4.5%, CPL $110, Conv. Rate 5.8%  ← GANADOR
imagen_hero:             CTR 3.2%, CPL $145, Conv. Rate 4.1%
carrusel_beneficios:     CTR 2.8%, CPL $160, Conv. Rate 3.5%  ← PAUSAR
```

**Acción:** Pausar `carrusel_beneficios`, aumentar presupuesto en `video_demo`.

---

### Caso 2: Identificar el mejor momento para publicar

**Análisis por día y hora:**

| Día | Hora | Sessions | Leads | Conv. Rate |
|-----|------|----------|-------|------------|
| Lunes | 10-12pm | 450 | 27 | 6.0% |
| Lunes | 2-4pm | 380 | 19 | 5.0% |
| Lunes | 8-10pm | 290 | 12 | 4.1% |
| Martes | 10-12pm | 520 | 36 | 6.9% | ← MEJOR
| Miércoles | 10-12pm | 480 | 31 | 6.5% |
| Jueves | 10-12pm | 440 | 26 | 5.9% |
| Viernes | 2-4pm | 350 | 14 | 4.0% |
| Sábado | Todo el día | 200 | 6 | 3.0% | ← PEOR

**Insight:** **Martes de 10am-12pm** es el mejor momento (6.9% conversión).

**Acción:** Programar posts principales para martes en la mañana.

---

### Caso 3: Medir efectividad de influencers

**Escenario:** Le pagas a 3 influencers para que promocionen EasyOrder.

**URLs personalizadas:**
```
Influencer A (100k followers):
https://easyorder.mx/?utm_source=instagram&utm_medium=influencer&utm_campaign=influencers_enero&utm_content=chef_maria

Influencer B (50k followers):
https://easyorder.mx/?utm_source=instagram&utm_medium=influencer&utm_campaign=influencers_enero&utm_content=restaurantero_juan

Influencer C (200k followers):
https://easyorder.mx/?utm_source=instagram&utm_medium=influencer&utm_campaign=influencers_enero&utm_content=foodie_ana
```

**Resultados:**
```
chef_maria:              $5,000 → 45 leads → CPL $111
restaurantero_juan:      $3,000 → 38 leads → CPL $78   ← MEJOR ROI
foodie_ana:              $8,000 → 52 leads → CPL $153  ← PEOR ROI
```

**Insight:** `restaurantero_juan` tiene el mejor CPL ($78) a pesar de tener menos followers.

**Acción:**
- Hacer campaña mensual con `restaurantero_juan`
- Renegociar con `foodie_ana` o no renovar

---

## 🛠️ Herramientas para Generar URLs con UTM

### 1. **Google Campaign URL Builder** (Manual)
```
https://ga-dev-tools.google/ga4/campaign-url-builder/
```

### 2. **Hoja de Cálculo de Tracking** (Recomendado)

Crea una Google Sheet con esta estructura:

| Campaña | Fuente | Medio | Contenido | URL Final |
|---------|--------|-------|-----------|-----------|
| enero_2025 | facebook | cpc | video_demo | `https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025&utm_content=video_demo` |
| enero_2025 | facebook | cpc | imagen_hero | `https://easyorder.mx/?utm_source=facebook&utm_medium=cpc&utm_campaign=enero_2025&utm_content=imagen_hero` |

**Fórmula para generar URL automáticamente:**
```excel
=CONCATENATE("https://easyorder.mx/?utm_source=",B2,"&utm_medium=",C2,"&utm_campaign=",A2,"&utm_content=",D2)
```

---

## 📋 Plantilla: Convenciones de Nomenclatura

### **utm_source** (fuente de tráfico)
```
- facebook
- instagram
- google
- linkedin
- twitter
- youtube
- tiktok
- whatsapp
- email_mailchimp
- email_sendgrid
- proveedor_nombre
```

### **utm_medium** (tipo de tráfico)
```
- cpc          (pago)
- social       (orgánico)
- email        (correo)
- referral     (referido)
- organic      (búsqueda orgánica)
- display      (banner)
- affiliate    (afiliado)
- influencer   (influencer)
```

### **utm_campaign** (nombre de campaña)
**Formato:** `objetivo_mes_año`
```
- lanzamiento_enero_2025
- promocion_black_friday
- webinar_gestion_mesas
- referidos_q1_2025
```

### **utm_content** (variante del anuncio)
**Formato:** `tipo_descripcion`
```
- video_demo
- imagen_hero
- carrusel_beneficios
- testimonio_cliente_1
- cta_azul
- headline_corto
```

### **utm_term** (palabra clave - solo para búsquedas de pago)
```
- pos_restaurante
- menu_digital_qr
- sistema_gestion_restaurante
```

---

## 🎯 Dashboard de Métricas Clave (KPIs)

### Métricas por Campaña:

```
┌────────────────────────────────────────────────────────┐
│ CAMPAÑA: enero_2025                                    │
├────────────────────────────────────────────────────────┤
│ 📊 Tráfico                                             │
│   Sessions:              2,450                         │
│   Users:                 2,100                         │
│   Bounce Rate:           35%                           │
│                                                        │
│ 💰 Conversiones                                        │
│   Leads:                 125                           │
│   Conversion Rate:       5.1%                          │
│   CPL:                   $120                          │
│                                                        │
│ 🎯 Engagement                                          │
│   Avg. Time on Site:     3:45                          │
│   Pages per Session:     4.2                           │
│   Scroll Depth (avg):    68%                           │
│                                                        │
│ 💵 ROI                                                 │
│   Gasto:                 $15,000                       │
│   Ingresos estimados:    $62,820                       │
│   ROI:                   318.8%                        │
└────────────────────────────────────────────────────────┘
```

---

## 🚀 Plan de Acción: Primeras 2 Semanas

### Semana 1: Setup
- [ ] Crear convenciones de nomenclatura para tu equipo
- [ ] Crear Google Sheet con plantilla de URLs
- [ ] Agregar UTM a todas las campañas activas
- [ ] Configurar captura de UTM en el sitio (ver ANALISIS_SISTEMA_ANALITICA.md)

### Semana 2: Análisis
- [ ] Revisar datos en Facebook Events Manager
- [ ] Revisar datos en Google Analytics
- [ ] Identificar top 3 campañas por conversión
- [ ] Identificar bottom 3 campañas (candidatas a pausar)
- [ ] Calcular ROI por campaña

### A partir de Semana 3: Optimización
- [ ] Aumentar presupuesto en campañas top
- [ ] Pausar campañas con CPL > $200
- [ ] Crear variantes de anuncios ganadores
- [ ] Testear nuevos contenidos basados en insights

---

## 📞 Preguntas Frecuentes

### ¿Qué pasa si no agrego UTM a una campaña?
❌ No podrás rastrearla → No sabrás si funciona → Desperdiciarás dinero.

### ¿Puedo cambiar los UTM de una campaña activa?
⚠️ **No recomendado.** Los datos históricos se perderán. Mejor crear campaña nueva.

### ¿Cuántas variantes de anuncio debo testear?
✅ **Recomendado:** 2-3 variantes por campaña (A/B testing).

### ¿Con qué frecuencia debo revisar los datos?
✅ **Campañas con presupuesto alto:** Diariamente
✅ **Campañas orgánicas:** Semanalmente
✅ **Análisis profundo:** Mensualmente

---

## 🏁 Siguiente Paso

Ahora que entiendes cómo funcionan los UTM, el siguiente paso es:

👉 **Implementar captura automática de UTM en tu sitio**

Ve al archivo `ANALISIS_SISTEMA_ANALITICA.md` para ver:
- Cómo crear el hook `useUTMTracking`
- Qué archivos modificar
- Cómo vincular UTM con conversiones

---

**Documento creado:** 2024-11-13
**Última actualización:** 2024-11-13
**Versión:** 1.0

