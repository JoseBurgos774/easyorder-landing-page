# Variables de pagos — fuente única

Este documento es el **único** lugar donde se declara la dirección del servicio de
pagos y las variables que la landing necesita. Si otro documento o comentario dice
otra cosa, manda este.

Última revisión: 2026-11-03. El cobro dejó de necesitar la llave interna; ver
«Pagos sin llave» más abajo.

## Variables

| Variable | Ámbito | Producción | Staging | Para qué |
|---|---|---|---|---|
| `STRIPE_SERVICE_URL` | servidor | `https://stripe.easyorder.mx` | `https://stripe-staging.easyorder.mx` | Llamar a las rutas **públicas** de pago: crear la sesión de Checkout y consultar su estado |
| `NEXT_PUBLIC_STRIPE_SERVICE_URL` | público | (mismo valor) | (mismo valor) | **Respaldo** de la anterior cuando el proceso no recibe las variables de servidor |
| `CORE_SERVICE_URL` | servidor | `https://api.easyorder.mx` | (el de staging de core) | Catálogo de planes: precios y días de prueba |
| `INTERNAL_MICROSERVICES_SECRET` | servidor | (secreto) | (secreto) | Otras integraciones entre servicios. **Los pagos ya no la usan** |

Opcionales (tienen valores por defecto y no hace falta tocarlas):

| Variable | Default | Para qué |
|---|---|---|
| `INTERNAL_HTTP_TIMEOUT_MS` | `5000` | Timeout de las llamadas internas |
| `CHECKOUT_TIMEOUT_MS` | `12000` | Timeout al crear la sesión de Checkout |
| `PAGO_ESTADO_TIMEOUT_MS` | `6000` | Timeout al verificar una compra |
| `PLANES_CACHE_TTL_MS` | `60000` | Caché del catálogo en el proceso |

## Pagos sin llave (2026-11-03)

El alojamiento de este sitio **no entrega las variables de servidor al proceso**.
Comprobado con `/api/diagnostico`: `INTERNAL_MICROSERVICES_SECRET` llega vacía. Por eso
el checkout no podía funcionar: el servicio de pagos la exige en sus rutas internas.

La solución no fue conseguir que la variable llegue, sino dejar de necesitarla:

- `POST /api/checkout` → `POST /api/stripe/public/checkout` (`sinLlave: true`)
- `GET /api/pago/estado` → `GET /api/stripe/public/sesion/:id` (`sinLlave: true`)

Esas dos rutas del servicio de pagos no piden llave y aceptan solo una lista blanca de
campos (`planId`, `billingCycle`, `email`). El contrato completo está en
`easyorder-stripe-service/docs/PAGOS-PUBLICOS.md`.

Consecuencia: **el sitio ya no necesita ninguna credencial para cobrar.** Las rutas
internas del servicio no se tocaron y siguen exigiendo la llave: son la vuelta atrás.

## Por qué las URLs siguen siendo variables y no valores en el código

Los tres route handlers que hablan con los servicios son:

- `GET /api/planes` → catálogo de precios (core).
- `POST /api/checkout` → crea la sesión de Checkout (stripe-service).
- `GET /api/pago/estado?session_id=…` → verifica la compra antes de celebrarla.

Corren en el servidor, pero eso no basta: si la variable de servidor no llega al
proceso, el handler no tiene a dónde llamar. Por eso la URL tiene respaldo con prefijo
público. Una URL no es un secreto: incrustarla en el bundle no expone nada. Un
**secreto** sí, y por eso `INTERNAL_MICROSERVICES_SECRET` no tiene variante
`NEXT_PUBLIC_` y los pagos dejaron de usarla.

Si falta todo:

- **precios**: la página muestra "No disponible" en lugar de un monto viejo;
- **checkout**: responde 503 con un mensaje legible (no se cobra a ciegas);
- **estado del pago**: se muestra el mensaje neutro "estamos confirmando tu pago".

## Dónde se configuran

En el panel de variables de entorno del hosting correspondiente. El repositorio no las
versiona: son de runtime y no de build, y ese archivo no debe llevar secretos. No se
tocó ningún archivo de infraestructura.

## Orden de despliegue

1. Servicio de pagos con `PUBLIC_CHECKOUT_ENABLED` **apagado** → no cambia nada.
2. Encenderlo en dev, con `FRONTEND_URL` apuntando al host correcto del sitio.
3. Este sitio (PR de rutas públicas).
4. Verificar en dev con el guion de `docs/PAGOS-PUBLICOS.md` del servicio de pagos.
5. Producción: solo con captcha y límites calibrados.

**Rollback**: apagar `PUBLIC_CHECKOUT_ENABLED` devuelve 404 en la creación; la
consulta de estado y los webhooks siguen. Revertir este PR devuelve el camino anterior.

## Historia (por qué existe este documento)

Había dos valores distintos para la misma cosa en la documentación:

- `Docs/04-Tecnica/Arquitectura/Microservicios.md` decía `stripe-service.easyorder.mx`;
- `Docs/04-Tecnica/Deployment/Checklist.md` decía `stripe.easyorder.mx`.

Y el código usaba `NEXT_PUBLIC_STRIPE_SERVICE_URL` con respaldo `http://localhost:3001`:
si la variable no estaba cargada en producción, el sitio apuntaba a localhost en
silencio. Ese respaldo a localhost se eliminó. En 2026-11-03 se recuperó el nombre
`NEXT_PUBLIC_STRIPE_SERVICE_URL`, ahora **sin** valor por defecto y solo como respaldo
de la variable de servidor, porque en este alojamiento las de servidor no llegan.

## Lo que queda para producción

- **Captcha**, verificado en el backend (no confiando en el resultado del navegador).
- **Límites calibrados** con tráfico real. Los contadores viven en memoria y por
  instancia: con N réplicas el tope efectivo se multiplica por N.
- **Límite global del servicio de pagos** (100 peticiones / 15 min por IP). Todo el
  tráfico del sitio llega desde una sola IP de salida, así que ese tope ya hoy puede
  cortar confirmaciones de pago en un pico. Conviene subirlo o eximir la consulta de
  estado.
