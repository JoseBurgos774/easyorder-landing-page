# Imagen de la app Next.js (SSR) para el ambiente dev de Railway.
#
# Por que un Dockerfile: es SSR (`next build` + servidor Node). Sin Dockerfile, Railpack tiene
# que adivinar provider y comando de arranque, y eso ya fallo en los SPAs.
#
# Las NEXT_PUBLIC_* se declaran como ARG porque Next las inlinea EN EL BUILD; Railway expone
# las variables del servicio como build args. Las de servidor van como variable del servicio.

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

RUN for v in NEXT_PUBLIC_API_URL NEXT_PUBLIC_AUTH_SERVICE_URL; do \
      eval "val=\$$v"; \
      if [ -z "$val" ]; then echo "ERROR: falta el build arg $v (variable del servicio en Railway)"; exit 1; fi; \
    done

# Build en produccion: en development Next no minifica igual.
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
