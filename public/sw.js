// Service Worker para EasyOrder PWA
// Version: 1.0.0

const CACHE_NAME = "easyorder-v1";
const RUNTIME_CACHE = "easyorder-runtime-v1";

// Archivos esenciales para cachear durante la instalación
const PRECACHE_URLS = [
  "/",
  "/favicon.png",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
  "/manifest.json",
];

// Dominios permitidos para scope_extensions
const ALLOWED_ORIGINS = [
  "https://easyorder.mx",
  "https://www.easyorder.mx",
  "https://admin.easyorder.mx",
  "https://cocina.easyorder.mx",
  "https://mesero.easyorder.mx",
  "https://demo.easyorder.mx",
];

// Instalación del Service Worker
self.addEventListener("install", (event) => {
  console.log("[SW] Installing Service Worker...");

  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("[SW] Precaching essential resources");
        return cache.addAll(PRECACHE_URLS);
      })
      .then(() => {
        // Activar inmediatamente el nuevo service worker
        return self.skipWaiting();
      }),
  );
});

// Activación del Service Worker
self.addEventListener("activate", (event) => {
  console.log("[SW] Activating Service Worker...");

  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((cacheName) => {
              // Eliminar caches antiguas
              return cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE;
            })
            .map((cacheName) => {
              console.log("[SW] Deleting old cache:", cacheName);
              return caches.delete(cacheName);
            }),
        );
      })
      .then(() => {
        // Tomar control de todas las páginas inmediatamente
        return self.clients.claim();
      }),
  );
});

// Intercepción de peticiones (Fetch)
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Solo manejar peticiones HTTP/HTTPS
  if (!request.url.startsWith("http")) {
    return;
  }

  // No interceptar llamadas de API ni mutaciones para no enmascarar
  // errores de red/CORS con respuestas 503 del service worker.
  const isApiRequest =
    url.pathname.startsWith("/api/") ||
    [
      "api.easyorder.mx",
      "dev-api.easyorder.mx",
      "auth.easyorder.mx",
      "dev-auth.easyorder.mx",
      "status.easyorder.mx",
      "dev-status.easyorder.mx",
    ].includes(url.hostname);

  if (request.method !== "GET" || isApiRequest) {
    return;
  }

  // Estrategia: Network First con fallback a Cache
  // Ideal para contenido dinámico pero con soporte offline
  event.respondWith(
    fetch(request)
      .then((response) => {
        // Si la respuesta es válida, cachearla en runtime cache
        if (response && response.status === 200 && request.method === "GET") {
          // Solo cachear recursos del mismo origen o dominios permitidos
          if (ALLOWED_ORIGINS.includes(url.origin)) {
            const responseToCache = response.clone();

            caches.open(RUNTIME_CACHE).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
        }

        return response;
      })
      .catch(() => {
        // Si falla la red, intentar obtener de cache
        return caches.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }

          // Si no hay cache, retornar página offline (si existe)
          if (request.destination === "document") {
            return caches.match("/");
          }

          // Para otros recursos, retornar error
          return new Response("Offline - No cached version available", {
            status: 503,
            statusText: "Service Unavailable",
            headers: new Headers({
              "Content-Type": "text/plain",
            }),
          });
        });
      }),
  );
});

// Manejo de mensajes desde el cliente
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }

  if (event.data && event.data.type === "CLEAR_CACHE") {
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            return caches.delete(cacheName);
          }),
        );
      })
      .then(() => {
        event.ports[0].postMessage({ cleared: true });
      });
  }
});

// Manejo de notificaciones push (para futuro)
self.addEventListener("push", (event) => {
  console.log("[SW] Push notification received");

  const options = {
    body: event.data ? event.data.text() : "Nueva notificación de easy order",
    icon: "/icon-192.png",
    badge: "/favicon.png",
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      {
        action: "explore",
        title: "Ver ahora",
      },
      {
        action: "close",
        title: "Cerrar",
      },
    ],
  };

  event.waitUntil(self.registration.showNotification("easy order", options));
});

// Manejo de clicks en notificaciones
self.addEventListener("notificationclick", (event) => {
  console.log("[SW] Notification clicked");

  event.notification.close();

  if (event.action === "explore") {
    event.waitUntil(self.clients.openWindow("/"));
  }
});

console.log("[SW] Service Worker loaded successfully");
