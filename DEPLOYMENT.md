# 🚀 Guía de Deployment - EasyOrder Landing Page

## 📦 Información del Repositorio

**Bitbucket**: https://bitbucket.org/nexgensystems/easyorder-landing-pagev2.git
**Rama principal**: `main`
**Último commit**: `b2e4ac3` - Landing page EasyOrder con Next.js 16 - Build completo

---

## 🌐 Deployment en Vercel (Recomendado)

### Opción 1: Deploy desde Bitbucket

1. Ve a [vercel.com](https://vercel.com)
2. Click en "Add New Project"
3. Conecta tu cuenta de Bitbucket
4. Selecciona el repositorio: `nexgensystems/easyorder-landing-pagev2`
5. Configuración:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

6. **Variables de Entorno**:
   ```env
   NEXT_PUBLIC_GA_ID=G-K7QHW7RJ6S
   NEXT_PUBLIC_API_URL=https://api.easyorder.mx
   NEXT_PUBLIC_DEMO_URL=https://demo.easyorder.mx
   ```

7. Click en "Deploy"

### Opción 2: Deploy desde CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Hacer login
vercel login

# Deployar
vercel

# Para producción
vercel --prod
```

---

## 🔧 Deployment en Netlify

### Deploy desde UI

1. Ve a [netlify.com](https://netlify.com)
2. Click en "Add new site" → "Import an existing project"
3. Conecta Bitbucket
4. Selecciona: `nexgensystems/easyorder-landing-pagev2`
5. Configuración:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Branch**: `main`

6. **Environment variables**:
   ```env
   NEXT_PUBLIC_GA_ID=G-K7QHW7RJ6S
   NEXT_PUBLIC_API_URL=https://api.easyorder.mx
   NEXT_PUBLIC_DEMO_URL=https://demo.easyorder.mx
   ```

### Deploy desde CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy a producción
netlify deploy --prod
```

---

## ☁️ Deployment en AWS Amplify

### Pasos

1. Ve a AWS Amplify Console
2. Click en "New app" → "Host web app"
3. Conecta Bitbucket
4. Selecciona el repositorio
5. Build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

---

## 🐳 Deployment con Docker

### Dockerfile

```dockerfile
FROM node:20-alpine AS base

# Dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3002
ENV PORT 3002
CMD ["node", "server.js"]
```

### Docker Compose

```yaml
version: '3.8'
services:
  easyorder-landing:
    build: .
    ports:
      - "3002:3002"
    environment:
      - NEXT_PUBLIC_GA_ID=G-K7QHW7RJ6S
      - NEXT_PUBLIC_API_URL=https://api.easyorder.mx
      - NEXT_PUBLIC_DEMO_URL=https://demo.easyorder.mx
```

---

## 🔐 Variables de Entorno

### Producción

Asegúrate de configurar estas variables en tu plataforma de hosting:

```env
# Google Analytics
NEXT_PUBLIC_GA_ID=G-K7QHW7RJ6S

# API URLs
NEXT_PUBLIC_API_URL=https://api.easyorder.mx
NEXT_PUBLIC_DEMO_URL=https://demo.easyorder.mx
```

---

## ⚙️ Post-Deployment

### 1. Verificar DNS

Configura tus registros DNS para apuntar a tu hosting:

**Vercel**:
```
CNAME: www.easyorder.mx → cname.vercel-dns.com
A: easyorder.mx → 76.76.21.21
```

**Netlify**:
```
CNAME: www.easyorder.mx → [your-site].netlify.app
A: easyorder.mx → 75.2.60.5
```

### 2. Configurar Dominio Personalizado

En tu plataforma de hosting:
1. Ve a Settings → Domains
2. Add domain: `easyorder.mx`
3. Add domain: `www.easyorder.mx`
4. Espera verificación DNS (5-30 minutos)
5. SSL automático se generará

### 3. Verificar Google Analytics

1. Ve a [analytics.google.com](https://analytics.google.com)
2. Selecciona property: G-K7QHW7RJ6S
3. Realtime → verifica tráfico en vivo

### 4. Verificar SEO

```bash
# Sitemap
https://easyorder.mx/sitemap.xml

# Robots.txt
https://easyorder.mx/robots.txt

# Schema.org
View source → buscar "application/ld+json"
```

---

## 📊 Monitoring Post-Deploy

### Google Search Console

1. Ve a [search.google.com/search-console](https://search.google.com/search-console)
2. Add property: `easyorder.mx`
3. Verify ownership (DNS o HTML tag)
4. Submit sitemap: `https://easyorder.mx/sitemap.xml`

### Performance Monitoring

```bash
# Lighthouse
npm install -g lighthouse
lighthouse https://easyorder.mx --view

# Web Vitals
# Vercel Analytics (automático si usas Vercel)
# O instalar @vercel/analytics manualmente
```

---

## 🔄 CI/CD

### GitHub Actions (si migras a GitHub)

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run test # si tienes tests
```

### Bitbucket Pipelines

```yaml
pipelines:
  default:
    - step:
        name: Build and Deploy
        caches:
          - node
        script:
          - npm install
          - npm run build
          - npm run test
```

---

## ✅ Checklist Pre-Deploy

- [ ] Build de producción exitoso (`npm run build`)
- [ ] Variables de entorno configuradas
- [ ] Dominios DNS configurados
- [ ] SSL/HTTPS habilitado
- [ ] Google Analytics verificado
- [ ] Sitemap enviado a Google Search Console
- [ ] Performance > 90 en Lighthouse
- [ ] Probado en múltiples dispositivos
- [ ] Probado en múltiples navegadores

---

## 📞 Soporte

Para problemas de deployment:
- **Email**: hola@easyorder.mx
- **Bitbucket**: https://bitbucket.org/nexgensystems/
- **Documentación Next.js**: https://nextjs.org/docs/deployment

---

**Última actualización**: 30 de Octubre, 2025
**Versión**: 2.0.0
**Framework**: Next.js 16.0.1

