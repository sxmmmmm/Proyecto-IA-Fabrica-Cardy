# 📖 Guía de Usuario - Sistema de Gestión Administrativa

## 🚀 Inicio Rápido

### Acceso al Sistema
1. Abrir el navegador en `http://localhost:5173`
2. El sistema carga automáticamente con datos de ejemplo
3. Usar el menú lateral para navegar entre secciones

### Navegación
- **Dashboard**: Página principal con estadísticas y alertas
- **Inventario**: Control de stock y productos almacenados
- **Clientes**: Base de datos de clientes
- **Proveedores**: Gestión de proveedores por categorías
- **Productos**: Catálogo con precios y costos
- **Pedidos**: Sistema de órdenes y ventas
- **Configuración**: Respaldos y configuración del sistema
- **Soporte**: Ayuda y contacto

---

## 📊 Dashboard

### Estadísticas Principales
- **Tarjetas de Resumen**: Cantidad total de elementos en cada módulo
- **Alertas de Stock**: Productos con stock bajo o agotado
- **Estadísticas Avanzadas**: Valor del inventario, márgenes, pedidos recientes

### Alertas de Stock Bajo
- 🟡 **Amarillo**: Stock igual o menor al mínimo
- 🔴 **Rojo**: Sin stock disponible
- ✅ **Verde**: Stock suficiente

---

## 📦 Gestión de Inventario

### Agregar Producto al Inventario
1. Clic en "Agregar Inventario"
2. Completar formulario:
   - **Nombre del Producto**: Identificación del producto
   - **Categoría**: Clasificación (Electrónicos, Accesorios, etc.)
   - **Cantidad**: Stock actual
   - **Stock Mínimo**: Nivel de alerta
   - **Ubicación**: Dónde se almacena
   - **Fecha**: Última actualización
3. Clic en "Guardar"

### Funciones Avanzadas
- **Búsqueda**: Escribir en la barra de búsqueda para filtrar
- **Ordenamiento**: Clic en encabezados de columna para ordenar
- **Editar**: Botón "Editar" en cada fila
- **Eliminar**: Botón "Eliminar" con confirmación
- **Reporte**: Generar archivo de texto con todos los datos

---

## 👥 Gestión de Clientes

### Agregar Cliente
1. Clic en "Agregar Cliente"
2. Completar información:
   - **Nombre Completo**: Nombre del cliente
   - **Email**: Correo electrónico (validado)
   - **Teléfono**: Número de contacto
   - **Dirección**: Dirección física
   - **Empresa**: Empresa del cliente (opcional)
3. Guardar cambios

### Características
- Validación automática de emails
- Búsqueda por cualquier campo
- Exportación de lista completa

---

## 🚚 Gestión de Proveedores

### Categorías Disponibles
- Tecnología
- Oficina
- Alimentación
- Construcción
- Textil
- Otros

### Agregar Proveedor
1. Seleccionar "Agregar Proveedor"
2. Información requerida:
   - **Nombre de la Empresa**
   - **Persona de Contacto**
   - **Email y Teléfono**
   - **Dirección**
   - **Categoría**
3. Confirmar datos

---

## 🛍️ Gestión de Productos

### Crear Producto
1. Botón "Agregar Producto"
2. Datos del producto:
   - **Nombre y Código**: Identificación única
   - **Categoría**: Clasificación
   - **Precio de Venta**: Precio al cliente
   - **Costo**: Precio de compra
   - **Proveedor**: Seleccionar de la lista
   - **Descripción**: Detalles adicionales

### Validaciones Automáticas
- ⚠️ **Código Único**: No se permiten códigos duplicados
- 💰 **Margen de Ganancia**: El precio debe ser mayor al costo
- 📊 **Cálculo Automático**: Margen mostrado en reportes

---

## 📋 Sistema de Pedidos

### Crear Pedido
1. Clic en "Agregar Pedido"
2. Información básica:
   - **Cliente**: Seleccionar de la lista
   - **Fecha**: Automática o manual
   - **Estado**: Pendiente, En Proceso, Completado, Cancelado

