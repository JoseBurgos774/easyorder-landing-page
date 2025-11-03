export type Rol = "administrador" | "gerente" | "personal" | "cocina";
export type Nivel = "basico" | "intermedio" | "avanzado";
export type Herramienta =
  | "menu-digital"
  | "inventario"
  | "pos"
  | "mesas"
  | "kds"
  | "reportes"
  | "personal"
  | "cortes-caja"
  | "pagos"
  | "multi-sucursal"
  | "whatsapp-bot"
  | "qr-codes"
  | "integraciones-delivery";

export interface Tutorial {
  id: string;
  titulo: string;
  descripcion: string;
  descripcionCompleta: string;
  duracion: number; // en minutos
  roles: Rol[];
  nivel: Nivel;
  herramienta: Herramienta;
  videoUrl: string; // YouTube/Vimeo URL
  recursos: string[]; // Rutas de imágenes
  orden: number;
  prerequisitos?: string[]; // IDs de tutoriales que deben completarse antes
}

export const tutoriales: Tutorial[] = [
  // ============= MENÚ DIGITAL =============
  {
    id: "menu-001",
    titulo: "Configuración Inicial del Menú",
    descripcion: "Aprende a crear tu primer menú digital desde cero",
    descripcionCompleta:
      "En este tutorial aprenderás a configurar tu menú digital, crear categorías, agregar productos y personalizar la presentación de tu carta.",
    duracion: 15,
    roles: ["administrador"],
    nivel: "basico",
    herramienta: "menu-digital",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Funcionamiento/Personal/funcionamientomenu.png",
      "/Funcionamiento/Personal/funcionamientomenuitemmenu.png",
    ],
    orden: 1,
  },
  {
    id: "menu-002",
    titulo: "Crear y Editar Categorías",
    descripcion: "Organiza tu menú con categorías efectivas",
    descripcionCompleta:
      "Aprende a crear categorías de productos, ordenarlas y personalizarlas con imágenes y descripciones.",
    duracion: 10,
    roles: ["administrador", "gerente"],
    nivel: "basico",
    herramienta: "menu-digital",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientomenu.png"],
    orden: 2,
    prerequisitos: ["menu-001"],
  },
  {
    id: "menu-003",
    titulo: "Agregar Productos al Menú",
    descripcion:
      "Carga todos tus productos con precios, descripciones e imágenes",
    descripcionCompleta:
      "Tutorial completo para agregar productos, configurar precios, agregar variantes, modificadores y opciones especiales.",
    duracion: 20,
    roles: ["administrador", "gerente"],
    nivel: "intermedio",
    herramienta: "menu-digital",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Funcionamiento/Personal/funcionamientoproductos.png",
      "/Funcionamiento/Personal/funcionamientomenuitemmenu.png",
    ],
    orden: 3,
    prerequisitos: ["menu-002"],
  },
  {
    id: "menu-004",
    titulo: "Crear Combos y Promociones",
    descripcion: "Configura ofertas especiales y combos",
    descripcionCompleta:
      "Aprende a crear combos, paquetes especiales y promociones para aumentar tus ventas.",
    duracion: 15,
    roles: ["administrador", "gerente"],
    nivel: "intermedio",
    herramienta: "menu-digital",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientocombos.png"],
    orden: 4,
    prerequisitos: ["menu-003"],
  },

  // ============= INVENTARIO =============
  {
    id: "inv-001",
    titulo: "Introducción al Control de Inventario",
    descripcion: "Conceptos básicos del sistema de inventario",
    descripcionCompleta:
      "Entiende cómo funciona el sistema de inventario, qué es el stock, cómo se actualiza automáticamente y cómo prevenir desabasto.",
    duracion: 12,
    roles: ["administrador", "gerente"],
    nivel: "basico",
    herramienta: "inventario",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/gestioninventario.png"],
    orden: 1,
  },
  {
    id: "inv-002",
    titulo: "Configurar Stock de Productos",
    descripcion: "Establece cantidades iniciales y mínimas de inventario",
    descripcionCompleta:
      "Aprende a configurar el stock inicial, establecer puntos de reorden y recibir alertas cuando el inventario esté bajo.",
    duracion: 18,
    roles: ["administrador", "gerente"],
    nivel: "intermedio",
    herramienta: "inventario",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/gestioninventario.png"],
    orden: 2,
    prerequisitos: ["inv-001"],
  },
  {
    id: "inv-003",
    titulo: "Alertas y Notificaciones de Stock",
    descripcion: "Configura alertas automáticas para productos bajos",
    descripcionCompleta:
      "Configura el sistema para recibir notificaciones cuando los productos estén por agotarse y evita quedarte sin stock.",
    duracion: 10,
    roles: ["administrador", "gerente"],
    nivel: "basico",
    herramienta: "inventario",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/gestioninventario.png"],
    orden: 3,
    prerequisitos: ["inv-002"],
  },
  {
    id: "inv-004",
    titulo: "Predicción de Inventario con IA",
    descripcion: "Utiliza IA para predecir necesidades de stock",
    descripcionCompleta:
      "Descubre cómo el sistema usa inteligencia artificial para predecir cuánto inventario necesitarás basado en tendencias históricas.",
    duracion: 15,
    roles: ["administrador", "gerente"],
    nivel: "avanzado",
    herramienta: "inventario",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/gestioninventario.png"],
    orden: 4,
    prerequisitos: ["inv-003"],
  },

  // ============= SISTEMA POS =============
  {
    id: "pos-001",
    titulo: "Introducción al Sistema POS",
    descripcion: "Primeros pasos con el punto de venta",
    descripcionCompleta:
      "Conoce la interfaz del POS, cómo navegar entre las funciones principales y realizar tu primera venta.",
    duracion: 12,
    roles: ["personal", "gerente"],
    nivel: "basico",
    herramienta: "pos",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientomesero.png"],
    orden: 1,
  },
  {
    id: "pos-002",
    titulo: "Tomar Pedidos desde el POS",
    descripcion: "Aprende a crear pedidos paso a paso",
    descripcionCompleta:
      "Tutorial completo sobre cómo tomar pedidos, agregar productos, aplicar modificadores y enviar la orden a cocina.",
    duracion: 15,
    roles: ["personal"],
    nivel: "basico",
    herramienta: "pos",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Funcionamiento/Personal/funcionamientopedidos.png",
      "/Beneficios/Personal/gestionordenes.png",
    ],
    orden: 2,
    prerequisitos: ["pos-001"],
  },
  {
    id: "pos-003",
    titulo: "Modificar y Cancelar Pedidos",
    descripcion: "Gestiona cambios en los pedidos",
    descripcionCompleta:
      "Aprende a editar pedidos existentes, agregar o quitar productos, y cancelar órdenes cuando sea necesario.",
    duracion: 10,
    roles: ["personal", "gerente"],
    nivel: "intermedio",
    herramienta: "pos",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Personal/gestionordenes.png"],
    orden: 3,
    prerequisitos: ["pos-002"],
  },
  {
    id: "pos-004",
    titulo: "Ventas de Mostrador",
    descripcion: "Procesa ventas rápidas sin mesa asignada",
    descripcionCompleta:
      "Aprende a realizar ventas de mostrador para pedidos para llevar o clientes que no se sientan en mesa.",
    duracion: 8,
    roles: ["personal"],
    nivel: "basico",
    herramienta: "pos",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientomesero.png"],
    orden: 4,
    prerequisitos: ["pos-002"],
  },

  // ============= GESTIÓN DE MESAS =============
  {
    id: "mesas-001",
    titulo: "Configuración de Mesas",
    descripcion: "Crea y organiza las mesas de tu restaurante",
    descripcionCompleta:
      "Aprende a crear mesas, salas, asignar capacidades y crear un mapa visual de tu restaurante.",
    duracion: 15,
    roles: ["administrador"],
    nivel: "basico",
    herramienta: "mesas",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Funcionamiento/Personal/funcionamientomesas.png",
      "/Funcionamiento/Personal/funcionamientoadministrarmesas.png",
      "/Beneficios/Administrador/configmesa.png",
    ],
    orden: 1,
  },
  {
    id: "mesas-002",
    titulo: "Asignar y Liberar Mesas",
    descripcion: "Gestión del estado de las mesas",
    descripcionCompleta:
      "Tutorial sobre cómo ocupar mesas cuando llegan clientes, cambiar su estado y liberarlas después del pago.",
    duracion: 10,
    roles: ["personal"],
    nivel: "basico",
    herramienta: "mesas",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Funcionamiento/Personal/funcionamientomesas.png",
      "/Beneficios/Personal/meseromesas.png",
    ],
    orden: 2,
    prerequisitos: ["mesas-001"],
  },
  {
    id: "mesas-003",
    titulo: "Transferir Pedidos entre Mesas",
    descripcion: "Mueve pedidos cuando los clientes cambien de mesa",
    descripcionCompleta:
      "Aprende a transferir pedidos entre mesas, unir cuentas y dividir mesas cuando sea necesario.",
    duracion: 12,
    roles: ["personal", "gerente"],
    nivel: "intermedio",
    herramienta: "mesas",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Personal/meseromesas.png"],
    orden: 3,
    prerequisitos: ["mesas-002"],
  },

  // ============= KITCHEN DISPLAY SYSTEM (KDS) =============
  {
    id: "kds-001",
    titulo: "Introducción al KDS",
    descripcion: "Sistema de pantalla para cocina",
    descripcionCompleta:
      "Conoce el Kitchen Display System, cómo visualizar pedidos entrantes y organizar el trabajo en cocina.",
    duracion: 10,
    roles: ["cocina"],
    nivel: "basico",
    herramienta: "kds",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Personal/ComunicacionCocina.png"],
    orden: 1,
  },
  {
    id: "kds-002",
    titulo: "Gestionar Estados de Pedidos",
    descripcion: "Actualiza el progreso de cada orden",
    descripcionCompleta:
      "Aprende a cambiar el estado de los pedidos: pendiente, en preparación y listo para servir.",
    duracion: 12,
    roles: ["cocina"],
    nivel: "basico",
    herramienta: "kds",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Personal/ComunicacionCocina.png"],
    orden: 2,
    prerequisitos: ["kds-001"],
  },
  {
    id: "kds-003",
    titulo: "Impresión de Comandas",
    descripcion: "Configura impresión automática de tickets",
    descripcionCompleta:
      "Configura la impresión automática de comandas por estación de cocina o por tipo de producto.",
    duracion: 15,
    roles: ["cocina", "administrador"],
    nivel: "intermedio",
    herramienta: "kds",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Personal/ComunicacionCocina.png"],
    orden: 3,
    prerequisitos: ["kds-002"],
  },
  {
    id: "kds-004",
    titulo: "Priorización de Órdenes",
    descripcion: "Organiza pedidos por urgencia",
    descripcionCompleta:
      "Aprende a identificar pedidos urgentes, reorganizar la cola de trabajo y optimizar los tiempos de preparación.",
    duracion: 10,
    roles: ["cocina"],
    nivel: "intermedio",
    herramienta: "kds",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Personal/ComunicacionCocina.png"],
    orden: 4,
    prerequisitos: ["kds-002"],
  },

  // ============= REPORTES Y ANALYTICS =============
  {
    id: "rep-001",
    titulo: "Dashboard Principal",
    descripcion: "Visualiza las métricas clave de tu negocio",
    descripcionCompleta:
      "Conoce el dashboard principal, entiende las métricas más importantes y cómo interpretarlas.",
    duracion: 15,
    roles: ["administrador", "gerente"],
    nivel: "basico",
    herramienta: "reportes",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Beneficios/Administrador/estadisticas.gif",
      "/Beneficios/Administrador/analisisrendimiento.png",
    ],
    orden: 1,
  },
  {
    id: "rep-002",
    titulo: "Reportes de Ventas",
    descripcion: "Análisis detallado de ventas por período",
    descripcionCompleta:
      "Genera reportes de ventas diarios, semanales y mensuales. Identifica tendencias y períodos pico.",
    duracion: 18,
    roles: ["administrador", "gerente"],
    nivel: "intermedio",
    herramienta: "reportes",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Beneficios/Administrador/reporteventas.png",
      "/Beneficios/Administrador/rendimiento.gif",
    ],
    orden: 2,
    prerequisitos: ["rep-001"],
  },
  {
    id: "rep-003",
    titulo: "Análisis de Productos",
    descripcion: "Identifica tus productos estrella",
    descripcionCompleta:
      "Descubre qué productos se venden más, cuáles tienen mejor margen y cuáles deberías eliminar del menú.",
    duracion: 15,
    roles: ["administrador", "gerente"],
    nivel: "intermedio",
    herramienta: "reportes",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/analisisrendimiento.png"],
    orden: 3,
    prerequisitos: ["rep-001"],
  },
  {
    id: "rep-004",
    titulo: "Analytics Avanzado",
    descripcion: "Métricas profundas para toma de decisiones",
    descripcionCompleta:
      "Análisis avanzado con predicciones, comparativas históricas y recomendaciones basadas en IA.",
    duracion: 20,
    roles: ["administrador", "gerente"],
    nivel: "avanzado",
    herramienta: "reportes",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Beneficios/Administrador/rendimiento.gif",
      "/Beneficios/Administrador/estadisticas.gif",
    ],
    orden: 4,
    prerequisitos: ["rep-002", "rep-003"],
  },

  // ============= GESTIÓN DE PERSONAL =============
  {
    id: "pers-001",
    titulo: "Agregar Empleados",
    descripcion: "Da de alta a tu equipo en el sistema",
    descripcionCompleta:
      "Aprende a agregar empleados, asignar credenciales de acceso y configurar su información básica.",
    duracion: 12,
    roles: ["administrador"],
    nivel: "basico",
    herramienta: "personal",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientopersonal.png"],
    orden: 1,
  },
  {
    id: "pers-002",
    titulo: "Roles y Permisos",
    descripcion: "Configura qué puede hacer cada empleado",
    descripcionCompleta:
      "Define roles (mesero, cajero, cocinero, admin) y configura permisos específicos para cada rol.",
    duracion: 18,
    roles: ["administrador"],
    nivel: "intermedio",
    herramienta: "personal",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientopersonal.png"],
    orden: 2,
    prerequisitos: ["pers-001"],
  },
  {
    id: "pers-003",
    titulo: "Monitoreo de Desempeño",
    descripcion: "Rastrea el rendimiento de tu equipo",
    descripcionCompleta:
      "Visualiza métricas de desempeño individual: ventas por empleado, tiempo de atención, errores, etc.",
    duracion: 15,
    roles: ["administrador", "gerente"],
    nivel: "intermedio",
    herramienta: "personal",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/analisisrendimiento.png"],
    orden: 3,
    prerequisitos: ["pers-002"],
  },

  // ============= CORTES DE CAJA =============
  {
    id: "caja-001",
    titulo: "Apertura de Caja",
    descripcion: "Inicia tu turno con el corte correcto",
    descripcionCompleta:
      "Aprende a abrir caja al inicio del turno, registrar el efectivo inicial y asignar responsables.",
    duracion: 10,
    roles: ["personal", "gerente"],
    nivel: "basico",
    herramienta: "cortes-caja",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/gestiongastos.png"],
    orden: 1,
  },
  {
    id: "caja-002",
    titulo: "Cierre de Caja Individual",
    descripcion: "Finaliza tu turno y cuadra la caja",
    descripcionCompleta:
      "Proceso completo de cierre de caja: conteo de efectivo, conciliación con ventas y generación de reporte.",
    duracion: 15,
    roles: ["personal"],
    nivel: "basico",
    herramienta: "cortes-caja",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/gestiongastos.png"],
    orden: 2,
    prerequisitos: ["caja-001"],
  },
  {
    id: "caja-003",
    titulo: "Cierre Grupal y Arqueo",
    descripcion: "Consolida todas las cajas del día",
    descripcionCompleta:
      "Realiza el cierre general del día, consolida todas las cajas y genera el reporte maestro de ingresos.",
    duracion: 18,
    roles: ["gerente", "administrador"],
    nivel: "intermedio",
    herramienta: "cortes-caja",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Beneficios/Administrador/gestiongastos.png",
      "/Beneficios/Administrador/reporteventas.png",
    ],
    orden: 3,
    prerequisitos: ["caja-002"],
  },

  // ============= PAGOS =============
  {
    id: "pago-001",
    titulo: "Procesar Pagos en Efectivo",
    descripcion: "Acepta pagos en efectivo correctamente",
    descripcionCompleta:
      "Aprende a procesar pagos en efectivo, calcular cambio y registrar la transacción.",
    duracion: 8,
    roles: ["personal"],
    nivel: "basico",
    herramienta: "pagos",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Funcionamiento/Personal/funcionamientopagos.png",
      "/Funcionamiento/Personal/funcionamientopagos1.png",
    ],
    orden: 1,
  },
  {
    id: "pago-002",
    titulo: "Pagos con Tarjeta",
    descripcion: "Integración con terminal de pago",
    descripcionCompleta:
      "Procesa pagos con tarjeta de crédito/débito usando la terminal integrada o standalone.",
    duracion: 12,
    roles: ["personal"],
    nivel: "basico",
    herramienta: "pagos",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientopagos.png"],
    orden: 2,
  },
  {
    id: "pago-003",
    titulo: "Pagos Digitales y Transferencias",
    descripcion: "Acepta transferencias y wallets digitales",
    descripcionCompleta:
      "Configura y procesa pagos mediante transferencias bancarias, QR de pago y wallets como Apple Pay.",
    duracion: 15,
    roles: ["personal", "administrador"],
    nivel: "intermedio",
    herramienta: "pagos",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientopagos.png"],
    orden: 3,
    prerequisitos: ["pago-001", "pago-002"],
  },
  {
    id: "pago-004",
    titulo: "División de Cuenta",
    descripcion: "Divide la cuenta entre varios comensales",
    descripcionCompleta:
      "Aprende a dividir cuentas equitativamente, por persona o por productos seleccionados.",
    duracion: 10,
    roles: ["personal"],
    nivel: "intermedio",
    herramienta: "pagos",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Funcionamiento/Personal/funcionamientopagos.png"],
    orden: 4,
    prerequisitos: ["pago-001"],
  },

  // ============= MULTI-SUCURSAL =============
  {
    id: "multi-001",
    titulo: "Configuración de Sucursales",
    descripcion: "Agrega y configura múltiples ubicaciones",
    descripcionCompleta:
      "Aprende a agregar sucursales, configurar información específica de cada una y centralizar la gestión.",
    duracion: 20,
    roles: ["administrador"],
    nivel: "intermedio",
    herramienta: "multi-sucursal",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Funcionamiento/Personal/funcionamientosucursal.png",
      "/Beneficios/Administrador/gestionsucursales.png",
    ],
    orden: 1,
  },
  {
    id: "multi-002",
    titulo: "Dashboard Multi-sucursal",
    descripcion: "Visualiza todas tus sucursales en un solo lugar",
    descripcionCompleta:
      "Conoce el dashboard centralizado que te permite ver métricas de todas tus sucursales simultáneamente.",
    duracion: 15,
    roles: ["administrador", "gerente"],
    nivel: "intermedio",
    herramienta: "multi-sucursal",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Administrador/gestionsucursales.png"],
    orden: 2,
    prerequisitos: ["multi-001"],
  },
  {
    id: "multi-003",
    titulo: "Comparativa entre Sucursales",
    descripcion: "Compara el rendimiento de cada ubicación",
    descripcionCompleta:
      "Analiza y compara ventas, productos más vendidos y desempeño general entre todas tus sucursales.",
    duracion: 18,
    roles: ["administrador", "gerente"],
    nivel: "avanzado",
    herramienta: "multi-sucursal",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [
      "/Beneficios/Administrador/gestionsucursales.png",
      "/Beneficios/Administrador/analisisrendimiento.png",
    ],
    orden: 3,
    prerequisitos: ["multi-002"],
  },

  // ============= WHATSAPP BOT =============
  {
    id: "wa-001",
    titulo: "Configuración del WhatsApp Bot",
    descripcion: "Conecta tu número de WhatsApp Business",
    descripcionCompleta:
      "Tutorial paso a paso para conectar tu cuenta de WhatsApp Business y activar el bot automatizado.",
    duracion: 20,
    roles: ["administrador"],
    nivel: "intermedio",
    herramienta: "whatsapp-bot",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [],
    orden: 1,
  },
  {
    id: "wa-002",
    titulo: "Gestión de Pedidos por WhatsApp",
    descripcion: "Monitorea y gestiona pedidos automáticos",
    descripcionCompleta:
      "Aprende a ver pedidos que llegan por WhatsApp, confirmarlos, modificarlos y darles seguimiento.",
    duracion: 15,
    roles: ["administrador", "personal"],
    nivel: "basico",
    herramienta: "whatsapp-bot",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [],
    orden: 2,
    prerequisitos: ["wa-001"],
  },
  {
    id: "wa-003",
    titulo: "Personalización de Respuestas",
    descripcion: "Configura mensajes automáticos personalizados",
    descripcionCompleta:
      "Personaliza los mensajes del bot, horarios de atención y respuestas automáticas para tu marca.",
    duracion: 18,
    roles: ["administrador"],
    nivel: "avanzado",
    herramienta: "whatsapp-bot",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [],
    orden: 3,
    prerequisitos: ["wa-002"],
  },

  // ============= QR CODES =============
  {
    id: "qr-001",
    titulo: "Generar Códigos QR por Mesa",
    descripcion: "Crea QR personalizados para cada mesa",
    descripcionCompleta:
      "Aprende a generar códigos QR únicos para cada mesa de tu restaurante.",
    duracion: 10,
    roles: ["administrador"],
    nivel: "basico",
    herramienta: "qr-codes",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Cliente/qrimagen.jpg"],
    orden: 1,
  },
  {
    id: "qr-002",
    titulo: "Descargar e Imprimir QRs",
    descripcion: "Exporta QRs listos para imprimir",
    descripcionCompleta:
      "Descarga los códigos QR en alta resolución, configura tamaños y prepara archivos listos para impresión.",
    duracion: 12,
    roles: ["administrador"],
    nivel: "basico",
    herramienta: "qr-codes",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Cliente/qrimagen.jpg"],
    orden: 2,
    prerequisitos: ["qr-001"],
  },
  {
    id: "qr-003",
    titulo: "Personalización de QR",
    descripcion: "Personaliza tus códigos con tu marca",
    descripcionCompleta:
      "Agrega tu logo, colores de marca y personaliza la apariencia de tus códigos QR.",
    duracion: 15,
    roles: ["administrador"],
    nivel: "intermedio",
    herramienta: "qr-codes",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: ["/Beneficios/Cliente/qrimagen.jpg"],
    orden: 3,
    prerequisitos: ["qr-002"],
  },

  // ============= INTEGRACIONES DELIVERY =============
  {
    id: "int-001",
    titulo: "Conectar Apps de Delivery",
    descripcion: "Integra Uber Eats, Rappi y DiDi Food",
    descripcionCompleta:
      "Conecta tu restaurante con las principales plataformas de delivery y centraliza los pedidos.",
    duracion: 25,
    roles: ["administrador"],
    nivel: "avanzado",
    herramienta: "integraciones-delivery",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [],
    orden: 1,
  },
  {
    id: "int-002",
    titulo: "Gestión Centralizada de Delivery",
    descripcion: "Administra todos tus pedidos en un solo lugar",
    descripcionCompleta:
      "Visualiza y gestiona pedidos de todas las plataformas desde tu dashboard de EasyOrder.",
    duracion: 18,
    roles: ["administrador", "personal"],
    nivel: "intermedio",
    herramienta: "integraciones-delivery",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    recursos: [],
    orden: 2,
    prerequisitos: ["int-001"],
  },
];

// Función helper para obtener tutoriales por rol
export function getTutorialesByRol(rol: Rol): Tutorial[] {
  return tutoriales
    .filter((t) => t.roles.includes(rol))
    .sort((a, b) => a.orden - b.orden);
}

// Función helper para obtener tutoriales por herramienta
export function getTutorialesByHerramienta(
  herramienta: Herramienta
): Tutorial[] {
  return tutoriales
    .filter((t) => t.herramienta === herramienta)
    .sort((a, b) => a.orden - b.orden);
}

// Función helper para obtener duración total por rol
export function getDuracionTotalByRol(rol: Rol): number {
  return getTutorialesByRol(rol).reduce((total, t) => total + t.duracion, 0);
}
