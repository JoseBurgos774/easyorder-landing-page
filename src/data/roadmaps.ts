import { Rol } from "./tutoriales";

export interface RoadmapStep {
  id: string;
  titulo: string;
  descripcion: string;
  tutorialesIds: string[];
  duracionTotal: number;
  orden: number;
}

export interface Roadmap {
  rol: Rol;
  nombre: string;
  descripcion: string;
  duracionTotal: number;
  steps: RoadmapStep[];
  color: string;
  icon: string;
}

export const roadmaps: Roadmap[] = [
  {
    rol: "administrador",
    nombre: "Administrador",
    descripcion:
      "Aprende a configurar y gestionar todo el sistema easy order desde cero",
    duracionTotal: 320,
    color: "from-blue-500 to-cyan-500",
    icon: "Shield",
    steps: [
      {
        id: "admin-step-1",
        titulo: "Configuración Inicial",
        descripcion:
          "Primeros pasos: configura tu sucursal, mesas y menú básico",
        tutorialesIds: ["mesas-001", "qr-001", "qr-002", "menu-001"],
        duracionTotal: 52,
        orden: 1,
      },
      {
        id: "admin-step-2",
        titulo: "Gestión de Menú Completo",
        descripcion:
          "Crea un menú digital profesional con categorías, productos y combos",
        tutorialesIds: ["menu-002", "menu-003", "menu-004"],
        duracionTotal: 45,
        orden: 2,
      },
      {
        id: "admin-step-3",
        titulo: "Control de Inventario",
        descripcion:
          "Configura y automatiza el control de stock de tu restaurante",
        tutorialesIds: ["inv-001", "inv-002", "inv-003", "inv-004"],
        duracionTotal: 55,
        orden: 3,
      },
      {
        id: "admin-step-4",
        titulo: "Gestión de Personal",
        descripcion: "Administra tu equipo, roles y permisos",
        tutorialesIds: ["pers-001", "pers-002", "pers-003"],
        duracionTotal: 45,
        orden: 4,
      },
      {
        id: "admin-step-5",
        titulo: "Reportes y Analytics",
        descripcion:
          "Domina los reportes para tomar decisiones basadas en datos",
        tutorialesIds: ["rep-001", "rep-002", "rep-003", "rep-004"],
        duracionTotal: 68,
        orden: 5,
      },
      {
        id: "admin-step-6",
        titulo: "Funciones Avanzadas",
        descripcion:
          "Configuraciones avanzadas: multi-sucursal, pagos e integraciones",
        tutorialesIds: [
          "multi-001",
          "multi-002",
          "pago-003",
          "kds-003",
          "qr-003",
        ],
        duracionTotal: 83,
        orden: 6,
      },
      {
        id: "admin-step-7",
        titulo: "Automatización y WhatsApp",
        descripcion:
          "Automatiza pedidos con WhatsApp Bot e integraciones de delivery",
        tutorialesIds: ["wa-001", "wa-002", "wa-003", "int-001", "int-002"],
        duracionTotal: 96,
        orden: 7,
      },
    ],
  },
  {
    rol: "gerente",
    nombre: "Gerente",
    descripcion:
      "Supervisa operaciones, analiza métricas y optimiza el rendimiento del restaurante",
    duracionTotal: 180,
    color: "from-green-500 to-emerald-500",
    icon: "TrendingUp",
    steps: [
      {
        id: "gerente-step-1",
        titulo: "Dashboard y Métricas Clave",
        descripcion:
          "Familiarízate con el dashboard y las métricas principales",
        tutorialesIds: ["rep-001", "pos-001"],
        duracionTotal: 27,
        orden: 1,
      },
      {
        id: "gerente-step-2",
        titulo: "Reportes de Ventas",
        descripcion:
          "Genera y analiza reportes de ventas para identificar tendencias",
        tutorialesIds: ["rep-002", "rep-003"],
        duracionTotal: 33,
        orden: 2,
      },
      {
        id: "gerente-step-3",
        titulo: "Gestión de Inventario",
        descripcion: "Supervisa el inventario y optimiza el stock",
        tutorialesIds: ["inv-001", "inv-002", "inv-003"],
        duracionTotal: 40,
        orden: 3,
      },
      {
        id: "gerente-step-4",
        titulo: "Cortes de Caja",
        descripcion: "Gestiona aperturas, cierres y arqueos de caja",
        tutorialesIds: ["caja-001", "caja-002", "caja-003"],
        duracionTotal: 43,
        orden: 4,
      },
      {
        id: "gerente-step-5",
        titulo: "Optimización Operativa",
        descripcion: "Mejora procesos y analiza el desempeño del equipo",
        tutorialesIds: ["pers-003", "pos-003", "mesas-003", "rep-004"],
        duracionTotal: 57,
        orden: 5,
      },
      {
        id: "gerente-step-6",
        titulo: "Multi-sucursal (Opcional)",
        descripcion: "Gestiona múltiples ubicaciones desde un solo lugar",
        tutorialesIds: ["multi-002", "multi-003"],
        duracionTotal: 33,
        orden: 6,
      },
    ],
  },
  {
    rol: "personal",
    nombre: "Personal/Mesero",
    descripcion:
      "Domina el POS, gestión de mesas, pedidos y pagos para un servicio excelente",
    duracionTotal: 135,
    color: "from-orange-500 to-red-500",
    icon: "Users",
    steps: [
      {
        id: "personal-step-1",
        titulo: "Primeros Pasos con el POS",
        descripcion: "Aprende lo básico del sistema de punto de venta",
        tutorialesIds: ["pos-001", "pos-002"],
        duracionTotal: 27,
        orden: 1,
      },
      {
        id: "personal-step-2",
        titulo: "Gestión de Mesas",
        descripcion: "Asigna, libera y transfiere mesas correctamente",
        tutorialesIds: ["mesas-002", "mesas-003"],
        duracionTotal: 22,
        orden: 2,
      },
      {
        id: "personal-step-3",
        titulo: "Manejo de Pedidos",
        descripcion: "Toma, modifica y cancela pedidos de manera eficiente",
        tutorialesIds: ["pos-003", "pos-004"],
        duracionTotal: 18,
        orden: 3,
      },
      {
        id: "personal-step-4",
        titulo: "Procesamiento de Pagos",
        descripcion: "Acepta todos los métodos de pago correctamente",
        tutorialesIds: ["pago-001", "pago-002", "pago-003", "pago-004"],
        duracionTotal: 45,
        orden: 4,
      },
      {
        id: "personal-step-5",
        titulo: "Cortes de Caja",
        descripcion: "Abre y cierra caja al inicio y final de tu turno",
        tutorialesIds: ["caja-001", "caja-002"],
        duracionTotal: 25,
        orden: 5,
      },
      {
        id: "personal-step-6",
        titulo: "WhatsApp y Delivery (Opcional)",
        descripcion: "Gestiona pedidos que llegan por WhatsApp y delivery",
        tutorialesIds: ["wa-002", "int-002"],
        duracionTotal: 33,
        orden: 6,
      },
    ],
  },
  {
    rol: "cocina",
    nombre: "Cocina/Chef",
    descripcion:
      "Utiliza el KDS para gestionar pedidos, optimizar tiempos y coordinar con el equipo",
    duracionTotal: 62,
    color: "from-purple-500 to-pink-500",
    icon: "ChefHat",
    steps: [
      {
        id: "cocina-step-1",
        titulo: "Introducción al KDS",
        descripcion: "Conoce el sistema de pantalla para cocina",
        tutorialesIds: ["kds-001"],
        duracionTotal: 10,
        orden: 1,
      },
      {
        id: "cocina-step-2",
        titulo: "Gestión de Pedidos",
        descripcion: "Actualiza estados y gestiona el flujo de órdenes",
        tutorialesIds: ["kds-002", "kds-004"],
        duracionTotal: 22,
        orden: 2,
      },
      {
        id: "cocina-step-3",
        titulo: "Impresión y Comandas",
        descripcion: "Configura impresión automática por estación",
        tutorialesIds: ["kds-003"],
        duracionTotal: 15,
        orden: 3,
      },
      {
        id: "cocina-step-4",
        titulo: "Inventario Básico",
        descripcion: "Reporta productos agotados y gestiona stock básico",
        tutorialesIds: ["inv-001"],
        duracionTotal: 12,
        orden: 4,
      },
    ],
  },
];

// Función helper para obtener roadmap por rol
export function getRoadmapByRol(rol: Rol): Roadmap | undefined {
  return roadmaps.find((r) => r.rol === rol);
}

// Función helper para obtener todos los IDs de tutoriales de un roadmap
export function getAllTutorialIdsFromRoadmap(rol: Rol): string[] {
  const roadmap = getRoadmapByRol(rol);
  if (!roadmap) return [];

  return roadmap.steps.flatMap((step) => step.tutorialesIds);
}

// Función helper para obtener el step siguiente
export function getNextStep(
  rol: Rol,
  currentStepId: string
): RoadmapStep | null {
  const roadmap = getRoadmapByRol(rol);
  if (!roadmap) return null;

  const currentIndex = roadmap.steps.findIndex((s) => s.id === currentStepId);
  if (currentIndex === -1 || currentIndex === roadmap.steps.length - 1)
    return null;

  return roadmap.steps[currentIndex + 1];
}