### Agregar Productos al Pedido
1. Seleccionar producto de la lista
2. Especificar cantidad
3. Precio se completa automáticamente
4. Botón "Agregar Producto" para más items
5. Total calculado automáticamente

### Estados de Pedido
- 🟡 **Pendiente**: Recién creado
- 🔵 **En Proceso**: En preparación
- ✅ **Completado**: Entregado
- ❌ **Cancelado**: Anulado

---

## ⚙️ Configuración y Respaldos

### Exportar Datos
1. Ir a "Configuración"
2. Sección "Exportar Datos"
3. Clic en "Descargar Respaldo"
4. Archivo JSON se descarga automáticamente

### Importar Datos
1. Sección "Importar Datos"
2. Seleccionar archivo JSON válido
3. Confirmar importación
4. Sistema se reinicia automáticamente

### ⚠️ Reiniciar Sistema
1. Zona de Peligro
2. Doble confirmación requerida
3. Todos los datos se eliminan
4. Se restauran datos de ejemplo

---

## 🔍 Búsqueda y Filtros

### Búsqueda Global
- Escribir en la barra de búsqueda
- Busca en todas las columnas visibles
- Resultados en tiempo real
- Contador de resultados mostrado

### Ordenamiento
- Clic en encabezado de columna
- Primera vez: orden ascendente
- Segunda vez: orden descendente
- Indicador visual de dirección

---

## 📊 Reportes

### Tipos de Reportes
- **Inventario**: Stock actual y ubicaciones
- **Clientes**: Lista completa con contactos
- **Proveedores**: Información por categorías
- **Productos**: Catálogo con márgenes
- **Pedidos**: Historial completo con totales

### Generar Reporte
1. Ir a la sección deseada
2. Clic en "Generar Reporte"
3. Archivo de texto se descarga
4. Nombre incluye fecha automáticamente

---

## 🔔 Sistema de Notificaciones

### Tipos de Notificaciones
- ✅ **Éxito**: Operaciones completadas
- ❌ **Error**: Problemas o fallos
- ⚠️ **Advertencia**: Situaciones de atención
- ℹ️ **Información**: Mensajes informativos

### Características
- Aparecen en esquina superior derecha
- Desaparecen automáticamente (5 segundos)
- Botón X para cerrar manualmente
- Múltiples notificaciones simultáneas

---

## 🆘 Solución de Problemas

### Problemas Comunes

#### "No se pueden guardar los datos"
- Verificar que el navegador permita localStorage
- Limpiar caché del navegador
- Verificar espacio disponible

#### "Error al importar archivo"
- Verificar que sea un archivo JSON válido
- Comprobar estructura de datos
- Intentar con archivo de respaldo reciente

#### "La página no carga"
- Verificar conexión a internet
- Actualizar navegador
- Limpiar caché y cookies

### Contacto de Soporte
- **Email**: soporte@sistemasgestion.com
- **Teléfono**: +1 (555) 123-4567
- **Horario**: Lunes a Viernes 9:00 AM - 6:00 PM

---

## 💡 Consejos y Mejores Prácticas

### Gestión de Inventario
- Revisar alertas de stock diariamente
- Actualizar ubicaciones regularmente
- Mantener stock mínimo realista

### Productos y Precios
- Usar códigos consistentes
- Revisar márgenes periódicamente
- Mantener información de proveedores actualizada

### Pedidos
- Verificar disponibilidad antes de crear pedidos
- Actualizar estados regularmente
- Generar reportes mensuales

### Respaldos
- Exportar datos semanalmente
- Guardar respaldos en ubicación segura
- Probar importación ocasionalmente

---

## 🔧 Información Técnica

### Requisitos del Sistema
- **Navegador**: Chrome, Firefox, Safari, Edge (versiones recientes)
- **JavaScript**: Habilitado
- **LocalStorage**: Disponible
- **Resolución**: Mínimo 1024x768

### Almacenamiento
- Datos guardados en localStorage del navegador
- Capacidad típica: 5-10 MB
- Datos persisten entre sesiones
- Específico por dominio/puerto

### Limitaciones
- Sin sincronización entre dispositivos
- Datos locales al navegador
- Sin acceso offline a nuevas funciones
- Respaldos manuales únicamente