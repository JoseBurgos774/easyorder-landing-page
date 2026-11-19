# Imagen de la app Next.js (SSR) para el ambiente dev de Railway.
#
# Por que un Dockerfile: es SSR (`next build` + servidor Node). Sin Dockerfile, Railpack tiene
# que adivinar provider y comando de arranque, y eso ya fallo en los SPAs.
#
# Las NEXT_PUBLIC_* se declaran como ARG porque Next las inlinea EN EL BUILD; Railway expone
# las variables del servicio como build args. Las de servidor van como variable del servicio.

# Imagen de la app Next.js (SSR) para el ambiente de PRODUCCION en Railway.
#
# Railway construye esta imagen cuando se mergea el workflow deploy-railway-prod.yml. Sin
# Dockerfile, el builder elegido (Railpack) intenta adivinar el provider y falla: en la raiz
# hay un requirements.txt con paquetes de npm y las apps Next no exponen un start command
# obvio.
#
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --legacy-peer-deps --include=dev --no-audit --no-fund

FROM node:20-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG NEXT_PUBLIC_ADMINISTRACION_URL
ARG NEXT_PUBLIC_ADMIN_URL
ARG NEXT_PUBLIC_ANALYTICS_API_KEY
ARG NEXT_PUBLIC_ANALYTICS_API_URL
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_AUTH_SERVICE_URL
ARG NEXT_PUBLIC_COCINA_URL
ARG NEXT_PUBLIC_DEMO_URL
ARG NEXT_PUBLIC_FB_PIXEL_ID
ARG NEXT_PUBLIC_FORM_SERVICE_URL
ARG NEXT_PUBLIC_GA_ID
ARG NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
ARG NEXT_PUBLIC_MAPTILER_API_KEY
ARG NEXT_PUBLIC_MAP_CENTER_LAT
ARG NEXT_PUBLIC_MAP_CENTER_LNG
ARG NEXT_PUBLIC_MAP_ZOOM
ARG NEXT_PUBLIC_MESEROS_URL
ARG NEXT_PUBLIC_MESERO_URL
ARG NEXT_PUBLIC_STATUS_SERVICE_URL
ARG NEXT_PUBLIC_STRIPE_SERVICE_URL
ARG NEXT_PUBLIC_SUPPORT_SOCKET_URL
ARG VITE_EMAILJS_PUBLIC_KEY
ARG VITE_EMAILJS_SERVICE_ID
ARG VITE_EMAILJS_TEMPLATE_ID

ENV NEXT_PUBLIC_ADMINISTRACION_URL=$NEXT_PUBLIC_ADMINISTRACION_URL \
    NEXT_PUBLIC_ADMIN_URL=$NEXT_PUBLIC_ADMIN_URL \
    NEXT_PUBLIC_ANALYTICS_API_KEY=$NEXT_PUBLIC_ANALYTICS_API_KEY \
    NEXT_PUBLIC_ANALYTICS_API_URL=$NEXT_PUBLIC_ANALYTICS_API_URL \
    NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_AUTH_SERVICE_URL=$NEXT_PUBLIC_AUTH_SERVICE_URL \
    NEXT_PUBLIC_COCINA_URL=$NEXT_PUBLIC_COCINA_URL \
    NEXT_PUBLIC_DEMO_URL=$NEXT_PUBLIC_DEMO_URL \
    NEXT_PUBLIC_FB_PIXEL_ID=$NEXT_PUBLIC_FB_PIXEL_ID \
    NEXT_PUBLIC_FORM_SERVICE_URL=$NEXT_PUBLIC_FORM_SERVICE_URL \
    NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID \
    NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=$NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION \
    NEXT_PUBLIC_MAPTILER_API_KEY=$NEXT_PUBLIC_MAPTILER_API_KEY \
    NEXT_PUBLIC_MAP_CENTER_LAT=$NEXT_PUBLIC_MAP_CENTER_LAT \
    NEXT_PUBLIC_MAP_CENTER_LNG=$NEXT_PUBLIC_MAP_CENTER_LNG \
    NEXT_PUBLIC_MAP_ZOOM=$NEXT_PUBLIC_MAP_ZOOM \
    NEXT_PUBLIC_MESEROS_URL=$NEXT_PUBLIC_MESEROS_URL \
    NEXT_PUBLIC_MESERO_URL=$NEXT_PUBLIC_MESERO_URL \
    NEXT_PUBLIC_STATUS_SERVICE_URL=$NEXT_PUBLIC_STATUS_SERVICE_URL \
    NEXT_PUBLIC_STRIPE_SERVICE_URL=$NEXT_PUBLIC_STRIPE_SERVICE_URL \
    NEXT_PUBLIC_SUPPORT_SOCKET_URL=$NEXT_PUBLIC_SUPPORT_SOCKET_URL

# Solo NEXT_PUBLIC_API_URL es obligatoria: sin ella el bundle queda sin API y la app no
# carga datos. Las demas solo se avisan: si falta alguna, la parte que la usa queda
# apuntando a undefined, pero el deploy no se frena por eso (en dev es peor frenar que avisar).
RUN if [ -z "$NEXT_PUBLIC_API_URL" ]; then \
      echo "ERROR: falta el build arg NEXT_PUBLIC_API_URL (variable del servicio en Railway)"; \
      exit 1; \
    fi
RUN for v in NEXT_PUBLIC_AUTH_SERVICE_URL; do \
      eval "val=\$$v"; \
      if [ -z "$val" ]; then echo "AVISO: build arg vacio: $v (la seccion que lo usa queda sin configurar)"; fi; \
    done

# Build en produccion: en development Next no minifica igual.
    NEXT_PUBLIC_SUPPORT_SOCKET_URL=$NEXT_PUBLIC_SUPPORT_SOCKET_URL \
    VITE_EMAILJS_PUBLIC_KEY=$VITE_EMAILJS_PUBLIC_KEY \
    VITE_EMAILJS_SERVICE_ID=$VITE_EMAILJS_SERVICE_ID \
    VITE_EMAILJS_TEMPLATE_ID=$VITE_EMAILJS_TEMPLATE_ID

RUN if [ -z "$NEXT_PUBLIC_API_URL" ]; then echo "ERROR: falta el build arg NEXT_PUBLIC_API_URL"; exit 1; fi

ENV NODE_ENV=production
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# OJO: en la rama dev esta app NO usa `output: "standalone"` (se retiro el 2026-11-02; el
# comentario de next.config.mjs lo explica). Por eso la imagen lleva .next + dependencias de
# produccion y arranca con `next start`, que respeta el PORT que inyecta Railway. En stage y
# main el standalone sigue activo, por eso alli el Dockerfile es distinto.
COPY package*.json ./
RUN npm ci --omit=dev --legacy-peer-deps --no-audit --no-fund

COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.mjs ./next.config.mjs

EXPOSE 3000
CMD ["npx", "next", "start"]
# output: standalone -> el server.js respeta el PORT de Railway.
COPY --from=build /app/public ./public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
