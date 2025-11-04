// Datos mockup para la demo interactiva de EasyOrder

export interface Sucursal {
  id: string;
  nombre: string;
  ubicacion: string;
  metricas: {
    ventasHoy: number;
    ventasAyer: number;
    pedidosHoy: number;
    pedidosAyer: number;
    ticketPromedio: number;
    mesasOcupadas: number;
    mesasTotal: number;
  };
  ventasPorHora: Array<{ hora: string; ventas: number }>;
  productosTopVentas: Array<{
    nombre: string;
    cantidad: number;
    ingresos: number;
  }>;
  metodosPago: {
    efectivo: number;
    tarjeta: number;
    digital: number;
  };
  personalActivo: Array<{ nombre: string; rol: string; turno: string }>;
  inventarioCritico: Array<{ producto: string; stock: number; minimo: number }>;
}

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  categoria: string;
  popular?: boolean;
  nuevo?: boolean;
  modificadores?: Array<{
    nombre: string;
    opciones: Array<{ nombre: string; precioExtra: number }>;
  }>;
}

export interface Categoria {
  id: string;
  nombre: string;
  icono: string;
  orden: number;
}

// Datos de las 3 sucursales
export const sucursales: Sucursal[] = [
  {
    id: "suc-001",
    nombre: "Taquería Los Compadres - Centro",
    ubicacion: "Centro Histórico, CDMX",
    metricas: {
      ventasHoy: 28450,
      ventasAyer: 24200,
      pedidosHoy: 142,
      pedidosAyer: 128,
      ticketPromedio: 200,
      mesasOcupadas: 18,
      mesasTotal: 25,
    },
    ventasPorHora: [
      { hora: "08:00", ventas: 850 },
      { hora: "09:00", ventas: 1200 },
      { hora: "10:00", ventas: 1850 },
      { hora: "11:00", ventas: 2400 },
      { hora: "12:00", ventas: 3200 },
      { hora: "13:00", ventas: 4100 },
      { hora: "14:00", ventas: 3800 },
      { hora: "15:00", ventas: 2600 },
      { hora: "16:00", ventas: 1800 },
      { hora: "17:00", ventas: 1900 },
      { hora: "18:00", ventas: 2300 },
      { hora: "19:00", ventas: 2450 },
    ],
    productosTopVentas: [
      { nombre: "Tacos al Pastor", cantidad: 85, ingresos: 4250 },
      { nombre: "Tacos de Asada", cantidad: 72, ingresos: 3960 },
      { nombre: "Refresco", cantidad: 120, ingresos: 2400 },
      { nombre: "Quesadillas", cantidad: 45, ingresos: 2700 },
      { nombre: "Tortas", cantidad: 38, ingresos: 3040 },
    ],
    metodosPago: {
      efectivo: 11380, // 40%
      tarjeta: 14225, // 50%
      digital: 2845, // 10%
    },
    personalActivo: [
      { nombre: "Juan Pérez", rol: "Mesero", turno: "Matutino" },
      { nombre: "María González", rol: "Mesera", turno: "Matutino" },
      { nombre: "Carlos Rodríguez", rol: "Cajero", turno: "Matutino" },
      { nombre: "Ana López", rol: "Cocinera", turno: "Matutino" },
      { nombre: "Roberto Martínez", rol: "Cocinero", turno: "Matutino" },
    ],
    inventarioCritico: [
      { producto: "Tortillas", stock: 45, minimo: 100 },
      { producto: "Carne al Pastor", stock: 8, minimo: 15 },
      { producto: "Aguacate", stock: 12, minimo: 20 },
    ],
  },
  {
    id: "suc-002",
    nombre: "Taquería Los Compadres - Roma",
    ubicacion: "Colonia Roma, CDMX",
    metricas: {
      ventasHoy: 35200,
      ventasAyer: 32100,
      pedidosHoy: 168,
      pedidosAyer: 155,
      ticketPromedio: 210,
      mesasOcupadas: 22,
      mesasTotal: 30,
    },
    ventasPorHora: [
      { hora: "08:00", ventas: 1200 },
      { hora: "09:00", ventas: 1650 },
      { hora: "10:00", ventas: 2100 },
      { hora: "11:00", ventas: 2800 },
      { hora: "12:00", ventas: 3800 },
      { hora: "13:00", ventas: 4900 },
      { hora: "14:00", ventas: 4500 },
      { hora: "15:00", ventas: 3200 },
      { hora: "16:00", ventas: 2400 },
      { hora: "17:00", ventas: 2600 },
      { hora: "18:00", ventas: 2900 },
      { hora: "19:00", ventas: 3150 },
    ],
    productosTopVentas: [
      { nombre: "Tacos al Pastor", cantidad: 95, ingresos: 4750 },
      { nombre: "Tacos de Asada", cantidad: 88, ingresos: 4840 },
      { nombre: "Micheladas", cantidad: 65, ingresos: 3900 },
      { nombre: "Quesadillas", cantidad: 52, ingresos: 3120 },
      { nombre: "Volcanes", cantidad: 42, ingresos: 3360 },
    ],
    metodosPago: {
      efectivo: 14080, // 40%
      tarjeta: 17600, // 50%
      digital: 3520, // 10%
    },
    personalActivo: [
      { nombre: "Diego Fernández", rol: "Mesero", turno: "Matutino" },
      { nombre: "Laura Sánchez", rol: "Mesera", turno: "Matutino" },
      { nombre: "José Torres", rol: "Mesero", turno: "Matutino" },
      { nombre: "Patricia Ramírez", rol: "Cajera", turno: "Matutino" },
      { nombre: "Miguel Ángel Ruiz", rol: "Cocinero", turno: "Matutino" },
      { nombre: "Sofía Mendoza", rol: "Cocinera", turno: "Matutino" },
    ],
    inventarioCritico: [
      { producto: "Carne de Res", stock: 10, minimo: 20 },
      { producto: "Cerveza Corona", stock: 18, minimo: 36 },
    ],
  },
  {
    id: "suc-003",
    nombre: "Taquería Los Compadres - Polanco",
    ubicacion: "Polanco, CDMX",
    metricas: {
      ventasHoy: 42800,
      ventasAyer: 39500,
      pedidosHoy: 195,
      pedidosAyer: 182,
      ticketPromedio: 220,
      mesasOcupadas: 28,
      mesasTotal: 35,
    },
    ventasPorHora: [
      { hora: "08:00", ventas: 1500 },
      { hora: "09:00", ventas: 2100 },
      { hora: "10:00", ventas: 2800 },
      { hora: "11:00", ventas: 3500 },
      { hora: "12:00", ventas: 4800 },
      { hora: "13:00", ventas: 5900 },
      { hora: "14:00", ventas: 5400 },
      { hora: "15:00", ventas: 3900 },
      { hora: "16:00", ventas: 2800 },
      { hora: "17:00", ventas: 3100 },
      { hora: "18:00", ventas: 3500 },
      { hora: "19:00", ventas: 3500 },
    ],
    productosTopVentas: [
      { nombre: "Tacos al Pastor", cantidad: 110, ingresos: 5500 },
      { nombre: "Tacos de Arrachera", cantidad: 92, ingresos: 5520 },
      { nombre: "Cervezas Artesanales", cantidad: 78, ingresos: 4680 },
      { nombre: "Guacamole Premium", cantidad: 58, ingresos: 4060 },
      { nombre: "Tortas Especiales", cantidad: 48, ingresos: 4320 },
    ],
    metodosPago: {
      efectivo: 12840, // 30%
      tarjeta: 21400, // 50%
      digital: 8560, // 20%
    },
    personalActivo: [
      { nombre: "Fernando Silva", rol: "Gerente", turno: "Completo" },
      { nombre: "Gabriela Castro", rol: "Mesera", turno: "Matutino" },
      { nombre: "Ricardo Moreno", rol: "Mesero", turno: "Matutino" },
      { nombre: "Valeria Ortiz", rol: "Mesera", turno: "Matutino" },
      { nombre: "Luis Herrera", rol: "Cajero", turno: "Matutino" },
      { nombre: "Carmen Delgado", rol: "Cocinera", turno: "Matutino" },
      { nombre: "Alberto Vargas", rol: "Cocinero", turno: "Matutino" },
    ],
    inventarioCritico: [
      { producto: "Carne Premium", stock: 12, minimo: 25 },
      { producto: "Aguacate Hass", stock: 15, minimo: 30 },
      { producto: "Cerveza Artesanal IPA", stock: 20, minimo: 48 },
    ],
  },
];

