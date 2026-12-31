# Imagen de https://easyorder.app (Next.js con SSR). Rama web-easyorder-app: el código que corre allí desde el 16-dic-2026
# (commit 94fa25d, comprobado fichero a fichero con los mapas de la imagen) más lo que se cambió al pasarla a IONOS:
# direcciones propias, vídeos servidos por la web, sin la pasarela de conversiones de AWS y con los documentos del centro de ayuda.
#
# Reconstruir:  docker build --build-arg NEXT_PUBLIC_ANALYTICS_API_KEY=… --build-arg NEXT_PUBLIC_MAPTILER_API_KEY=… -t easyorder/web-easyorder-app:<commit> .
# Esas dos claves son las del servicio (van dentro del JavaScript que recibe el navegador); el resto son direcciones públicas y ya tienen valor aquí.
# Variables del proceso: PORT, HOSTNAME, STRIPE_SERVICE_URL, DEMO_FORM_SERVICE_URL, CORE_SERVICE_URL, INTERNAL_MICROSERVICES_SECRET, FB_ACCESS_TOKEN.
# No usa `output: "standalone"` (ver next.config.mjs): la imagen lleva `.next` completo y arranca con `next start`.

FROM node:22.24.0-alpine3.24 AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --legacy-peer-deps --include=dev --no-audit --no-fund

FROM node:22.24.0-alpine3.24 AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG NEXT_PUBLIC_ADMINISTRACION_URL
ARG NEXT_PUBLIC_ADMIN_URL=https://admin.easyorder.mx
ARG NEXT_PUBLIC_ANALYTICS_API_KEY
ARG NEXT_PUBLIC_ANALYTICS_API_URL=https://analytics.easyorder.mx/api/v1
ARG NEXT_PUBLIC_API_URL=https://api.easyorder.mx
ARG NEXT_PUBLIC_AUTH_SERVICE_URL=https://auth.easyorder.mx
ARG NEXT_PUBLIC_COCINA_URL=https://cocina.easyorder.mx
ARG NEXT_PUBLIC_DEMO_URL=https://demo.easyorder.mx
ARG NEXT_PUBLIC_FB_PIXEL_ID=1070934041749098
ARG NEXT_PUBLIC_FORM_SERVICE_URL=https://demo-form.easyorder.mx
ARG NEXT_PUBLIC_GA_ID=G-K7QHW7RJ6S
ARG NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
ARG NEXT_PUBLIC_MAPTILER_API_KEY
ARG NEXT_PUBLIC_MAP_CENTER_LAT=24.809
ARG NEXT_PUBLIC_MAP_CENTER_LNG=-107.394
ARG NEXT_PUBLIC_MAP_ZOOM=12
ARG NEXT_PUBLIC_MESEROS_URL
ARG NEXT_PUBLIC_MESERO_URL=https://mesero.easyorder.mx
ARG NEXT_PUBLIC_STATUS_SERVICE_URL
ARG NEXT_PUBLIC_STRIPE_SERVICE_URL=http://eo-stripe:3001
ARG NEXT_PUBLIC_SUPPORT_SOCKET_URL=https://api.easyorder.mx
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

# Sin estas tres la página sale sin datos, sin analítica o sin mapa: la construcción falla en vez de publicarla así.
RUN for v in NEXT_PUBLIC_API_URL NEXT_PUBLIC_ANALYTICS_API_KEY NEXT_PUBLIC_MAPTILER_API_KEY; do \
      eval "val=\$$v"; [ -n "$val" ] || { echo "ERROR: falta el build arg $v"; exit 1; }; \
    done

ENV NODE_ENV=production
RUN npm run build

FROM node:22.24.0-alpine3.24 AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev --legacy-peer-deps --no-audit --no-fund && apk upgrade --no-cache && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

COPY --from=build --chown=node:node /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.mjs ./next.config.mjs
# El centro de ayuda (/docs) lee estos .mdx del disco al atender cada petición (src/lib/docs.ts):
# sin ellos la página da 500. La comprobación hace fallar la construcción si vuelven a faltar.
COPY --from=build /app/src/content ./src/content
RUN [ "$(find src/content/docs -name '*.mdx' | wc -l)" -gt 0 ] || { echo "ERROR: faltan los .mdx del centro de ayuda"; exit 1; }

EXPOSE 3000
USER node
# `next start` lee PORT.
CMD ["node", "node_modules/next/dist/bin/next", "start"]
