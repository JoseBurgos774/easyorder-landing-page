# Gestión de Inventario - Panel de Administración

> **Última actualización**: Noviembre 7, 2024
> **Aplica a**: Admin (Todos los planes)
> **Nivel**: 🟡 Intermedio

## 📋 Resumen Rápido

Controla el stock de ingredientes, productos y suministros. Recibe alertas de productos por agotarse y optimiza tu inventario.

## 📦 Tipos de Inventario

### Inventario de Productos
Productos terminados listos para vender (platillos del menú).

### Inventario de Ingredientes
Materia prima para preparar productos (carne, verduras, especias).

### Inventario de Insumos
Suministros operativos (vasos, platos, servilletas, bolsas).

---

## Configuración Inicial

### 1. Agregar Productos al Inventario

1. Ve a **Inventario** > **Productos**
2. Click en **+ Nuevo Producto**
3. Completa:
   - **Nombre:** Pollo (1 kg)
   - **SKU:** POLL-001
   - **Categoría:** Proteínas
   - **Unidad de medida:** Kilogramos
   - **Stock actual:** 50 kg
   - **Stock mínimo:** 10 kg (alerta)
   - **Stock máximo:** 100 kg
   - **Costo unitario:** $120/kg
   - **Proveedor:** (opcional)

4. Guarda

---

### 2. Vincular Ingredientes a Productos del Menú

Define recetas (qué ingredientes usa cada platillo):

1. Ve a **Menú** > Edita un producto
2. Sección **Receta**
3. Agrega ingredientes:
   - Pollo: 0.250 kg
   - Arroz: 0.100 kg
   - Verduras: 0.150 kg

4. Sistema calculará:
   - Costo real del platillo
   - Margen de ganancia
   - Impacto en inventario por venta

💡 **Beneficio:** Al vender un platillo, el inventario se reduce automáticamente.

---

## Operaciones de Inventario

### Entrada de Mercancía

Cuando recibes un pedido de proveedor:

1. Ve a **Inventario** > **Entradas**
2. Click en **+ Nueva Entrada**
3. Completa:
   - Fecha de recepción
   - Proveedor
   - Número de factura/remisión
   - Productos y cantidades recibidas
   - Costo total

4. Sistema actualiza stock automáticamente

### Salida de Mercancía

Para registrar pérdidas, mermas o uso externo:

1. Ve a **Inventario** > **Salidas**
2. Click en **+ Nueva Salida**
3. Especifica:
   - Motivo: Merma, Caducidad, Uso interno, Otro
   - Productos y cantidades
   - Notas adicionales

4. Sistema reduce stock

### Ajustes de Inventario

Para corregir diferencias (conteo físico vs sistema):

1. **Inventario** > **Ajustes**
2. Selecciona producto
3. Especifica:
   - Cantidad real (después de contar)
   - Diferencia se calcula automáticamente
   - Motivo del ajuste

---

## Alertas y Notificaciones

### Stock Mínimo

Recibe alertas cuando productos están por agotarse:

- 📧 Email al admin
- 📱 Notificación push (App móvil)
- 🔔 Alerta en dashboard

**Configurar:**
1. Edita producto
2. Campo **Stock Mínimo**
3. Guarda

### Stock Crítico

Para productos esenciales:

1. Marca producto como **Crítico**
2. Recibirás alertas con mayor prioridad
3. Aparecerá en dashboard principal

---

## Reportes de Inventario

### Reporte de Stock Actual

- Stock disponible por producto
- Valor monetario del inventario
- Productos por agotarse
- Productos sin movimiento (+30 días)

### Reporte de Movimientos

- Entradas registradas
- Salidas y mermas
- Ajustes realizados
- Historial completo

### Reporte de Costos

- Costo promedio por producto
- Variación de precios de proveedores
- Productos más costosos
- Oportunidades de ahorro

---

## Funciones Avanzadas (Pro+)

### Predicción de Stock

El sistema predice cuándo se agotará cada producto:

- Basado en consumo histórico
- Considera estacionalidad
- Sugiere fecha de reorden
- Calcula cantidad óptima de compra

### Reposición Sugerida

Lista de compras automática:

1. Ve a **Inventario** > **Reposición**
2. Sistema sugiere qué comprar:
   - Producto
   - Cantidad sugerida
   - Proveedor recomendado
   - Costo estimado
3. Genera orden de compra

### Integración con Proveedores

Envía órdenes de compra automáticamente (Enterprise):

1. Configura proveedores en sistema
2. Sistema genera orden cuando stock < mínimo
3. Envía orden por email/API al proveedor
4. Registra entrada cuando llega mercancía

---

## Conteo Físico de Inventario

### Realizar Conteo

Recomendado mensualmente:

1. **Inventario** > **Conteo Físico**
2. Click en **Iniciar Conteo**
3. El sistema genera lista de productos
4. Cuenta físicamente cada producto
5. Registra cantidades reales en sistema
6. Sistema calcula diferencias
7. Revisa y ajusta

### Diferencias y Mermas

Si hay diferencias significativas:

1. Investiga causa:
   - Error de registro
   - Merma real
   - Robo/pérdida
2. Documenta el motivo
3. Aplica ajuste
4. Toma medidas correctivas

---

## Proveedores

### Gestionar Proveedores

1. Ve a **Inventario** > **Proveedores**
2. Click en **+ Nuevo Proveedor**
3. Completa:
   - Razón social
   - RFC
   - Contacto
   - Teléfono/Email
   - Productos que surte
   - Días de entrega
   - Términos de pago

### Historial de Compras

Por cada proveedor, consulta:
- Órdenes de compra enviadas
- Facturas recibidas
- Monto total comprado
- Productos más comprados
- Calificación del proveedor

---

## ❓ Preguntas Frecuentes

**¿Qué plan incluye gestión de inventario?**
- Free: Inventario básico (altas/bajas manuales)
- Plus: Inventario avanzado (alertas, costos, mermas)
- Pro/Enterprise: Predicción de stock, reposición automática

**¿Necesito registrar cada ingrediente?**
No es obligatorio, pero te ayudará a:
- Conocer costos reales
- Controlar mermas
- Optimizar compras

**¿El sistema resta automáticamente del inventario al vender?**
Sí, si configuraste las recetas de tus platillos.

**¿Puedo hacer inventario desde el celular?**
Sí, descarga la app móvil de EasyOrder Admin.

---

## 🔗 Recursos Relacionados

- [Gestión de Menús](Gestion-de-Menus.md)
- [Reportes y Analytics](Reportes-y-Analytics.md)
- [Mejores Prácticas: Control de Inventario](../../08-Mejores-Practicas/Control-Inventario.md)

---

**📧 Contacto**: admin@easyorder.mx
**🌐 Website**: https://easyorder.mx
**📱 WhatsApp**: +52 667 272 9302

