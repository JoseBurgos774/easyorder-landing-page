# Imagen de easyorder-landing-page (Next.js con SSR) para Railway.
#
# Por que un Dockerfile: es SSR (`next build` + servidor Node). Sin Dockerfile, el builder
# (Railpack/Nixpacks) tiene que adivinar provider y comando de arranque, y eso ya fallo antes.
#
# Las NEXT_PUBLIC_* se declaran como ARG porque Next las inlinea EN EL BUILD; Railway expone
# las variables del servicio como build args. Las de servidor van como variable del servicio.
#
# OJO: esta app NO usa `output: "standalone"`. Se retiro el 2026-11-02 (ver next.config.mjs):
# con standalone el proceso no recibia las variables de entorno de Amplify. Por eso la imagen
# final lleva `.next` completo + dependencias de produccion y arranca con `next start`, que
# respeta el PORT que inyecta Railway.

FROM node:22.24.0-alpine3.24 AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --legacy-peer-deps --include=dev --no-audit --no-fund

FROM node:22.24.0-alpine3.24 AS build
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
    NEXT_PUBLIC_SUPPORT_SOCKET_URL=$NEXT_PUBLIC_SUPPORT_SOCKET_URL \
    VITE_EMAILJS_PUBLIC_KEY=$VITE_EMAILJS_PUBLIC_KEY \
    VITE_EMAILJS_SERVICE_ID=$VITE_EMAILJS_SERVICE_ID \
    VITE_EMAILJS_TEMPLATE_ID=$VITE_EMAILJS_TEMPLATE_ID

# Solo NEXT_PUBLIC_API_URL es obligatoria: sin ella el bundle queda sin API y la app no carga
# datos. Las demas solo se avisan: si falta alguna, la parte que la usa queda apuntando a
# undefined, pero el deploy no se frena por eso.
RUN if [ -z "$NEXT_PUBLIC_API_URL" ]; then \
      echo "ERROR: falta el build arg NEXT_PUBLIC_API_URL (variable del servicio en Railway)"; \
      exit 1; \
    fi
RUN for v in NEXT_PUBLIC_AUTH_SERVICE_URL; do \
      eval "val=\$$v"; \
      if [ -z "$val" ]; then echo "AVISO: build arg vacio: $v"; fi; \
    done

ENV NODE_ENV=production
RUN npm run build

FROM node:22.24.0-alpine3.24 AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev --legacy-peer-deps --no-audit --no-fund

COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.mjs ./next.config.mjs
# El centro de ayuda (/docs) lee estos .mdx del disco al atender cada petición (src/lib/docs.ts):
# sin ellos la página da 500. La comprobación hace fallar la construcción si vuelven a faltar.
COPY --from=build /app/src/content ./src/content
RUN [ "$(find src/content/docs -name '*.mdx' | wc -l)" -gt 0 ] || { echo "ERROR: faltan los .mdx del centro de ayuda"; exit 1; }

EXPOSE 3000
# `next start` lee el PORT que inyecta Railway. No fijar puerto aqui.
CMD ["npx", "next", "start"]
