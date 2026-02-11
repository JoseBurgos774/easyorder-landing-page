# Facturación Electrónica - Panel de Administración

> **Última actualización**: Noviembre 7, 2024
> **Aplica a**: Admin (Plus, Pro, Enterprise)
> **Nivel**: 🟡 Intermedio

## 📋 Resumen Rápido

Emite facturas electrónicas (CFDIs) a tus clientes conforme a la normativa del SAT. Gestiona timbrado, folios y cumplimiento fiscal.

## 🧾 Configuración Inicial

### Requisitos Previos

Antes de emitir facturas necesitas:

1. ✅ RFC activo ante el SAT
2. ✅ Certificado de Sello Digital (CSD) vigente
3. ✅ Contratar PAC (Proveedor Autorizado de Certificación)
4. ✅ Configurar datos fiscales en EasyOrder

### Configurar Datos Fiscales

1. Ve a **Configuración** > **Facturación**
2. Completa información fiscal:
   - RFC
   - Razón Social
   - Régimen Fiscal
   - Código Postal
   - Dirección fiscal completa

3. Sube certificados:
   - Archivo .cer (certificado)
   - Archivo .key (llave privada)
   - Contraseña de la llave privada

4. Selecciona PAC:
   - EasyOrder tiene convenios con PACs principales
   - O usa tu PAC existente (API propia)

5. Guarda configuración

⚠️ **Importante:** Los certificados deben estar vigentes. El SAT los renueva cada 4 años.

---

## Emitir Facturas

### Facturar un Ticket Individual

1. Ve a **Ventas** > **Historial**
2. Busca el ticket a facturar
3. Click en **Facturar**
4. Captura datos del cliente:
   - RFC del cliente
   - Razón Social o Nombre
   - Régimen Fiscal
   - Uso de CFDI
   - Código Postal
   - Email para envío

5. Verifica datos del ticket:
   - Productos
   - Cantidades
   - Precios
   - IVA

6. Click en **Generar Factura**
7. Sistema timbra con el PAC
8. Factura se envía automáticamente al email del cliente

---

### Facturación Desde el Punto de Venta

Los clientes pueden solicitar factura al pagar:

1. Mesero/Cajero pregunta: "¿Requiere factura?"
2. Si sí, captura datos fiscales en el POS
3. Sistema genera pre-factura
4. Al cerrar el ticket, factura se timbra automáticamente
5. Cliente recibe factura por email en menos de 5 minutos

---

### Facturación Global

Para tickets sin factura al cierre del mes:

1. Ve a **Facturación** > **Factura Global**
2. Selecciona período (ej: Octubre 2024)
3. Sistema suma todos los tickets sin factura
4. Genera factura global a público en general
5. RFC genérico: XAXX010101000
6. Usa para cumplir con obligación fiscal

⏰ **Recomendación:** Genérala el primer día hábil del mes siguiente.

---

## Gestión de Facturas

### Ver Facturas Emitidas

1. **Facturación** > **Historial**
2. Filtros disponibles:
   - Por fecha
   - Por cliente (RFC)
   - Por monto
   - Por estado (Vigente/Cancelada)

3. Acciones disponibles:
   - 📄 Ver PDF
   - 📧 Reenviar por email
   - 📥 Descargar XML
   - ❌ Cancelar (si aplica)

---

### Cancelar Facturas

Según reglas del SAT (Reforma 2022):

**Motivos válidos:**
- 01: Comprobante emitido con errores con relación
- 02: Comprobante emitido con errores sin relación
- 03: No se llevó a cabo la operación
- 04: Operación nominativa relacionada con factura global

**Pasos:**
1. Busca la factura
2. Click en **Cancelar**
3. Selecciona motivo de cancelación
4. Si aplica, relaciona con factura de sustitución
5. Confirma

**Solicitud de Cancelación al Cliente:**
- Sistema envía email al cliente
- Cliente tiene 72 horas para aceptar/rechazar
- Si no responde, se entiende aceptada

⚠️ **Límite de tiempo:** Facturas de más de 30 días requieren aceptación expresa del cliente.

---

## Consulta de CFDIs

### Descargar Facturas del SAT

1. **Facturación** > **Consulta SAT**
2. Ingresa datos de acceso al SAT:
   - RFC
   - Contraseña (e.firma o CIEC)
3. Selecciona período a descargar
4. Sistema descarga:
   - Facturas emitidas
   - Facturas recibidas
   - XMLs y PDFs

5. Útil para:
   - Verificar facturas en portal del SAT
   - Descargar facturas de gastos
   - Conciliación contable

---

## Complementos de Pago

Para pagos en parcialidades:

1. Emite factura con **Método de Pago: PPD** (Pago en Parcialidades o Diferido)
2. Cuando recibas cada pago:
   - **Facturación** > **Complementos de Pago**
   - Click en **+ Nuevo Complemento**
   - Relaciona con factura original
   - Monto del pago recibido
   - Método de pago (efectivo, transferencia, etc.)
   - Genera complemento

3. Sistema timbra el complemento
4. Cliente recibe por email

---

## Notas de Crédito

Para devoluciones o descuentos posteriores:

1. **Facturación** > **Notas de Crédito**
2. Click en **+ Nueva Nota**
3. Selecciona factura original
4. Especifica:
   - Motivo de la nota de crédito
   - Productos/servicios a acreditar
   - Monto
5. Genera y timbra

---

## Reportes Fiscales

### Reporte para Contador

1. **Facturación** > **Reportes**
2. Selecciona mes
3. Genera reporte con:
   - Total facturado
   - IVA trasladado
   - Retenciones (si aplica)
   - Facturas canceladas
   - Notas de crédito
   - Desglose por método de pago

4. Exporta a Excel
5. Envía a tu contador

### Declaración Mensual

Datos que necesitas para tu declaración:

- Total de ingresos facturados
- IVA cobrado
- Facturas de gastos recibidas
- IVA pagado (de tus gastos)
- Conciliación bancaria

---

## Errores Comunes

### Error: "Certificado no válido"
**Causa:** CSD caducado o mal cargado
**Solución:** Renueva certificado en el SAT y vuelve a cargarlo

### Error: "RFC no encontrado"
**Causa:** RFC del cliente inválido
**Solución:** Verifica en portal del SAT que el RFC sea correcto

### Error: "No se pudo timbrar"
**Causa:** Problemas con el PAC
**Solución:** Revisa conexión a internet, créditos del PAC, contacta soporte

---

## ❓ Preguntas Frecuentes

**¿Todos los planes incluyen facturación?**
Sí, pero:
- Free: 10 facturas/mes
- Plus/Pro/Enterprise: Ilimitadas

**¿EasyOrder es un PAC?**
No, EasyOrder se integra con PACs autorizados por el SAT. Tú contratas el PAC.

**¿Cuánto cuesta el timbrado?**
Depende de tu PAC. Típicamente $0.50-$2.00 MXN por factura.

**¿Puedo facturar ventas de meses anteriores?**
Sí, siempre que sea dentro del ejercicio fiscal vigente.

**¿Qué hago si un cliente no acepta la cancelación?**
Deberás contactarlo directamente o emitir una nota de crédito.

---

## 🔗 Recursos Relacionados

- [Reportes y Analytics](Reportes-y-Analytics.md)
- [Planes y Precios](../../02-Producto/Planes-y-Precios.md)
- [Portal del SAT](https://www.sat.gob.mx)

---

**📧 Contacto**: admin@easyorder.mx
**🌐 Website**: https://easyorder.mx
**📱 WhatsApp**: +52 667 272 9302

