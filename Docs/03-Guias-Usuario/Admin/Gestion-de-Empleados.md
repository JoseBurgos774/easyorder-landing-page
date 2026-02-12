# Gestión de Empleados - Panel de Administración

> **Última actualización**: Noviembre 7, 2024
> **Aplica a**: Admin (Todos los planes)
> **Nivel**: 🟢 Básico

## 📋 Resumen Rápido

Administra tu equipo: crea usuarios, asigna roles, controla permisos y monitorea actividad del personal.

## 👥 Roles Disponibles

### Admin (Administrador)
✅ Acceso completo al sistema
✅ Gestión de menús, mesas, empleados
✅ Reportes completos
✅ Configuración general

### Mesero
✅ Tomar pedidos
✅ Gestionar mesas asignadas
✅ Ver estado de pedidos
❌ No puede ver reportes financieros

### Cajero
✅ Procesar cobros
✅ Cortes de caja
✅ Ver resumen de ventas
❌ No puede modificar menús

### Cocina
✅ Ver pedidos en KDS
✅ Actualizar estados de preparación
✅ Imprimir comandas
❌ Solo acceso a módulo de cocina

---

## Agregar Empleados

### Pasos:

1. Ve a **Configuración** > **Empleados**
2. Click en **+ Nuevo Empleado**
3. Completa formulario:

**Información Personal:**
- Nombre completo
- Email (será su usuario)
- Teléfono
- Foto (opcional)

**Información Laboral:**
- Rol (selecciona uno)
- Sucursal asignada
- Turno habitual
- Fecha de inicio

**Credenciales:**
- El sistema generará contraseña temporal
- Se enviará por email
- Empleado deberá cambiarla en primer acceso

4. Click en **Crear Empleado**

📧 El empleado recibirá un email con:
- Usuario (su email)
- Contraseña temporal
- Link de acceso al sistema
- Instrucciones básicas

---

## Permisos Personalizados

### Configurar Permisos Específicos

Para roles con necesidades especiales:

1. Edita empleado
2. Sección **Permisos**
3. Personaliza accesos:

**Módulos:**
- [ ] Panel de Control
- [ ] Pedidos
- [ ] Menú
- [ ] Mesas
- [ ] Inventario
- [ ] Reportes
- [ ] Configuración

**Acciones:**
- [ ] Ver
- [ ] Crear
- [ ] Editar
- [ ] Eliminar
- [ ] Exportar

4. Guarda

💡 **Consejo:** Usa el principio de menor privilegio - da solo los permisos necesarios para cada rol.

---

## Monitoreo de Actividad

### Dashboard de Empleados

Ve a **Empleados** > **Dashboard** para ver:

- **Empleados activos:** Quién está conectado ahora
- **Últimas conexiones:** Registro de accesos
- **Actividad del día:** Pedidos procesados por empleado
- **Performance:** Ventas, propinas, tiempo promedio

### Reportes de Personal

**Métricas disponibles:**
- Pedidos tomados por mesero
- Ventas por cajero
- Pedidos preparados por cocinero
- Horas trabajadas
- Propinas generadas

**Acceso:**
1. Ve a **Reportes** > **Personal**
2. Filtra por fecha, empleado, sucursal
3. Exporta a Excel (Plan Plus+)

---

## Horarios y Turnos

### Configurar Turnos

1. Ve a **Empleados** > **Horarios**
2. Crea turnos:
   - Matutino (7am-3pm)
   - Vespertino (3pm-11pm)
   - Split (1pm-5pm, 7pm-11pm)

3. Asigna empleados a turnos
4. Sistema registra automáticamente entradas/salidas

---

## Gestionar Salidas y Bajas

### Desactivar Empleado Temporalmente

1. Edita empleado
2. Toggle **Activo** a OFF
3. El empleado no podrá acceder al sistema

### Dar de Baja Permanente

1. Edita empleado
2. Click en **Eliminar Empleado**
3. Confirma acción
4. Sus registros históricos se conservan

⚠️ **Importante:** Los datos históricos (pedidos, ventas) se conservan por obligaciones fiscales.

---

## 🔐 Seguridad

### Cambio de Contraseñas

**Empleado puede cambiar su propia contraseña:**
1. Perfil > Seguridad > Cambiar Contraseña

**Admin puede resetear contraseñas:**
1. Edita empleado
2. Click en **Resetear Contraseña**
3. Nueva contraseña temporal se envía por email

### Autenticación de Dos Factores (2FA)

Disponible en Plan Pro+:

1. Empleado va a Perfil > Seguridad
2. Activa **Autenticación 2FA**
3. Escanea QR con app (Google Authenticator, Authy)
4. Introduce código de verificación

---

## ❓ Preguntas Frecuentes

**¿Cuántos empleados puedo agregar?**
- Free: 3 empleados
- Plus: 10 empleados
- Pro: 30 empleados
- Enterprise: Ilimitados

**¿Puedo tener empleados en múltiples sucursales?**
Sí, asigna múltiples sucursales en el perfil del empleado.

**¿Los empleados pueden ver las ventas de otros meseros?**
Solo si tienen rol de Admin o Cajero. Los Meseros solo ven sus propios pedidos.

**¿Qué pasa si un empleado olvida su contraseña?**
Usa la opción "Olvidé mi contraseña" en el login, o como Admin puedes resetearla.

---

## 🔗 Recursos Relacionados

- [Roles y Permisos](../../09-Seguridad/Roles-y-Permisos.md)
- [Autenticación 2FA](../../09-Seguridad/Autenticacion-2FA.md)
- [Capacitación de Empleados](../../07-Capacitacion/Onboarding/Bienvenida.md)

---

**📧 Contacto**: admin@easyorder.mx
**🌐 Website**: https://easyorder.mx
**📱 WhatsApp**: +52 667 272 9302

