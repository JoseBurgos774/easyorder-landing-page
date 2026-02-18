'use client'


import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageCircle, Rocket, Wrench, Shield, BarChart3, Bot, Smartphone, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'


const faqs = [
  {
    category: 'General',
    questions: [
      { q: '¿Qué es EasyOrder y cómo funciona?', a: 'EasyOrder es un ecosistema de gestión para restaurantes que centraliza pedidos, pagos, inventario, personal y reportes. Los comensales ordenan mediante código QR o WhatsApp y el restaurante controla todo desde un panel único.' },
      { q: '¿Qué ventajas tiene frente a otros sistemas POS?', a: 'A diferencia de otros POS, EasyOrder conecta todas las áreas: cocina, meseros, cajas y administración. Ofrece reportes en tiempo real, permisos granulares y experiencia directa para el comensal sin intermediarios.' },
      { q: '¿Necesito instalar algo?', a: 'No. EasyOrder funciona 100 % en la nube. Puedes acceder desde cualquier navegador, tableta o teléfono. Las apps móviles para meseros y cocina están disponibles en Android.' },
      { q: '¿Puedo usarlo en más de un dispositivo?', a: 'Sí. Cada usuario puede iniciar sesión desde múltiples dispositivos según sus permisos. Las acciones se sincronizan en tiempo real entre todos los puntos.' },
      { q: '¿Cuánto tarda la implementación?', a: 'El alta básica se completa en menos de 24 horas. Configuramos tu menú, usuarios y sucursales y realizamos capacitación remota o presencial según tu plan.' },
      { q: '¿Qué requisitos técnicos necesito?', a: 'Solo conexión estable a Internet y un navegador moderno. Para la app de cocina o meseros se recomienda Android 10 o superior.' },
      { q: '¿Puedo migrar desde otro sistema?', a: 'Sí. Nuestro equipo puede importar tus productos, menús, clientes y configuraciones desde Excel o CSV sin costo adicional.' },
      { q: '¿Qué idiomas soporta?', a: 'Actualmente español e inglés. En planes Enterprise se puede personalizar la localización completa del sistema.' },
      { q: '¿Funciona con propinas o servicio incluido?', a: 'Sí. Puedes configurar propinas manuales, automáticas o por porcentaje; también cargos por servicio o delivery.' },
      { q: '¿Puedo mostrar fotos y descripciones en el menú digital?', a: 'Sí, cada producto puede tener imágenes, descripciones y etiquetas de alérgenos o ingredientes destacados.' },
    ],
  },
  {
    category: 'Planes, precios y facturación',
    questions: [
      { q: '¿Cuáles son los planes disponibles?', a: 'Plan Free (básico), Plan Plus (multi-sucursal), Plan Pro (incluye integraciones y CRM) y Enterprise (personalizado). Todos permiten pedidos por QR y administración centralizada.' },
      { q: '¿Cómo se realiza el pago de la suscripción?', a: 'Aceptamos tarjeta de crédito, débito o transferencia bancaria. La factura se emite automáticamente cada mes.' },
      { q: '¿Puedo cambiar de plan cuando quiera?', a: 'Sí. Puedes subir o bajar de plan sin penalización; los cambios se aplican en tu siguiente ciclo de facturación.' },
      { q: '¿Ofrecen periodo de prueba?', a: 'Sí. Todos los planes pagos incluyen 14 días gratuitos sin tarjeta requerida.' },
      { q: '¿Hay comisiones por transacción?', a: 'No cobramos comisiones sobre tus ventas. Solo aplican las tarifas del procesador de pagos que elijas (ej. Stripe o Mercado Pago).' },
      { q: '¿Qué incluye el plan Free?', a: 'Incluye un restaurante y una sucursal, pedidos por QR ilimitados, reportes básicos y soporte por correo electrónico.' },
      { q: '¿Puedo solicitar facturas fiscales?', a: 'Sí, el sistema genera facturas electrónicas (CFDI 4.0 en México) y las envía automáticamente al correo del cliente.' },
      { q: '¿Puedo pagar anualmente?', a: 'Sí. Los planes anuales tienen 15 % de descuento y soporte prioritario.' },
    ],
  },
  {
    category: 'Configuración inicial',
    questions: [
      { q: '¿Cómo doy de alta mi restaurante?', a: 'Desde el panel de administración elige “Restaurantes > Nuevo”. Completa los datos básicos, logotipo y portada. El sistema creará automáticamente la primera sucursal.' },
      { q: '¿Cómo agrego una sucursal?', a: 'En el módulo “Sucursales” selecciona “Agregar sucursal”, define su dirección, métodos de pago y precios locales. Cada sucursal puede tener horarios propios.' },
      { q: '¿Cómo configuro métodos de pago?', a: 'Desde Configuración > Pagos puedes activar efectivo, terminal o integración con Stripe. También puedes habilitar propinas automáticas.' },
      { q: '¿Cómo agrego usuarios y roles?', a: 'Ve a Administración > Usuarios > Agregar. Asigna un rol (mesero, cajero, gerente, etc.) y opcionalmente una sucursal. El rol define sus permisos.' },
      { q: '¿Puedo personalizar el diseño del menú digital?', a: 'Sí. Puedes elegir colores, logotipo, fotos de portada y banners. Los cambios se aplican en tiempo real al menú visible por QR.' },
      { q: '¿Cómo imprimo los códigos QR?', a: 'Desde el módulo “Mesas” elige la opción “Descargar QR” individual o masivo. Cada QR identifica la mesa y sucursal correspondiente.' },
      { q: '¿Qué hago si necesito más mesas o salas?', a: 'Desde Mesas > Agregar > selecciona la sala correspondiente. Puedes crear, editar o desactivar mesas según la capacidad actual del restaurante.' },
      { q: '¿Cómo asigno meseros a mesas?', a: 'Desde “Asignar Mesas” elige el mesero y las mesas correspondientes. Esto define qué pedidos verá cada uno en su app.' },
      { q: '¿Puedo cargar mi menú desde Excel?', a: 'Sí. En Productos > Importar puedes subir un archivo .csv o .xlsx con nombre, precio, categoría e imagen.' },
      { q: '¿Qué permisos debo otorgar para que un usuario vea todo?', a: 'El rol AdminSistema (ID 1) tiene acceso total sin restricciones. No requiere filtros de restaurante ni sucursal.' },
    ],
  },
  {
    category: 'Pedidos y mesas',
    questions: [
      { q: '¿Cómo crea un mesero un pedido?', a: 'Desde su app selecciona la mesa, añade productos del menú y confirma el pedido. Este se envía automáticamente a cocina y aparece en el panel de caja.' },
      { q: '¿Cómo edita o cancela un pedido?', a: 'Los meseros o cajeros con permiso “pedidos:actualizar” pueden modificar o cancelar pedidos siempre que no estén cerrados ni pagados.' },
      { q: '¿Cómo se gestionan los pedidos por QR?', a: 'Cuando un cliente escanea el QR, se genera una sesión de mesa y pedido temporal. El comensal puede agregar productos y pagar; el pedido aparece asignado a esa mesa.' },
      { q: '¿Puedo dividir cuentas?', a: 'Sí. Puedes dividir el total por personas o productos antes de cobrar. El sistema genera múltiples comprobantes de pago si es necesario.' },
      { q: '¿Cómo se trasladan pedidos entre mesas?', a: 'Desde el pedido activo elige “Trasladar Pedido” y selecciona la mesa destino. Se conserva todo el historial y productos.' },
      { q: '¿Qué estados puede tener un pedido?', a: 'Pendiente, en preparación, listo, entregado y cerrado. Cada cambio genera una notificación en los módulos correspondientes.' },
      { q: '¿Cómo se notifica a cocina?', a: 'Cada pedido o modificación se envía automáticamente a la pantalla de cocina con sonido y alerta visual.' },
      { q: '¿Qué pasa si se apaga la tableta?', a: 'Al reconectarse, la app recupera todos los pedidos abiertos gracias a la sincronización en la nube.' },
    ],
  },
  {
    category: 'Cajas y pagos',
    questions: [
      { q: '¿Cómo abro una caja?', a: 'Desde el módulo “Cajas” selecciona “Abrir caja”. Define el monto inicial y el cajero responsable. El sistema registrará todos los movimientos hasta el cierre.' },
      { q: '¿Qué movimientos se registran?', a: 'Ingresos, egresos, propinas, ventas y cierres. Cada acción queda asociada al usuario y sucursal correspondiente.' },
      { q: '¿Puedo hacer cortes parciales?', a: 'Sí, puedes realizar cortes intermedios sin cerrar la caja; el sistema mostrará el balance actualizado.' },
      { q: '¿Cómo cierro una caja?', a: 'Selecciona “Cerrar caja” y el sistema genera automáticamente el reporte de diferencias, totales y propinas. Este puede exportarse o imprimirse.' },
      { q: '¿Puedo usar varias cajas en una sucursal?', a: 'Sí. Cada cajero puede tener su caja independiente para facilitar control y auditoría.' },
      { q: '¿Se pueden registrar egresos manuales?', a: 'Sí, por ejemplo para compras menores o devoluciones. El sistema los resta automáticamente del balance.' },
      { q: '¿Puedo usar terminal de pago físico?', a: 'Sí. Integraciones con Stripe Terminal o Mercado Pago Point permiten registrar pagos automáticos en la caja.' },
      { q: '¿Cómo gestiono propinas?', a: 'Las propinas se pueden distribuir automáticamente entre personal o registrar manualmente por caja o por ticket.' },
    ],
  },
  {
    category: 'Módulo Cocina',
    questions: [
      { q: '¿Cómo ve el cocinero los pedidos?', a: 'En la pantalla de Cocina aparecen en tiempo real todas las comandas pendientes ordenadas por hora y mesa.' },
      { q: '¿Puede cambiar el estado de un pedido?', a: 'Sí, puede marcarlo como “en preparación”, “listo” o “entregado”. Estos cambios se reflejan automáticamente en la vista del mesero.' },
      { q: '¿Puedo asignar pedidos a estaciones específicas?', a: 'Sí, puedes dividir el flujo por estaciones (bar, cocina fría, parrilla, postres, etc.). Cada estación ve solo los productos que le corresponden.' },
      { q: '¿Se pueden imprimir tickets de cocina?', a: 'Sí. Puedes conectar impresoras Bluetooth o LAN y configurar un formato de impresión por estación.' },
      { q: '¿Qué pasa si un pedido se cancela?', a: 'El pedido desaparece de la pantalla de cocina y se registra como cancelado en el historial con motivo y responsable.' },
    ],
  },
  {
    category: 'Reportes y métricas',
    questions: [
      { q: '¿Qué tipos de reportes existen?', a: 'Ventas, pedidos, sesiones, gastos, propinas, desempeño de meseros, productos más vendidos y métricas por hora o día.' },
      { q: '¿Puedo filtrar por sucursal o fecha?', a: 'Sí. Todos los reportes incluyen filtros por rango de fechas, usuario, sucursal y tipo de pedido.' },
      { q: '¿Se pueden exportar los datos?', a: 'Sí, en formato CSV o XLSX para análisis externo o importación contable.' },
      { q: '¿Puedo ver métricas en tiempo real?', a: 'Sí. El panel muestra totales y gráficos actualizados sin necesidad de recargar la página.' },
      { q: '¿Qué es el mapa de calor de mesas?', a: 'Es una vista visual que muestra cuáles mesas generan más ventas, propinas y ocupación a lo largo del día.' },
      { q: '¿Cómo puedo controlar el rendimiento del personal?', a: 'Los reportes de desempeño muestran ventas por mesero, tiempos de atención y propinas promedio.' },
      { q: '¿Puedo recibir reportes automáticos por correo?', a: 'Sí, los usuarios con permisos pueden programar reportes diarios o semanales enviados automáticamente al correo registrado.' },
    ],
  },
  {
    category: 'Roles y permisos avanzados',
    questions: [
      { q: '¿Qué es un permiso en EasyOrder?', a: 'Es una clave que habilita o restringe una acción específica, como “menus:crear” o “pedidos:actualizar_estado”.' },
      { q: '¿Cómo asigno permisos a un rol?', a: 'Solo el AdminSistema puede hacerlo desde /admin/permisos. Selecciona el rol, alcance (global, restaurante o sucursal) y los permisos deseados.' },
      { q: '¿Qué significa alcance global, restaurante o sucursal?', a: 'Global aplica a todo el sistema, restaurante a un negocio específico y sucursal a una unidad concreta. Los permisos se combinan sumando todos los alcances.' },
      { q: '¿Qué pasa si un usuario cambia de rol?', a: 'Debe cerrar sesión y volver a entrar para que se recalculen sus permisos efectivos.' },
      { q: '¿Cómo saber qué permisos tengo?', a: 'En tu perfil o token de sesión puedes ver la lista de permisos activos según tu rol.' },
      { q: '¿Qué pasa si un usuario intenta acceder sin permiso?', a: 'El sistema devuelve un error 403 – Permiso insuficiente y bloquea la operación.' },
    ],
  },
  {
    category: 'Multi-tenant y sucursales',
    questions: [
      { q: '¿Qué significa arquitectura multi-tenant?', a: 'Cada restaurante y sucursal funciona en su propio espacio de datos aislado. Un usuario solo ve la información del negocio al que pertenece.' },
      { q: '¿Puedo administrar varios restaurantes?', a: 'Sí. Los dueños o usuarios con permisos globales pueden cambiar de restaurante desde el panel sin cerrar sesión.' },
      { q: '¿Cómo selecciona la app la sucursal activa?', a: 'Cada request envía los encabezados “x-restaurant-id” y “x-sucursal-ids”. El backend usa estos valores para filtrar la información automáticamente.' },
      { q: '¿Qué pasa si intento acceder a otra sucursal?', a: 'El sistema bloquea la solicitud y registra el intento como “TENANT_SUCURSAL_NOT_OWNED”.' },
      { q: '¿Puedo tener diferentes precios por sucursal?', a: 'Sí, cada sucursal puede definir precios y disponibilidad distintos sin afectar a las demás.' },
      { q: '¿Cómo se sincronizan los cambios?', a: 'Cualquier modificación en el restaurante o sucursal se replica en tiempo real a todas las apps conectadas mediante eventos WebSocket.' },
    ],
  },
  {
    category: 'Seguridad y privacidad',
    questions: [
      { q: '¿Cómo protege EasyOrder mis datos?', a: 'Utiliza cifrado AES y TLS, tokens JWT seguros y cookies HttpOnly. Todos los accesos quedan auditados.' },
      { q: '¿Quién tiene acceso a mi información?', a: 'Solo los usuarios con los permisos correspondientes y el equipo de soporte autorizado bajo acuerdo de confidencialidad.' },
      { q: '¿Realizan respaldos automáticos?', a: 'Sí, los datos se respaldan diariamente en servidores redundantes.' },
      { q: '¿Cumple con la Ley de Protección de Datos?', a: 'Sí, seguimos los lineamientos de la LFPDPPP y el RGPD europeo en materia de privacidad.' },
      { q: '¿Puedo eliminar mi cuenta?', a: 'Sí. Puedes solicitar la eliminación completa de tus datos en cualquier momento desde el panel o por correo a soporte.' },
      { q: '¿Qué sucede si un token expira?', a: 'El sistema solicita renovación automática mediante el endpoint /api/auth/v2/refresh sin que tengas que volver a iniciar sesión.' },
      { q: '¿Qué es el error 401?', a: 'Indica que tu token de acceso expiró o no es válido. Solo inicia sesión nuevamente para resolverlo.' },
    ],
  },
  {
    category: 'Soporte y ayuda técnica',
    questions: [
      { q: '¿Cómo contacto al soporte?', a: 'Puedes escribirnos desde el botón “Ayuda” en el panel, enviar correo a soporte@easyorder.mx o vía WhatsApp de soporte si tu plan lo incluye.' },
      { q: '¿En qué horario atienden?', a: 'Plan Free: lunes a viernes 9 a 18 h. | Plan Plus: lunes a sábado 8 a 22 h. | Plan Pro y Enterprise: 24/7.' },
      { q: '¿Dónde encuentro manuales y videos?', a: 'En nuestro Centro de Ayuda en línea con guías por módulo, videos cortos y ejemplos de configuración.' },
      { q: '¿Qué hago si olvidé mi contraseña?', a: 'En la pantalla de inicio de sesión selecciona “¿Olvidaste tu contraseña?” y sigue las instrucciones. Recibirás un enlace de restablecimiento por correo.' },
      { q: '¿Qué pasa si se cae mi Internet?', a: 'El sistema guarda los pedidos localmente y los sincroniza cuando vuelve la conexión. Ningún pedido se pierde.' },
      { q: '¿Cómo reporto un error o sugerencia?', a: 'Desde el panel elige “Centro de soporte > Reportar problema”. También puedes enviar captura de pantalla y descripción del paso a paso.' },
      { q: '¿Cómo sé si hay una actualización disponible?', a: 'Las apps de meseros y cocina se actualizan automáticamente. En el panel aparecerá un aviso cuando haya una nueva versión.' },
      { q: '¿Puedo acceder a un ambiente de pruebas?', a: 'Sí, ofrecemos un entorno sandbox para entrenamiento o desarrollo de integraciones.' },
    ],
  },
  {
    category: 'Administración: Dashboard y Sucursales',
    questions: [
      { q: '¿Cómo puedo ver los ingresos de una sucursal específica?', a: 'En el Dashboard, usa el selector de sucursal (arriba a la derecha). Los indicadores mostrarán ventas, ingresos, pedidos y comensales solo de esa unidad.' },
      { q: '¿Cómo puedo agregar una nueva sucursal?', a: 'Ve a “Administración > Sucursales > Agregar”. Completa nombre, dirección, métodos de pago y tipo. Al guardar, se crean su QR y caja base.' },
      { q: '¿Qué tipo de sucursal selecciono si mi restaurante es de sushis?', a: 'Selecciona “Restaurante con mesas”. Te permite crear salas/mesas y manejar pedidos por QR o mostrador.' },
      { q: '¿Cómo puedo saber los ingresos de mi sucursal del día sábado?', a: 'En “Dashboard > Ventas”, filtra por fecha y elige el sábado deseado. Puedes exportar el resultado en CSV/XLSX.' },
      { q: '¿Cómo puedo saber cuántos clientes tengo actualmente en mis sucursales?', a: 'En “Mapa de calor de mesas” verás mesas activas y comensales por mesa; arriba aparece el total por sucursal.' },
      { q: '¿Cómo asigno un Cajero a mi sucursal?', a: 'En “Administración > Usuarios”, edita al usuario, cambia su rol a “Cajero” y asígnale la sucursal. Guarda para habilitar apertura de caja.' },
      { q: '¿Cómo puedo ver los movimientos de caja en tiempo real de mis sucursales?', a: 'En “Gestión de Cajas”, elige la sucursal. Verás ventas, egresos, propinas, aperturas/cierres en tiempo real.' },
      { q: '¿Cómo obtengo el reporte final de movimientos del día para el corte de caja?', a: 'En Caja activa, usa “Reporte del día” o “Exportar movimientos”. Incluye ingresos, egresos, ventas y propinas.' },
      { q: '¿Cómo hago el cierre de una caja?', a: 'En la caja activa, pulsa “Cerrar Caja”. Se calcula diferencia entre efectivo inicial, ventas y retiros, y se genera el reporte.' },
      { q: '¿Cómo puedo editar la información de un cajero?', a: 'En “Administración > Usuarios”, busca al cajero, pulsa “Editar” y ajusta nombre, correo, rol o sucursal. Guarda los cambios.' },
    ],
  },
  {
    category: 'Gestión de Cajas, Ventas y Mapa de Calor',
    questions: [
      { q: '¿A qué se refiere con salas?', a: 'Son áreas físicas de la sucursal (comedor, terraza, barra) para organizar mesas en el mapa de calor.' },
      { q: 'Como administrador ¿puedo observar en tiempo real el estado de cada mesa en las diferentes sucursales?', a: 'Sí. Verás estado, pedidos y comensales de cada mesa por sucursal en tiempo real, con actualización automática.' },
      { q: '¿Aplica para diferentes ciudades del mismo estado (p. ej., Mazatlán y Culiacán)?', a: 'Sí. Si las sucursales pertenecen al mismo restaurante, puedes monitorearlas en tiempo real desde un solo panel.' },
      { q: '¿La distribución del mapa de calor refleja la distribución real?', a: 'Sí. Puedes arrastrar/posicionar mesas en el editor de salas para reflejar la disposición física real.' },
      { q: '¿Para qué me sirve saber la cantidad de comensales por mesa?', a: 'Para medir ocupación, rotación y ticket promedio por comensal, y así optimizar personal y horarios.' },
      { q: 'El canal “Local”, ¿qué significa?', a: 'Agrupa ventas presenciales (mesas o mostrador). Otros canales: Delivery, QR externo o App, según configuración.' },
      { q: '¿Apertura y cierre deben ser el mismo día?', a: 'No. Si operas hasta madrugada, el cierre puede ser en fecha posterior. El corte abarca desde apertura hasta el cierre manual.' },
      { q: '¿Los reportes diarios y mensuales solo tienen la apertura?', a: 'Incluyen apertura, movimientos, ventas, propinas, egresos y cierre. Filtra por rango de fechas.' },
      { q: 'En movimientos, ¿por qué los cobros de pedido se listan como productos?', a: 'Para trazabilidad: cada cobro se asocia al detalle vendido, útil para control y auditoría.' },
      { q: '¿Por qué ventas totales y número de ventas no coinciden?', a: 'El monto total puede incluir pedidos todavía pendientes; el conteo de ventas solo considera pedidos cerrados/pagados.' },
    ],
  },
  {
    category: 'Gestión de Trabajadores, Mesas y Estadísticas de Productos',
    questions: [
      { q: '¿Se pueden agregar más opciones de puestos de trabajo?', a: 'Sí. Crea roles personalizados en “Administración > Roles” con permisos específicos.' },
      { q: '¿Puedo añadir una foto de perfil al trabajador?', a: 'Sí. Al crear/editar el usuario, sube la imagen; se mostrará en asignaciones y reportes.' },
      { q: '¿Cuál es el máximo número de trabajadores que puedo añadir?', a: 'Depende del plan: Free (hasta 5), Plus (hasta 20), Pro/Enterprise (ilimitados).' },
      { q: '¿Al desactivar un trabajador queda eliminado?', a: 'No. Solo pierde el acceso. Su historial de pedidos/caja permanece para reportes.' },
      { q: '¿Cuál es el máximo número de salas y mesas que puedo tener?', a: 'No hay límite técnico, aunque recomendamos ≤200 mesas por sucursal para máxima fluidez visual.' },
      { q: '¿Se puede cambiar el color de las mesas?', a: 'Sí, en el editor de salas puedes asignar colores por zona/estado.' },
      { q: '¿Cómo elimino una mesa?', a: 'En “Mesas”, selecciona la mesa y elige “Eliminar” o “Desactivar”. Si hay pedidos abiertos, primero deben cerrarse.' },
      { q: '¿Puedo comparar las ventas entre 2 sucursales?', a: 'Sí. En “Estadísticas de Productos” elige ambas sucursales en filtros para ver comparativos y gráficos.' },
      { q: '¿Qué indica la tendencia de un producto?', a: 'Si sus ventas suben o bajan respecto al periodo anterior; se calcula con promedio de ventas diarias.' },
      { q: '¿Se puede comparar ventas del año actual vs. anterior?', a: 'Sí. En “Reportes > Comparativos” selecciona ambos rangos anuales para ver variaciones por producto/categoría/sucursal.' },
    ],
  },
  {
    category: 'Gestión de Menús y Pedidos de Sucursales',
    questions: [
      { q: '¿Cómo creo un nuevo menú para una sucursal y defino su horario?', a: 'En “Menús > Crear”, elige sucursal, asigna nombre y horarios por día (ej. desayuno 8–12 h). Guarda para activarlo.' },
      { q: '¿Cómo activo o desactivo temporalmente un menú sin eliminarlo?', a: 'En la lista de menús usa el interruptor de estado. Desactivado no se muestra al cliente, pero se conserva la configuración.' },
      { q: '¿Cómo edito el nombre del menú y su disponibilidad por días/horas desde "Ver"?', a: 'En “Menús > Ver”, selecciona “Editar” y ajusta nombre, descripción, días y rangos horarios.' },
      { q: '¿Cómo agrego categorías al menú y controlo su visibilidad?', a: 'En la edición del menú, “Agregar Categoría” y define si estará visible (activa) o no para comensales.' },
      { q: '¿Cómo agrego productos existentes al menú y los asigno a una categoría (paso Productos)?', a: 'En “Productos” selecciona artículos del catálogo y asígnalos a categorías del menú; puedes ajustar precios por sucursal.' },
      { q: '¿Qué significa el "Precio Promedio" que aparece en Revisión y cómo se calcula?', a: 'Es el promedio de precios de los productos del menú (considerando variaciones por sucursal) y orienta sobre el ticket medio.' },
      { q: '¿Cómo filtro los pedidos por sucursal y por rango de fechas y cuándo usar Reset?', a: 'En “Pedidos”, usa filtros superiores (sucursal/fecha) y “Aplicar”. “Reset” limpia filtros y vuelve a la vista general.' },
      { q: '¿Cómo funciona el buscador y qué campos acepta?', a: 'Busca por # de pedido, mesa, cliente o producto con texto libre. Filtra al escribir, sin recargar.' },
      { q: '¿Qué significan los estados (Pendiente, Pagado, Cancelado) y cómo se actualizan?', a: 'Pendiente: en curso; Pagado: cerrado con pago registrado; Cancelado: anulado manualmente registrando motivo y responsable.' },
      { q: '¿Cómo ver el detalle de un pedido y entender sus montos y estado?', a: 'Abre el pedido para ver productos, cantidades, método de pago, propinas, impuestos, totales y estado. Desde ahí puedes imprimir o exportar.' },
    ],
  }
];