// Categorías del menú
export const categorias: Categoria[] = [
  { id: "cat-001", nombre: "Tacos", icono: "🌮", orden: 1 },
  { id: "cat-002", nombre: "Bebidas", icono: "🥤", orden: 2 },
  { id: "cat-003", nombre: "Postres", icono: "🍰", orden: 3 },
  { id: "cat-004", nombre: "Extras", icono: "🥑", orden: 4 },
];

// Productos del menú digital
export const productos: Producto[] = [
  // TACOS
  {
    id: "prod-001",
    nombre: "Tacos al Pastor",
    descripcion: "Tacos tradicionales de cerdo marinado con piña",
    precio: 50,
    imagen: "/Menu/menuitem1.jpg",
    categoria: "cat-001",
    popular: true,
    modificadores: [
      {
        nombre: "Cantidad de Tacos",
        opciones: [
          { nombre: "3 tacos", precioExtra: 0 },
          { nombre: "5 tacos", precioExtra: 30 },
          { nombre: "10 tacos", precioExtra: 80 },
        ],
      },
      {
        nombre: "Nivel de Picante",
        opciones: [
          { nombre: "Sin picante", precioExtra: 0 },
          { nombre: "Poco picante", precioExtra: 0 },
          { nombre: "Medio", precioExtra: 0 },
          { nombre: "Muy picante", precioExtra: 0 },
        ],
      },
    ],
  },
  {
    id: "prod-002",
    nombre: "Tacos de Asada",
    descripcion: "Carne de res asada al carbón con cebolla y cilantro",
    precio: 55,
    imagen: "/Menu/menuitem2.jpg",
    categoria: "cat-001",
    popular: true,
    modificadores: [
      {
        nombre: "Cantidad de Tacos",
        opciones: [
          { nombre: "3 tacos", precioExtra: 0 },
          { nombre: "5 tacos", precioExtra: 35 },
          { nombre: "10 tacos", precioExtra: 90 },
        ],
      },
    ],
  },
  {
    id: "prod-003",
    nombre: "Tacos de Suadero",
    descripcion: "Suadero de res cocido a fuego lento",
    precio: 50,
    imagen: "/Menu/menuitem3.jpg",
    categoria: "cat-001",
    modificadores: [
      {
        nombre: "Cantidad de Tacos",
        opciones: [
          { nombre: "3 tacos", precioExtra: 0 },
          { nombre: "5 tacos", precioExtra: 30 },
        ],
      },
    ],
  },
  {
    id: "prod-004",
    nombre: "Tacos de Arrachera",
    descripcion: "Arrachera premium con guacamole y queso",
    precio: 60,
    imagen: "/Menu/menuitem4.jpg",
    categoria: "cat-001",
    nuevo: true,
    modificadores: [
      {
        nombre: "Cantidad de Tacos",
        opciones: [
          { nombre: "3 tacos", precioExtra: 0 },
          { nombre: "5 tacos", precioExtra: 40 },
        ],
      },
    ],
  },
  {
    id: "prod-005",
    nombre: "Quesadillas",
    descripcion: "Quesadillas de queso Oaxaca con tortilla hecha a mano",
    precio: 60,
    imagen: "/Menu/menuitem1.jpg",
    categoria: "cat-001",
    modificadores: [
      {
        nombre: "Relleno Extra",
        opciones: [
          { nombre: "Sin extra", precioExtra: 0 },
          { nombre: "Champiñones", precioExtra: 15 },
          { nombre: "Chorizo", precioExtra: 20 },
          { nombre: "Flor de calabaza", precioExtra: 18 },
        ],
      },
    ],
  },

  // BEBIDAS
  {
    id: "prod-006",
    nombre: "Agua de Jamaica",
    descripcion: "Agua fresca natural de jamaica",
    precio: 20,
    imagen: "/Menu/menuitem2.jpg",
    categoria: "cat-002",
    modificadores: [
      {
        nombre: "Tamaño",
        opciones: [
          { nombre: "Chico (250ml)", precioExtra: 0 },
          { nombre: "Grande (500ml)", precioExtra: 10 },
        ],
      },
    ],
  },
  {
    id: "prod-007",
    nombre: "Agua de Horchata",
    descripcion: "Agua fresca de arroz con canela",
    precio: 20,
    imagen: "/Menu/menuitem3.jpg",
    categoria: "cat-002",
    modificadores: [
      {
        nombre: "Tamaño",
        opciones: [
          { nombre: "Chico (250ml)", precioExtra: 0 },
          { nombre: "Grande (500ml)", precioExtra: 10 },
        ],
      },
    ],
  },
  {
    id: "prod-008",
    nombre: "Refresco",
    descripcion: "Coca-Cola, Sprite, Fanta",
    precio: 20,
    imagen: "/Menu/menuitem4.jpg",
    categoria: "cat-002",
    modificadores: [
      {
        nombre: "Sabor",
        opciones: [
          { nombre: "Coca-Cola", precioExtra: 0 },
          { nombre: "Sprite", precioExtra: 0 },
          { nombre: "Fanta", precioExtra: 0 },
        ],
      },
    ],
  },
  {
    id: "prod-009",
    nombre: "Michelada",
    descripcion: "Cerveza preparada con limón, sal y salsas",
    precio: 60,
    imagen: "/Menu/menuitem1.jpg",
    categoria: "cat-002",
    popular: true,
  },
  {
    id: "prod-010",
    nombre: "Cerveza Artesanal",
    descripcion: "Cerveza artesanal local IPA",
    precio: 60,
    imagen: "/Menu/menuitem2.jpg",
    categoria: "cat-002",
    nuevo: true,
  },

  // POSTRES
  {
    id: "prod-011",
    nombre: "Flan Napolitano",
    descripcion: "Flan casero con cajeta",
    precio: 40,
    imagen: "/Menu/menuitem3.jpg",
    categoria: "cat-003",
  },
  {
    id: "prod-012",
    nombre: "Churros con Chocolate",
    descripcion: "Churros recién hechos con chocolate caliente",
    precio: 45,
    imagen: "/Menu/menuitem4.jpg",
    categoria: "cat-003",
    popular: true,
  },
  {
    id: "prod-013",
    nombre: "Nieve de Limón",
    descripcion: "Nieve artesanal de limón con chile",
    precio: 35,
    imagen: "/Menu/menuitem1.jpg",
    categoria: "cat-003",
  },

  // EXTRAS
  {
    id: "prod-014",
    nombre: "Guacamole",
    descripcion: "Guacamole fresco con totopos",
    precio: 60,
    imagen: "/Menu/menuitem2.jpg",
    categoria: "cat-004",
    popular: true,
  },
  {
    id: "prod-015",
    nombre: "Salsa Trio",
    descripcion: "Verde, roja y habanero",
    precio: 15,
    imagen: "/Menu/menuitem3.jpg",
    categoria: "cat-004",
  },
  {
    id: "prod-016",
    nombre: "Totopos con Queso",
    descripcion: "Totopos con queso fundido y jalapeños",
    precio: 50,
    imagen: "/Menu/menuitem4.jpg",
    categoria: "cat-004",
  },
  {
    id: "prod-017",
    nombre: "Cebollitas Asadas",
    descripcion: "Cebollas cambray asadas con limón",
    precio: 25,
    imagen: "/Menu/menuitem1.jpg",
    categoria: "cat-004",
  },
];

