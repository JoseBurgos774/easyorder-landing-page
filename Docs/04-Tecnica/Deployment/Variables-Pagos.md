# Variables de pagos — fuente única

Este documento es el **único** lugar donde se declara la dirección del servicio de
pagos y las variables que la landing necesita para cobrar. Si otro documento o
comentario dice otra cosa, manda este.

Última revisión: 2026-10-26 (T6).

## Variables

| Variable | Ámbito | Producción | Staging | Para qué |
|---|---|---|---|---|
| `STRIPE_SERVICE_URL` | servidor | `https://stripe.easyorder.mx` | `https://stripe-staging.easyorder.mx` | Crear la sesión de Checkout y consultar el estado del pago |
| `CORE_SERVICE_URL` | servidor | `https://api.easyorder.mx` | (el de staging de core) | Catálogo de planes: precios y días de prueba |
| `INTERNAL_MICROSERVICES_SECRET` | servidor | (secreto, AWS/Amplify) | (secreto) | Llave entre servicios; la misma que usan core y auth-service |

Opcionales (tienen valores por defecto y no hace falta tocarlas):

| Variable | Default | Para qué |
|---|---|---|
| `INTERNAL_HTTP_TIMEOUT_MS` | `5000` | Timeout de las llamadas internas |
| `CHECKOUT_TIMEOUT_MS` | `12000` | Timeout al crear la sesión de Checkout |
| `PAGO_ESTADO_TIMEOUT_MS` | `6000` | Timeout al verificar una compra |
| `PLANES_CACHE_TTL_MS` | `60000` | Caché del catálogo en el proceso |

### Por qué son de servidor y no `NEXT_PUBLIC_*`

La landing ya no habla con el servicio de pagos desde el navegador. Lo hace a través
de tres route handlers del propio sitio:

- `GET /api/planes` → catálogo de precios (core).
- `POST /api/checkout` → crea la sesión de Checkout (stripe-service).
- `GET /api/pago/estado?session_id=…` → verifica la compra antes de celebrarla.

Esos handlers corren en el servidor y son los únicos que leen las variables de arriba.
Si alguna faltara:

- **precios**: la página muestra "No disponible" en lugar de un monto viejo;
- **checkout**: responde 503 con un mensaje legible (no se cobra a ciegas);
- **estado del pago**: se muestra el mensaje neutro "estamos confirmando tu pago".

`NEXT_PUBLIC_STRIPE_SERVICE_URL` quedó **obsoleta**: ya nada la lee. Se deja fuera de
`.env.example` para que no se vuelva a configurar por error en el bundle.

## Dónde se configuran

En **AWS Amplify** (consola del app, *Environment variables*) como variables de
entorno del entorno correspondiente. No se ponen en `amplify.yml`: son de runtime y no
de build, y ese archivo no debe llevar secretos.

No se modificó `amplify.yml` (regla del repo: la IA no toca infraestructura). Si el
equipo prefiere dejarlas versionadas por entorno, el cambio va en la consola de
Amplify, no en el repositorio.

## Historia (por qué existe este documento)

Había dos valores distintos para la misma cosa en la documentación:

- `Docs/04-Tecnica/Arquitectura/Microservicios.md` decía `stripe-service.easyorder.mx`;
- `Docs/04-Tecnica/Deployment/Checklist.md` decía `stripe.easyorder.mx`.

Y el código usaba `NEXT_PUBLIC_STRIPE_SERVICE_URL` con respaldo `http://localhost:3001`:
si la variable no estaba cargada en producción, el sitio apuntaba a localhost en
silencio. Ahora hay un solo valor, en un solo documento, y ya no hay respaldo a
localhost: sin variable, el checkout falla con un error legible.

## Pendiente de integración (bloquea parte del criterio de T6)

`GET /api/pago/estado` depende de `GET /api/stripe/session/:sessionId` del servicio de
pagos, que hoy está **deshabilitada** (comentada en `src/routes/stripe.js` por T1). Con
la ruta apagada, toda vuelta de la pasarela cae en `no_verificable` y la landing muestra
el mensaje neutro: nunca un "pago exitoso" falso, pero tampoco la confirmación real.
Para cerrarlo hay que reactivar esa ruta (T1) y verificarla con una sesión de prueba.
