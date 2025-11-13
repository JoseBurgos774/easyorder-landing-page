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
    clientesHoy: number;
    clientesAyer: number;
  };
  ventasPorHora: Array<{ hora: string; ventas: number }>;
  productosTopVentas: Array<{
    nombre: string;
    cantidad: number;
    ingresos: number;
  }>;
  clientesPorHora: Array<{ hora: string; cantidad: number }>;
  pedidosPorHora: Array<{ hora: string; cantidad: number }>;
  ingresosPorCategoria: Array<{ categoria: string; ingresos: number }>;
  metodosPago: {
    efectivo: number;
    tarjeta: number;
    digital: number;
  };
  personalActivo: Array<{ nombre: string; rol: string; turno: string }>;
  inventarioCritico: Array<{ producto: string; stock: number; minimo: number }>;
  // Opcional: serie histórica del ticket promedio por día (últimos N días)
  ticketPromedioPorDia?: number[];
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
      clientesHoy: 90,
      clientesAyer: 80,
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
    clientesPorHora: [
      { hora: "08:00", cantidad: 10 },
      { hora: "09:00", cantidad: 18 },
      { hora: "10:00", cantidad: 22 },
      { hora: "11:00", cantidad: 30 },
      { hora: "12:00", cantidad: 40 },
      { hora: "13:00", cantidad: 50 },
      { hora: "14:00", cantidad: 45 },
      { hora: "15:00", cantidad: 32 },
      { hora: "16:00", cantidad: 24 },
      { hora: "17:00", cantidad: 26 },
      { hora: "18:00", cantidad: 28 },
      { hora: "19:00", cantidad: 30 },
    ],
    pedidosPorHora: [
      { hora: "08:00", cantidad: 6 },
      { hora: "09:00", cantidad: 8 },
      { hora: "10:00", cantidad: 10 },
      { hora: "11:00", cantidad: 12 },
      { hora: "12:00", cantidad: 16 },
      { hora: "13:00", cantidad: 18 },
      { hora: "14:00", cantidad: 17 },
      { hora: "15:00", cantidad: 13 },
      { hora: "16:00", cantidad: 9 },
      { hora: "17:00", cantidad: 10 },
      { hora: "18:00", cantidad: 11 },
      { hora: "19:00", cantidad: 12 },
    ],
    ingresosPorCategoria: [
      { categoria: "Platillos", ingresos: 16000 },
      { categoria: "Bebidas", ingresos: 5000 },
      { categoria: "Postres", ingresos: 1200 },
      { categoria: "Ensaladas", ingresos: 850 },
      { categoria: "Extras", ingresos: 5400 },
    ],
    metodosPago: {
      efectivo: 11380, // 40%
      tarjeta: 14225, // 50%
      digital: 2845, // 10%
    },
    // Serie sintética de ticket promedio por los últimos 30 días (para demo)
    ticketPromedioPorDia: [
      195, 198, 202, 205, 200, 198, 201, 203, 199, 197, 200, 202, 204, 206, 205,
      203, 201, 199, 198, 200, 202, 204, 203, 201, 200, 199, 198, 200, 202, 200,
    ],
    personalActivo: [
      // 1 Gerente
      { nombre: "Juan Pérez", rol: "Gerente", turno: "Completo" },
      // 3 Cajeros
      { nombre: "Carlos Rodríguez", rol: "Cajero", turno: "Matutino" },
      { nombre: "Patricia Ramírez", rol: "Cajero", turno: "Vespertino" },
      { nombre: "Luis Herrera", rol: "Cajero", turno: "Nocturno" },
      // 6 Meseros
      { nombre: "María González", rol: "Mesero", turno: "Matutino" },
      { nombre: "Diego Fernández", rol: "Mesero", turno: "Matutino" },
      { nombre: "Laura Sánchez", rol: "Mesero", turno: "Vespertino" },
      { nombre: "José Torres", rol: "Mesero", turno: "Vespertino" },
      { nombre: "Ricardo Moreno", rol: "Mesero", turno: "Nocturno" },
      { nombre: "Valeria Ortiz", rol: "Mesero", turno: "Nocturno" },
      // 6 Cocineros
      { nombre: "Ana López", rol: "Cocinero", turno: "Matutino" },
      { nombre: "Roberto Martínez", rol: "Cocinero", turno: "Matutino" },
      { nombre: "Miguel Ángel Ruiz", rol: "Cocinero", turno: "Vespertino" },
      { nombre: "Sofía Mendoza", rol: "Cocinero", turno: "Vespertino" },
      { nombre: "Carmen Delgado", rol: "Cocinero", turno: "Nocturno" },
      { nombre: "Alberto Vargas", rol: "Cocinero", turno: "Nocturno" },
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
      clientesHoy: 110,
      clientesAyer: 100,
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
    clientesPorHora: [
      { hora: "08:00", cantidad: 15 },
      { hora: "09:00", cantidad: 22 },
      { hora: "10:00", cantidad: 28 },
      { hora: "11:00", cantidad: 35 },
      { hora: "12:00", cantidad: 45 },
      { hora: "13:00", cantidad: 55 },
      { hora: "14:00", cantidad: 50 },
      { hora: "15:00", cantidad: 40 },
      { hora: "16:00", cantidad: 30 },
      { hora: "17:00", cantidad: 32 },
      { hora: "18:00", cantidad: 36 },
      { hora: "19:00", cantidad: 38 },
    ],
    pedidosPorHora: [
      { hora: "08:00", cantidad: 7 },
      { hora: "09:00", cantidad: 10 },
      { hora: "10:00", cantidad: 12 },
      { hora: "11:00", cantidad: 14 },
      { hora: "12:00", cantidad: 18 },
      { hora: "13:00", cantidad: 20 },
      { hora: "14:00", cantidad: 19 },
      { hora: "15:00", cantidad: 15 },
      { hora: "16:00", cantidad: 12 },
      { hora: "17:00", cantidad: 13 },
      { hora: "18:00", cantidad: 14 },
      { hora: "19:00", cantidad: 14 },
    ],
    ingresosPorCategoria: [
      { categoria: "Platillos", ingresos: 20000 },
      { categoria: "Bebidas", ingresos: 7000 },
      { categoria: "Postres", ingresos: 1500 },
      { categoria: "Ensaladas", ingresos: 1200 },
      { categoria: "Extras", ingresos: 5500 },
    ],
    metodosPago: {
      efectivo: 14080, // 40%
      tarjeta: 17600, // 50%
      digital: 3520, // 10%
    },
    ticketPromedioPorDia: [
      205, 208, 210, 212, 211, 209, 208, 210, 211, 212, 210, 209, 208, 210, 212,
      213, 211, 209, 208, 210, 211, 212, 210, 209, 208, 207, 209, 210, 211, 210,
    ],
    personalActivo: [
      // 1 Gerente
      { nombre: "Alejandro Cruz", rol: "Gerente", turno: "Completo" },
      // 3 Cajeros
      { nombre: "Daniel Ponce", rol: "Cajero", turno: "Matutino" },
      { nombre: "Claudia Reyes", rol: "Cajero", turno: "Vespertino" },
      { nombre: "Marcos Aguilar", rol: "Cajero", turno: "Nocturno" },
      // 6 Meseros
      { nombre: "Diego Fernández", rol: "Mesero", turno: "Matutino" },
      { nombre: "Laura Sánchez", rol: "Mesero", turno: "Matutino" },
      { nombre: "José Torres", rol: "Mesero", turno: "Vespertino" },
      { nombre: "Valeria Ortiz", rol: "Mesero", turno: "Vespertino" },
      { nombre: "Andrea López", rol: "Mesero", turno: "Nocturno" },
      { nombre: "Pablo García", rol: "Mesero", turno: "Nocturno" },
      // 6 Cocineros
      { nombre: "Sergio Domínguez", rol: "Cocinero", turno: "Matutino" },
      { nombre: "Lucía Navarro", rol: "Cocinero", turno: "Matutino" },
      { nombre: "Jorge Álvarez", rol: "Cocinero", turno: "Vespertino" },
      { nombre: "Carmen Delgado", rol: "Cocinero", turno: "Vespertino" },
      { nombre: "Alberto Vargas", rol: "Cocinero", turno: "Nocturno" },
      { nombre: "Paola Núñez", rol: "Cocinero", turno: "Nocturno" },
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
      clientesHoy: 130,
      clientesAyer: 120,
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
    clientesPorHora: [
      { hora: "08:00", cantidad: 18 },
      { hora: "09:00", cantidad: 28 },
      { hora: "10:00", cantidad: 35 },
      { hora: "11:00", cantidad: 42 },
      { hora: "12:00", cantidad: 55 },
      { hora: "13:00", cantidad: 65 },
      { hora: "14:00", cantidad: 60 },
      { hora: "15:00", cantidad: 45 },
      { hora: "16:00", cantidad: 33 },
      { hora: "17:00", cantidad: 36 },
      { hora: "18:00", cantidad: 40 },
      { hora: "19:00", cantidad: 42 },
    ],
    pedidosPorHora: [
      { hora: "08:00", cantidad: 8 },
      { hora: "09:00", cantidad: 12 },
      { hora: "10:00", cantidad: 15 },
      { hora: "11:00", cantidad: 18 },
      { hora: "12:00", cantidad: 22 },
      { hora: "13:00", cantidad: 24 },
      { hora: "14:00", cantidad: 22 },
      { hora: "15:00", cantidad: 17 },
      { hora: "16:00", cantidad: 14 },
      { hora: "17:00", cantidad: 14 },
      { hora: "18:00", cantidad: 15 },
      { hora: "19:00", cantidad: 14 },
    ],
    ingresosPorCategoria: [
      { categoria: "Platillos", ingresos: 24000 },
      { categoria: "Bebidas", ingresos: 9000 },
      { categoria: "Postres", ingresos: 2000 },
      { categoria: "Ensaladas", ingresos: 1800 },
      { categoria: "Extras", ingresos: 8000 },
    ],
    metodosPago: {
      efectivo: 12840, // 30%
      tarjeta: 21400, // 50%
      digital: 8560, // 20%
    },
    ticketPromedioPorDia: [
      215, 218, 220, 222, 221, 219, 218, 220, 221, 222, 220, 219, 218, 220, 222,
      223, 221, 219, 218, 220, 221, 222, 220, 219, 218, 217, 219, 220, 221, 220,
    ],
    personalActivo: [
      // 1 Gerente
      { nombre: "Fernando Silva", rol: "Gerente", turno: "Completo" },
      // 3 Cajeros
      { nombre: "Raúl Campos", rol: "Cajero", turno: "Matutino" },
      { nombre: "Diana Pérez", rol: "Cajero", turno: "Vespertino" },
      { nombre: "César Morales", rol: "Cajero", turno: "Nocturno" },
      // 6 Meseros
      { nombre: "Gabriela Castro", rol: "Mesero", turno: "Matutino" },
      { nombre: "Ricardo Moreno", rol: "Mesero", turno: "Matutino" },
      { nombre: "Valeria Ortiz", rol: "Mesero", turno: "Vespertino" },
      { nombre: "Héctor Jiménez", rol: "Mesero", turno: "Vespertino" },
      { nombre: "Santiago Ruiz", rol: "Mesero", turno: "Nocturno" },
      { nombre: "Mónica Chávez", rol: "Mesero", turno: "Nocturno" },
      // 6 Cocineros
      { nombre: "Carmen Delgado", rol: "Cocinero", turno: "Matutino" },
      { nombre: "Alberto Vargas", rol: "Cocinero", turno: "Matutino" },
      { nombre: "Iván Torres", rol: "Cocinero", turno: "Vespertino" },
      { nombre: "María Fernanda Soto", rol: "Cocinero", turno: "Vespertino" },
      { nombre: "Kevin Hernández", rol: "Cocinero", turno: "Nocturno" },
      { nombre: "Rafael Castillo", rol: "Cocinero", turno: "Nocturno" },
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
  { id: "cat-001", nombre: "Platillos", orden: 1 },
  { id: "cat-002", nombre: "Bebidas", orden: 2 },
  { id: "cat-003", nombre: "Postres", orden: 3 },
  { id: "cat-004", nombre: "Ensaladas", orden: 4 },
  { id: "cat-005", nombre: "Extras", orden: 5 },
];

// Productos del menú digital
export const productos: Producto[] = [
  // PLATILLOS
  {
    id: "prod-002",
    nombre: "Mole poblano con arroz rojo",
    descripcion:
      "Pieza de pollo bañada en mole artesanal de chiles, especias, semillas y un toque de chocolate; servida con arroz rojo y tortillas.",
    precio: 110,
    imagen: "/Menu/MOLE.png",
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
    nombre: "Cochinita pibil",
    descripcion:
      "Cerdo marinado en achiote y cítricos, cocción lenta en hoja de plátano; se sirve deshebrado con cebolla morada en escabeche y tortillas calientes.",
    precio: 125,
    imagen: "/Menu/PIBIL.png",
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
    nombre: "Pozole rojo",
    descripcion:
      "Caldo tradicional de maíz cacahuazintle con carne de cerdo, acompañado de lechuga, rábano, orégano, cebolla, limón y tostadas.",
    precio: 110,
    imagen: "/Menu/POZOLE.png",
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
    nombre: "Enchiladas verdes",
    descripcion:
      "Tres tortillas rellenas (pollo o queso) bañadas en salsa de tomatillo y chile verde, con crema, queso y cebolla; opción de gratinar.",
    precio: 95,
    imagen: "/Menu/VERDES.png",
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
    descripcion:
      "Infusión de flor de Jamaica de color rubí, sabor cítrico y ligeramente ácido; servida bien fría.",
    precio: 25,
    imagen: "/Menu/jamaica.png",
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
    descripcion:
      "Bebida cremosa de arroz con canela y vainilla, ligeramente endulzada; refrescante y aromática.",
    precio: 25,
    imagen: "/Menu/horcha.png",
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
    nombre: "Agua de tamarindo",
    descripcion:
      "Bebida ámbar de pulpa de tamarindo con notas agridulces y toques de piloncillo; ideal para acompañar comidas especiadas.",
    precio: 25,
    imagen: "/Menu/tamarindo.png",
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
    nombre: "Limonada con chía",
    descripcion:
      "Limonada ligera con semillas de chía hidratadas; textura divertida, fuente de fibra y muy hidratante. (Dulzor: medio-bajo)",
    precio: 25,
    imagen: "/Menu/limonada.png",
    categoria: "cat-002",
    popular: true,
  },

  // POSTRES
  {
    id: "prod-011",
    nombre: "Flan napolitano",
    descripcion:
      "Flan cremoso de vainilla horneado a baño María con caramelo ámbar; textura sedosa y final mantequilloso. Se sirve frío con frutos rojos.",
    precio: 45,
    imagen: "/Menu/flan.png",
    categoria: "cat-003",
  },
  {
    id: "prod-012",
    nombre: "Pastel de tres leches",
    descripcion:
      "Bizcocho esponjoso embebido en mezcla de tres leches, cubierto con crema batida y canela; dulce, húmedo y refrescante. Opción con fresas.",
    precio: 55,
    imagen: "/Menu/3leches.png",
    categoria: "cat-003",
    popular: true,
  },
  {
    id: "prod-013",
    nombre: "Jericalla tapatía",
    descripcion:
      "Flan horneado estilo Guadalajara, con costrita dorada en la superficie, notas de vainilla y canela. Textura suave y cremosa; se sirve frío.",
    precio: 45,
    imagen: "/Menu/jericalla.png",
    categoria: "cat-003",
  },
  {
    id: "prod-014",
    nombre: "Buñuelos de viento con miel de piloncillo",
    descripcion:
      "Buñuelos ligeros y crujientes espolvoreados con azúcar y canela, acompañados de miel tibia de piloncillo y cítricos. Ideales para compartir.",
    precio: 35,
    imagen: "/Menu/bunoelos.png",
    categoria: "cat-003",
    popular: true,
  },

  // ENSALADAS
  {
    id: "prod-015",
    nombre: "Ensalada de nopales asados",
    descripcion:
      "Tiras de nopal a la plancha con jitomate, cebolla morada, cilantro y queso fresco; aderezo de limón y orégano. ",
    precio: 15,
    imagen: "/Menu/NOPAL.png",
    categoria: "cat-004",
  },
  {
    id: "prod-016",
    nombre: "Ensalada César (estilo Tijuana)",
    descripcion:
      "Lechuga romana crujiente, aderezo César artesanal con ajo y anchoa, crutones de pan rústico y parmesano. ",
    precio: 50,
    imagen: "/Menu/CESAR.png",
    categoria: "cat-004",
  },
  {
    id: "prod-017",
    nombre: "Ensalada de jícama y pepino",
    descripcion:
      "Julianas de jícama y pepino con chile en polvo, limón y sal de mar; toque de menta.",
    precio: 25,
    imagen: "/Menu/JICAMA.png",
    categoria: "cat-004",
  },
  {
    id: "prod-018",
    nombre: "Ensalada de mango con chile y pepita",
    descripcion:
      "Cubos de mango, mezcla de hojas verdes, pepita tostada y cebolla morada; vinagreta de chile guajillo y cítricos. ",
    precio: 25,
    imagen: "/Menu/MANGO.png",
    categoria: "cat-004",
  },

  // EXTRAS
  {
    id: "prod-019",
    nombre: "Guacamole clásico",
    descripcion:
      "Aguacate machacado con jitomate, cebolla, cilantro y limón; cremoso y fresco. Ideal para compartir con totopos.",
    precio: 85,
    imagen: "/Menu/guaca.png",
    categoria: "cat-005",
  },
  {
    id: "prod-020",
    nombre: "Totopos con salsas",
    descripcion:
      "Totopos crujientes de maíz acompañados de salsa roja tatemada y salsa verde de tomatillo. (Picor: suave medio)",
    precio: 60,
    imagen: "/Menu/totos.png",
    categoria: "cat-005",
    popular: true,
  },
  {
    id: "prod-021",
    nombre: "Frijoles charros",
    descripcion:
      "Frijoles caldosos con tocino, chorizo y chile; ahumados, especiados y reconfortantes.",
    precio: 65,
    imagen: "/Menu/rancheros.png",
    categoria: "cat-005",
  },
  {
    id: "prod-022",
    nombre: "Queso fundido con chorizo",
    descripcion:
      "Queso derretido estilo norteño con chorizo dorado y toque de orégano; servido burbujeante en cazuela, acompañado de tortillas calientes.",
    precio: 105,
    imagen: "/Menu/fundido.png",
    categoria: "cat-005",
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
    clientesHoy: sucursales.reduce((sum, s) => sum + s.metricas.clientesHoy, 0),
    clientesAyer: sucursales.reduce(
      (sum, s) => sum + s.metricas.clientesAyer,
      0
    ),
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

// Obtener totales sintéticos para un período (días).
// Devuelve ventas, pedidos, clientes y ticketPromedio aproximados para demo.
export function getPeriodTotals(
  sucursalId: string | "todas",
  days: number
): {
  ventas: number;
  pedidos: number;
  clientes: number;
  ticketPromedio: number;
} {
  const applyToSucursal = (s: Sucursal) => {
    // Simplemente escalamos los valores de 'hoy' por el número de días
    const ventas = Math.round(s.metricas.ventasHoy * days);
    const pedidos = Math.round(s.metricas.pedidosHoy * days);
    const clientes = Math.round(s.metricas.clientesHoy * days);
    // Intentamos usar una serie histórica de ticket promedio si existe
    let ticketPromedio = s.metricas.ticketPromedio;
    if (
      days > 1 &&
      Array.isArray((s as any).ticketPromedioPorDia) &&
      (s as any).ticketPromedioPorDia.length > 0
    ) {
      const arr: number[] = (s as any).ticketPromedioPorDia as number[];
      const slice = arr.slice(Math.max(0, arr.length - days));
      const avg = Math.round(slice.reduce((a, b) => a + b, 0) / slice.length);
      ticketPromedio = avg;
    }
    return { ventas, pedidos, clientes, ticketPromedio };
  };

  if (sucursalId === "todas") {
    const acc = sucursales.reduce(
      (a, s) => {
        const t = applyToSucursal(s);
        a.ventas += t.ventas;
        a.pedidos += t.pedidos;
        a.clientes += t.clientes;
        // ticket promedio global: weighted by ventas -> aproximación
        a.ticketSum += t.ticketPromedio * t.pedidos;
        a.pedidosSum += t.pedidos;
        return a;
      },
      { ventas: 0, pedidos: 0, clientes: 0, ticketSum: 0, pedidosSum: 0 }
    );
    const ticketPromedio = acc.pedidosSum
      ? Math.round(acc.ticketSum / acc.pedidosSum)
      : 0;
    return {
      ventas: acc.ventas,
      pedidos: acc.pedidos,
      clientes: acc.clientes,
      ticketPromedio,
    };
  }

  const s = sucursales.find((x) => x.id === sucursalId);
  if (!s) {
    // Fallback: consolidado si no existe sucursal
    return getPeriodTotals("todas", days);
  }
  return applyToSucursal(s);
}