// Combos y promociones
export const combos = [
  {
    id: "combo-001",
    nombre: "Combo Familiar",
    descripcion: "15 tacos variados + 4 bebidas + guacamole",
    precio: 350,
    precioOriginal: 420,
    imagen: "/Menu/menuitem1.jpg",
    items: [
      "5 Tacos al Pastor",
      "5 Tacos de Asada",
      "5 Tacos de Suadero",
      "4 Refrescos",
      "Guacamole",
    ],
  },
  {
    id: "combo-002",
    nombre: "Combo Pareja",
    descripcion: "6 tacos + 2 bebidas",
    precio: 150,
    precioOriginal: 180,
    imagen: "/Menu/menuitem2.jpg",
    items: ["6 Tacos a elegir", "2 Bebidas"],
  },
];

// Calcular totales consolidados de todas las sucursales
export const getTotalesConsolidados = () => {
  return {
    ventasHoy: sucursales.reduce((sum, s) => sum + s.metricas.ventasHoy, 0),
    ventasAyer: sucursales.reduce((sum, s) => sum + s.metricas.ventasAyer, 0),
    pedidosHoy: sucursales.reduce((sum, s) => sum + s.metricas.pedidosHoy, 0),
    pedidosAyer: sucursales.reduce((sum, s) => sum + s.metricas.pedidosAyer, 0),
    ticketPromedio: Math.round(
      sucursales.reduce((sum, s) => sum + s.metricas.ticketPromedio, 0) /
        sucursales.length
    ),
    mesasOcupadas: sucursales.reduce(
      (sum, s) => sum + s.metricas.mesasOcupadas,
      0
    ),
    mesasTotal: sucursales.reduce((sum, s) => sum + s.metricas.mesasTotal, 0),
  };
};

// Función helper para obtener producto por ID
export function getProductoById(id: string): Producto | undefined {
  return productos.find((p) => p.id === id);
}

// Función helper para obtener productos por categoría
export function getProductosByCategoria(categoriaId: string): Producto[] {
  return productos.filter((p) => p.categoria === categoriaId);
}

// Función helper para calcular cambio porcentual
export function calcularCambio(hoy: number, ayer: number): number {
  if (ayer === 0) return 0;
  return Math.round(((hoy - ayer) / ayer) * 100);
}