// Próximas mejoras del proyecto (roadmap breve)
const roadmap = [
  { title: 'Control de Inventarios', desc: 'Control de inventario precisos y predicción con IA.', status: 'En desarrollo', icon: Rocket },
  { title: 'Reportes avanzados', desc: 'Cohortes, RFM y métricas de recurrencia por segmento.', status: 'En desarrollo', icon: BarChart3 },
  { title: 'Integración con apps', desc: 'Obtén los pedidos de tus plataformas preferidas mediante EasyOrder.', status: 'En desarrollo', icon: Shield },
  { title: 'API', desc: 'Obtén acceso a nuestra API para integrar EasyOrder con tus sistemas.', status: 'En desarrollo', icon: Wrench },
  { title: 'Asistente con IA', desc: 'Respuestas a preguntas sobre tus ventas y recomendaciones.', status: 'En desarrollo', icon: Bot },
  { title: 'Nueva app de meseros', desc: 'Interfaz más rápida, modo offline y mejoras de UX.', status: 'En desarrollo', icon: Smartphone },
]

const statusStyle: Record<string, string> = {
  'En desarrollo': 'bg-primary-orange/10 text-primary-orange',
  'En pruebas': 'bg-neutral-100 text-neutral-700',
  'Planeado': 'bg-neutral-100 text-neutral-700',
  'Exploración': 'bg-neutral-100 text-neutral-700',
}


