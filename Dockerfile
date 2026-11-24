<<<<<<< HEAD
# Imagen de easyorder-landing-page (Next.js con SSR) para el ambiente stage de Railway.
=======
# Imagen de la app Next.js (SSR) para el ambiente dev de Railway.
#
# Por que un Dockerfile: es SSR (`next build` + servidor Node). Sin Dockerfile, Railpack tiene
# que adivinar provider y comando de arranque, y eso ya fallo en los SPAs.
#
# Las NEXT_PUBLIC_* se declaran como ARG porque Next las inlinea EN EL BUILD; Railway expone
# las variables del servicio como build args. Las de servidor van como variable del servicio.

# Imagen de la app Next.js (SSR) para el ambiente de PRODUCCION en Railway.
>>>>>>> origin/main
#
# Esta app YA tiene `output: "standalone"` en next.config.mjs, asi que la imagen final es chica:
# se copia `.next/standalone` (que trae su propio server.js y solo las dependencias usadas) y
# `.next/static` + `public`, y se arranca con `node server.js`.
#
# Por que un Dockerfile y no Nixpacks/Railpack: es SSR, y sin Dockerfile hay que adivinar el
# provider y el start command. Ademas el repo define `start: next start -p 3002` con puerto fijo,
# que no es lo que queremos en un contenedor (ahi manda el PORT que inyecta Railway).
#
# Las NEXT_PUBLIC_* se declaran como ARG porque Next las inlinea EN EL BUILD; Railway expone las
# variables del servicio como build args. Las de servidor (FB_ACCESS_TOKEN,
# DEMO_FORM_SERVICE_URL) NO son build args: van como variables del servicio y se leen en runtime.

FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
# --legacy-peer-deps: el arbol mezcla versiones de React/Next con peers que no coinciden.
RUN npm ci --legacy-peer-deps --include=dev --no-audit --no-fund

FROM node:20-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_AUTH_SERVICE_URL
ARG NEXT_PUBLIC_FORM_SERVICE_URL
ARG NEXT_PUBLIC_SUPPORT_SOCKET_URL
ARG NEXT_PUBLIC_STATUS_SERVICE_URL
ARG NEXT_PUBLIC_STRIPE_SERVICE_URL
ARG NEXT_PUBLIC_ADMIN_URL
ARG NEXT_PUBLIC_ADMINISTRACION_URL
ARG NEXT_PUBLIC_MESERO_URL
ARG NEXT_PUBLIC_MESEROS_URL
ARG NEXT_PUBLIC_COCINA_URL
ARG NEXT_PUBLIC_DEMO_URL
ARG NEXT_PUBLIC_ANALYTICS_API_URL
ARG NEXT_PUBLIC_ANALYTICS_API_KEY
ARG NEXT_PUBLIC_GA_ID
ARG NEXT_PUBLIC_FB_PIXEL_ID
ARG NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
ARG NEXT_PUBLIC_MAPTILER_API_KEY
ARG NEXT_PUBLIC_MAP_CENTER_LAT
ARG NEXT_PUBLIC_MAP_CENTER_LNG
ARG NEXT_PUBLIC_MAP_ZOOM
ARG NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
ARG NEXT_PUBLIC_EMAILJS_SERVICE_ID
ARG NEXT_PUBLIC_EMAILJS_TEMPLATE_ID

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    NEXT_PUBLIC_AUTH_SERVICE_URL=$NEXT_PUBLIC_AUTH_SERVICE_URL \
    NEXT_PUBLIC_FORM_SERVICE_URL=$NEXT_PUBLIC_FORM_SERVICE_URL \
    NEXT_PUBLIC_SUPPORT_SOCKET_URL=$NEXT_PUBLIC_SUPPORT_SOCKET_URL \
    NEXT_PUBLIC_STATUS_SERVICE_URL=$NEXT_PUBLIC_STATUS_SERVICE_URL \
    NEXT_PUBLIC_STRIPE_SERVICE_URL=$NEXT_PUBLIC_STRIPE_SERVICE_URL \
    NEXT_PUBLIC_ADMIN_URL=$NEXT_PUBLIC_ADMIN_URL \
    NEXT_PUBLIC_ADMINISTRACION_URL=$NEXT_PUBLIC_ADMINISTRACION_URL \
    NEXT_PUBLIC_MESERO_URL=$NEXT_PUBLIC_MESERO_URL \
    NEXT_PUBLIC_MESEROS_URL=$NEXT_PUBLIC_MESEROS_URL \
    NEXT_PUBLIC_COCINA_URL=$NEXT_PUBLIC_COCINA_URL \
    NEXT_PUBLIC_DEMO_URL=$NEXT_PUBLIC_DEMO_URL \
    NEXT_PUBLIC_ANALYTICS_API_URL=$NEXT_PUBLIC_ANALYTICS_API_URL \
    NEXT_PUBLIC_ANALYTICS_API_KEY=$NEXT_PUBLIC_ANALYTICS_API_KEY \
    NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID \
    NEXT_PUBLIC_FB_PIXEL_ID=$NEXT_PUBLIC_FB_PIXEL_ID \
    NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=$NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION \
    NEXT_PUBLIC_MAPTILER_API_KEY=$NEXT_PUBLIC_MAPTILER_API_KEY \
    NEXT_PUBLIC_MAP_CENTER_LAT=$NEXT_PUBLIC_MAP_CENTER_LAT \
    NEXT_PUBLIC_MAP_CENTER_LNG=$NEXT_PUBLIC_MAP_CENTER_LNG \
    NEXT_PUBLIC_MAP_ZOOM=$NEXT_PUBLIC_MAP_ZOOM \
<<<<<<< HEAD
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=$NEXT_PUBLIC_EMAILJS_PUBLIC_KEY \
    NEXT_PUBLIC_EMAILJS_SERVICE_ID=$NEXT_PUBLIC_EMAILJS_SERVICE_ID \
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=$NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
=======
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
>>>>>>> origin/main

# Las dos que dejan la landing inservible si faltan (API y auth). El resto son opcionales y solo
# se avisan: sin GOOGLE_SITE_VERIFICATION o sin GA_ID la pagina funciona igual.
RUN if [ -z "$NEXT_PUBLIC_API_URL" ] || [ -z "$NEXT_PUBLIC_AUTH_SERVICE_URL" ]; then \
      echo "ERROR: faltan build args criticos (NEXT_PUBLIC_API_URL / NEXT_PUBLIC_AUTH_SERVICE_URL)"; \
      exit 1; \
    fi
RUN for v in NEXT_PUBLIC_FORM_SERVICE_URL NEXT_PUBLIC_SUPPORT_SOCKET_URL NEXT_PUBLIC_MESERO_URL NEXT_PUBLIC_MESEROS_URL NEXT_PUBLIC_COCINA_URL NEXT_PUBLIC_ADMIN_URL NEXT_PUBLIC_STATUS_SERVICE_URL NEXT_PUBLIC_STRIPE_SERVICE_URL; do \
      eval "val=\$$v"; \
      if [ -z "$val" ]; then echo "AVISO: build arg vacio: $v (la seccion que lo usa queda apuntando a undefined)"; fi; \
    done

ENV NODE_ENV=production
# `postbuild: next-sitemap` corre solo con `npm run build`; sin SITE_URL usa el default del config.
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
<<<<<<< HEAD
# Railway inyecta PORT y el server.js de standalone lo respeta (el `-p 3002` de package.json es
# solo para desarrollo local).
ENV PORT=3000

=======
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
>>>>>>> origin/main
COPY --from=build /app/public ./public
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
