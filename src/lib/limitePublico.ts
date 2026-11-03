/**
 * Límite por visitante del checkout público.
 *
 * Por qué vive aquí y no en el servicio de pagos: todas las llamadas al servicio
 * salen del servidor de este sitio, así que desde allí la "IP del visitante" es
 * la IP de salida del alojamiento, compartida por todos. Un límite por IP en el
 * servicio sería un tope para el sitio entero. Aquí sí se ve la IP del visitante.
 *
 * LIMITACIÓN CONOCIDA: los contadores viven en la memoria del proceso. Se
 * pierden al reiniciar y con varias instancias el tope efectivo se multiplica.
 * No es un control de seguridad: es un amortiguador para que un bucle o un
 * script no abra cientos de sesiones. El control real antes de producción es el
 * captcha, verificado en el backend.
 */

const VENTANA_IP_MS = 10 * 60 * 1000;
const MAX_POR_IP = 10;

const VENTANA_CORREO_MS = 60 * 60 * 1000;
const MAX_POR_CORREO = 3;

// Techo de entradas por mapa. Sin él, un script que rote correos o cabeceras
// hace crecer la memoria del proceso sin límite. Al llegar se descartan las
// entradas vencidas y después las más antiguas: es la contrapartida de tener un
// amortiguador en memoria y no un almacén compartido.
const TOPE_ENTRADAS = 2000;

interface Registro {
  inicio: number;
  cuenta: number;
  ventanaMs: number;
}

const porIp = new Map<string, Registro>();
const porCorreo = new Map<string, Registro>();

const purgarVencidos = (mapa: Map<string, Registro>, ahora: number) => {
  for (const [entrada, registro] of mapa) {
    if (ahora - registro.inicio >= registro.ventanaMs) mapa.delete(entrada);
  }
};

/**
 * Se ejecuta solo al cruzar el techo: así el coste por petición es O(1) y no
 * un recorrido del mapa entero cada vez.
 */
const mantener = (mapa: Map<string, Registro>, ahora: number) => {
  if (mapa.size <= TOPE_ENTRADAS) return;

  purgarVencidos(mapa, ahora);

  if (mapa.size <= TOPE_ENTRADAS) return;

  // Map conserva el orden de inserción: se va lo más antiguo primero.
  for (const clave of mapa.keys()) {
    if (mapa.size <= TOPE_ENTRADAS) break;
    mapa.delete(clave);
  }
};

const consumir = (
  mapa: Map<string, Registro>,
  clave: string,
  max: number,
  ventanaMs: number,
  ahora: number,
): { permitido: boolean; reintentarEnSegundos: number | null } => {
  mantener(mapa, ahora);

  const registro = mapa.get(clave);

  if (!registro || ahora - registro.inicio >= ventanaMs) {
    mapa.set(clave, { inicio: ahora, cuenta: 1, ventanaMs });
    // La entrada recién creada puede ser la que pase del techo.
    mantener(mapa, ahora);
    return { permitido: true, reintentarEnSegundos: null };
  }

  if (registro.cuenta >= max) {
    return {
      permitido: false,
      reintentarEnSegundos: Math.ceil(
        (registro.ventanaMs - (ahora - registro.inicio)) / 1000,
      ),
    };
  }

  registro.cuenta += 1;
  return { permitido: true, reintentarEnSegundos: null };
};

/**
 * IP del visitante según el alojamiento. Se toma la ÚLTIMA entrada de
 * `x-forwarded-for`: es la que añade el proxy, no la que puede inventarse el
 * cliente al principio de la cadena. Aun así es solo para limitar: aquí no se
 * autentica a nadie con esto.
 */
export const ipDelVisitante = (cabeceras: Headers): string => {
  const reenviadas = cabeceras.get("x-forwarded-for");
  if (reenviadas) {
    const ultima = reenviadas
      .split(",")
      .map((parte) => parte.trim())
      .filter(Boolean)
      .pop();
    if (ultima) return ultima;
  }

  const real = cabeceras.get("x-real-ip")?.trim();
  if (real) return real;

  // Sin cabecera (desarrollo local, proxy sin configurar): todo cae en el mismo
  // cubo. Se prefiere eso a dejar el límite sin efecto.
  return "sin-ip";
};

export interface ResultadoLimiteVisitante {
  permitido: boolean;
  motivo: "ip" | "correo" | null;
  reintentarEnSegundos: number | null;
}

/**
 * Consume un intento del visitante y del correo. Se llama justo antes de pedir
 * la sesión, no antes de validar: un error de datos no debe gastar cupo.
 */
export const consumirLimiteCheckout = ({
  cabeceras,
  correo,
  ahora = Date.now(),
}: {
  cabeceras: Headers;
  correo: string;
  ahora?: number;
}): ResultadoLimiteVisitante => {
  const ip = ipDelVisitante(cabeceras);

  const limiteIp = consumir(porIp, ip, MAX_POR_IP, VENTANA_IP_MS, ahora);
  if (!limiteIp.permitido) {
    return {
      permitido: false,
      motivo: "ip",
      reintentarEnSegundos: limiteIp.reintentarEnSegundos,
    };
  }

  const limiteCorreo = consumir(
    porCorreo,
    correo.trim().toLowerCase(),
    MAX_POR_CORREO,
    VENTANA_CORREO_MS,
    ahora,
  );
  if (!limiteCorreo.permitido) {
    return {
      permitido: false,
      motivo: "correo",
      reintentarEnSegundos: limiteCorreo.reintentarEnSegundos,
    };
  }

  return { permitido: true, motivo: null, reintentarEnSegundos: null };
};