export default function CentroAyuda() {
    const [activeCategory, setActiveCategory] = useState('General')
    const [openQuestions, setOpenQuestions] = useState<string[]>([])
    const [query, setQuery] = useState('')

    const toggleQuestion = (question: string) => {
      setOpenQuestions(prev =>
        prev.includes(question)
          ? prev.filter(q => q !== question)
          : [...prev, question]
      )
    }

    // Normaliza acentos y mayúsculas para una búsqueda más flexible
    const normalize = (s: string) =>
      s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

    const hasQuery = query.trim().length > 0
    const qNorm = normalize(query.trim())

    const searchResults = hasQuery
      ? faqs.flatMap(cat =>
          cat.questions
            .map((item, idx) => ({
              ...item,
              category: cat.category,
              _key: `${cat.category}-${idx}`,
            }))
            .filter(item => normalize(`${item.q} ${item.a}`).includes(qNorm))
        )
      : []
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <div className="container-custom py-24">
          <div className="max-w-4xl mx-auto">

            {/* Content */}
            <div className="prose prose-lg max-w-none">

              <section id="faq" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Encuentra la solución
            <br />
            <span className="gradient-text">en segundos</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Busque en nuestros conocimientos, o contacte con nuestro equipo de soporte.
          </p>
        </motion.div>

                        {/* Buscador estilo píldora con bloque naranja derecho */}
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="flex items-center h-12 bg-neutral-50 rounded-lg shadow-sm overflow-hidden border border-neutral-200 mb-6 md:mb-8"
                >
                  <input
                    type="text"
                    placeholder="Buscar artículos"
                    aria-label="Buscar artículos"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-1 h-12 px-6 text-neutral-700 placeholder-neutral-400 bg-transparent focus:outline-none rounded-none"
                  />

                  <button
                    type="button"
                    aria-label="Buscar"
                    onClick={() => {
                      // opcional: hacer focus-out o mantener UX sin cambios
                      // la búsqueda es en tiempo real via onChange
                    }}
                    className="shrink-0 h-12 w-12 sm:w-14 flex items-center justify-center bg-primary-orange text-white hover:bg-primary-orange/90 transition-colors rounded-r-lg"
                  >
                    {/* icono de búsqueda */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                        </svg>
                  </button>
                </form>

        {/* Category Tabs (ocultos cuando hay búsqueda) */}
        {!hasQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-10 md:mb-12"
          >
            <div className="mx-auto max-w-xl w-full">
              <label className="sr-only" htmlFor="ayuda-category">Seleccionar categoría</label>
              <div className="relative">
                <select
                  id="ayuda-category"
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value)}
                  className="w-full h-12 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200 pl-4 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-orange/40 focus:border-neutral-300"
                >
                  {faqs.map((category) => (
                    <option key={category.category} value={category.category}>
                      {category.category}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              </div>
            </div>
          </motion.div>
        )}

        {/* Questions / Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {hasQuery
              ? (
                <>
                  {searchResults.length === 0 && (
                    <p className="text-center text-neutral-500">No se encontraron resultados para “{query}”.</p>
                  )}
                  {searchResults.map((item, index) => {
                    const id = `search-${item._key}`
                    return (
                      <motion.div
                        key={id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ delay: index * 0.03 }}
                        className="mb-3 md:mb-4"
                      >
                        <button
                          onClick={() => toggleQuestion(id)}
                          className="w-full text-left bg-white rounded-2xl shadow-soft hover:shadow-md transition-all duration-200 p-6"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                              <HelpCircle className="w-5 h-5 text-primary-orange mt-0.5 shrink-0" />
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg text-neutral-900">
                                  {item.q}
                                </h3>
                                <p className="text-xs text-neutral-500 mt-1">Categoría: {item.category}</p>
                              </div>
                            </div>
                            <ChevronDown
                              className={cn(
                                "w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-200",
                                openQuestions.includes(id) && "rotate-180"
                              )}
                            />
                          </div>
                          <AnimatePresence>
                            {openQuestions.includes(id) && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <p className="mt-4 text-neutral-600 leading-relaxed pl-8">
                                  {item.a}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </button>
                      </motion.div>
                    )
                  })}
                </>
              )
              : (
                faqs
                  .find(cat => cat.category === activeCategory)
                  ?.questions.map((item, index) => (
                    <motion.div
                      key={`${activeCategory}-${index}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: index * 0.05 }}
                      className="mb-3 md:mb-4"
                    >
                      <button
                        onClick={() => toggleQuestion(`${activeCategory}-${index}`)}
                        className="w-full text-left bg-white rounded-2xl shadow-soft hover:shadow-md transition-all duration-200 p-6"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <HelpCircle className="w-5 h-5 text-primary-orange mt-0.5 shrink-0" />
                            <h3 className="font-semibold text-lg text-neutral-900">
                              {item.q}
                            </h3>
                          </div>
                          <ChevronDown
                            className={cn(
                              "w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-200",
                              openQuestions.includes(`${activeCategory}-${index}`) && "rotate-180"
                            )}
                          />
                        </div>

                        <AnimatePresence>
                          {openQuestions.includes(`${activeCategory}-${index}`) && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <p className="mt-4 text-neutral-600 leading-relaxed pl-8">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </motion.div>
                  ))
              )}
          </AnimatePresence>
        </motion.div>

        {/* Próximas mejoras (Roadmap) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <div className="text-center mb-8 md:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 text-sm mb-3">
              <Sparkles className="w-4 h-4 text-primary-orange" />
              Roadmap
            </div>
            <h3 className="text-3xl md:text-4xl font-bold">
              Próximas <span className="gradient-text">mejoras</span>
            </h3>
            <p className="text-neutral-600 max-w-2xl mx-auto mt-3">
              Un vistazo a lo que estamos construyendo para potenciar tu restaurante.
            </p>
          </div>

          <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {roadmap.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="bg-white rounded-2xl shadow-soft hover:shadow-md transition-all p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 rounded-xl bg-gradient-soft p-2">
                      <Icon className="w-5 h-5 text-primary-orange" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-semibold text-neutral-900">{item.title}</h4>
                        <span className={cn('text-xs px-2.5 py-1 rounded-full whitespace-nowrap', statusStyle[item.status] || 'bg-neutral-100 text-neutral-700')}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-600 mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-soft rounded-3xl p-8 md:p-12 max-w-3xl mx-auto">
            <MessageCircle className="w-12 h-12 text-primary-orange mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">
              ¿No encontraste lo que buscabas?
            </h3>
            <p className="text-neutral-600 mb-6">
              Nuestro equipo está listo para responder todas tus preguntas
              y ayudarte a digitalizar tu restaurante.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/526672729302?text=Hola,%20tengo%20una%20pregunta%20sobre%20EasyOrder"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg">
                  Hablar con un Asesor
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

