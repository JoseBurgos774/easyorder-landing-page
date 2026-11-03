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

interface Registro {
  inicio: number;
  cuenta: number;
}

const porIp = new Map<string, Registro>();
const porCorreo = new Map<string, Registro>();

const consumir = (
  mapa: Map<string, Registro>,
  clave: string,
  max: number,
  ventanaMs: number,
  ahora: number,
): { permitido: boolean; reintentarEnSegundos: number | null } => {
  // Limpieza perezosa: no hay temporizador que mantenga vivo el proceso.
  for (const [entrada, registro] of mapa) {
    if (ahora - registro.inicio >= ventanaMs) mapa.delete(entrada);
  }

  const registro = mapa.get(clave);

  if (!registro) {
    mapa.set(clave, { inicio: ahora, cuenta: 1 });
    return { permitido: true, reintentarEnSegundos: null };
  }

  if (registro.cuenta >= max) {
    return {
      permitido: false,
      reintentarEnSegundos: Math.ceil((ventanaMs - (ahora - registro.inicio)) / 1000),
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
