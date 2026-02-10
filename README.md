# Fábrica Cardy - Sistema de Gestión de Inventarios

Un sistema web responsivo para la gestión administrativa de Fábrica Cardy, especializada en calzado femenino, desarrollado como MVP (Producto Mínimo Viable) con un diseño moderno en tonos rosa y turquesa pasteles.

## 🎨 Diseño Moderno

### Paleta de Colores
- **Rosa Principal**: Sidebar y elementos principales
- **Turquesa**: Botones de acción y headers
- **Gradientes**: Efectos visuales modernos
- **Interfaz**: Diseño limpio y profesional

### Características Visuales
- ✨ Gradientes suaves y modernos
- 🎯 Iconografía consistente
- 📱 Diseño completamente responsivo
- 🌟 Animaciones y transiciones suaves
- 🔍 Búsqueda visual integrada

## 🚀 Características

### Módulos Principales
- **Inventario**: Gestión completa de stock con alertas de stock mínimo
- **Clientes**: Administración de base de datos de clientes
- **Proveedores**: Gestión de proveedores por categorías
- **Productos**: Catálogo con precios, costos y márgenes
- **Pedidos**: Sistema de pedidos con seguimiento de estado
- **Soporte**: Información de contacto y FAQ

### Funcionalidades
- ✅ CRUD completo para todos los módulos de calzado
- ✅ Interfaz responsiva y moderna con branding de Cardy
- ✅ Navegación SPA (Single Page Application)
- ✅ Validación avanzada de formularios
- ✅ Sistema de notificaciones en tiempo real
- ✅ Búsqueda y filtrado en tablas
- ✅ Ordenamiento de columnas
- ✅ Generación de reportes especializados en calzado
- ✅ Almacenamiento local (localStorage)
- ✅ Datos de ejemplo de productos de calzado
- ✅ Alertas de stock mínimo
- ✅ Estadísticas avanzadas del negocio
- ✅ Sistema de respaldo y restauración
- ✅ Exportación/importación de datos
- ✅ Logo y branding personalizado de Fábrica Cardy

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18 + Vite
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Styling**: CSS puro con gradientes modernos
- **Storage**: localStorage (sin base de datos)
- **Diseño**: Paleta rosa/turquesa con efectos visuales

## 📦 Instalación y Uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [url-del-repositorio]

# Navegar al directorio
cd inventory-management-mvp

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

### Acceso
Abrir el navegador en `http://localhost:5173`

## 📱 Estructura del Proyecto

```
src/
├── components/
│   ├── Layout/
│   │   └── Layout.jsx          # Layout principal con sidebar
│   ├── Forms/
│   │   └── FormField.jsx       # Componente reutilizable de campos
│   ├── Tables/
│   │   └── DataTable.jsx       # Tabla con búsqueda y ordenamiento
│   ├── Notifications/
│   │   └── NotificationSystem.jsx # Sistema de notificaciones
│   ├── Alerts/
│   │   └── StockAlerts.jsx     # Alertas de stock bajo
│   └── Stats/
│       └── AdvancedStats.jsx   # Estadísticas avanzadas
├── pages/
│   ├── Dashboard.jsx           # Dashboard con alertas y estadísticas
│   ├── Inventory.jsx           # Gestión de inventario
│   ├── Clients.jsx             # Gestión de clientes
│   ├── Suppliers.jsx           # Gestión de proveedores
│   ├── Products.jsx            # Gestión de productos
│   ├── Orders.jsx              # Gestión de pedidos
│   ├── Settings.jsx            # Configuración y respaldos
│   └── Support.jsx             # Página de soporte
├── services/
│   └── storage.js              # Servicio de almacenamiento mejorado
├── App.jsx                     # Componente principal
├── App.css                     # Estilos globales
└── main.jsx                    # Punto de entrada
```

## 🎯 Funcionalidades por Módulo

### Dashboard
- Resumen estadístico de todos los módulos de calzado
- Tarjetas informativas con iconos
- Alertas automáticas de stock bajo
- Estadísticas avanzadas del negocio de calzado
- Información de bienvenida con branding Cardy

### Inventario
- Agregar/editar/eliminar productos de calzado
- Control de stock mínimo con alertas visuales
- Seguimiento de ubicaciones en almacén
- Gestión por color, talla y tipo de calzado
- Búsqueda y filtrado de productos
- Reporte especializado de inventario

### Clientes
- Gestión completa de información de clientes
- Datos de contacto, identificación y ubicación
- Búsqueda y ordenamiento
- Reporte de base de clientes

### Proveedores
- Administración de proveedores de calzado
- Información de contacto detallada
- Categorización por tipo de producto
- Reporte de proveedores

### Productos
- Catálogo especializado en calzado
- Gestión por color, talla, tipo y precio
- Validación de códigos únicos
- Asociación con proveedores
- Reporte de productos con márgenes

### Pedidos
- Creación de pedidos de calzado
- Cálculo automático de totales
- Estados de seguimiento
- Información de entrega detallada
- Reporte detallado de pedidos

### Configuración
- Exportación completa de datos
- Importación desde archivos de respaldo
- Estadísticas del sistema
- Reinicio completo del sistema
- Información técnica

### Soporte
- Información de contacto de Fábrica Cardy
- Preguntas frecuentes
- Formulario de contacto con notificaciones
- Información del sistema

## 💾 Almacenamiento de Datos

Los datos se almacenan localmente en el navegador usando localStorage:
- `inventory`: Elementos de inventario
- `clients`: Información de clientes
- `suppliers`: Datos de proveedores
- `products`: Catálogo de productos
- `orders`: Pedidos realizados

### Datos de Ejemplo
El sistema incluye datos de ejemplo que se cargan automáticamente en el primer uso.

## 🎨 Diseño y UX

- **Sidebar fijo**: Navegación lateral siempre visible
- **Diseño responsivo**: Adaptable a dispositivos móviles
- **Colores consistentes**: Paleta de colores profesional
- **Iconografía clara**: Iconos intuitivos para cada sección
- **Feedback visual**: Estados de botones y alertas

## 🔧 Personalización

### Agregar nuevos campos
1. Modificar el estado inicial en `services/storage.js`
2. Actualizar los formularios en las páginas correspondientes
3. Ajustar las columnas de las tablas

### Cambiar estilos
Modificar `src/App.css` para personalizar:
- Colores del tema
- Tipografía
- Espaciados
- Efectos visuales

## 🚀 Próximas Mejoras

- [ ] Base de datos real (MySQL/PostgreSQL)
- [ ] API REST con Node.js/Express
- [ ] Autenticación de usuarios
- [ ] Reportes en PDF
- [ ] Dashboard con gráficos interactivos
- [ ] Notificaciones push
- [ ] Exportación a Excel
- [ ] Filtros avanzados por fechas
- [ ] Historial de cambios y auditoría
- [ ] Backup automático en la nube
- [ ] Integración con APIs de proveedores
- [ ] Códigos de barras y QR
- [ ] Aplicación móvil
- [ ] Multi-idioma
- [ ] Roles y permisos de usuario

## 📄 Licencia

Este proyecto es un MVP de demostración. Libre para uso educativo y comercial.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crear una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abrir un Pull Request

## 📞 Soporte

Para soporte técnico o consultas:
- Email: soporte@sistemasgestion.com
- Teléfono: +1 (555) 123-4567