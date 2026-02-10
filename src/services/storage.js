// Servicio para manejar el almacenamiento local
class StorageService {
  constructor() {
    this.version = '3.0.0'; // Versión actualizada para forzar recarga de datos
    this.initializeData();
  }

  // Inicializar datos de ejemplo si no existen o si la versión cambió
  initializeData() {
    const currentVersion = localStorage.getItem('dataVersion');
    const modules = ['inventory', 'clients', 'suppliers', 'products', 'orders'];
    
    // Si la versión cambió, limpiar todos los datos
    if (currentVersion !== this.version) {
      modules.forEach(module => {
        localStorage.removeItem(module);
      });
      localStorage.setItem('dataVersion', this.version);
    }
    
    modules.forEach(module => {
      if (!localStorage.getItem(module)) {
        localStorage.setItem(module, JSON.stringify(this.getInitialData(module)));
      }
    });
  }

  // Datos iniciales para cada módulo
  getInitialData(module) {
    const initialData = {
      inventory: [
        {
          id: 1,
          productName: 'Valentino',
          category: 'Sandalia',
          quantity: 18,
          minStock: 5,
          location: 'Almacén A',
          color: 'Rojo',
          talla: '38',
          precio: '50.000',
          tipo: 'Sandalia',
          proveedor: 'Carlos Mano',
          lastUpdate: new Date().toISOString().split('T')[0]
        },
        {
          id: 2,
          productName: 'Paco Rabanne',
          category: 'Tacón',
          quantity: 16,
          minStock: 5,
          location: 'Almacén B',
          color: 'Azul',
          talla: '36',
          precio: '55.000',
          tipo: 'Tacón',
          proveedor: 'Sergio Fanero',
          lastUpdate: new Date().toISOString().split('T')[0]
        },
        {
          id: 3,
          productName: 'Air max 90 luchador',
          category: 'Zapatilla',
          quantity: 17,
          minStock: 8,
          location: 'Almacén A',
          color: 'Negro',
          talla: '34',
          precio: '95.000',
          tipo: 'Zapatilla',
          proveedor: 'Nicolas Castro',
          lastUpdate: new Date().toISOString().split('T')[0]
        },
        {
          id: 4,
          productName: 'Crocs',
          category: 'Chanclas',
          quantity: 14,
          minStock: 10,
          location: 'Almacén B',
          color: 'Rosado',
          talla: '38',
          precio: '40.000',
          tipo: 'Chanclas',
          proveedor: 'Santiago Morales',
          lastUpdate: new Date().toISOString().split('T')[0]
        },
        {
          id: 5,
          productName: 'Converse',
          category: 'Tenis',
          quantity: 12,
          minStock: 8,
          location: 'Almacén A',
          color: 'Amarillo',
          talla: '36',
          precio: '55.000',
          tipo: 'Tenis',
          proveedor: 'Amanda Bonita',
          lastUpdate: new Date().toISOString().split('T')[0]
        }
      ],
      clients: [
        {
          id: 1,
          name: 'Carlos Acosta',
          email: 'carlosmariaacosta@gmail.com',
          phone: '3177875585',
          address: 'Cra8 23a01 Kennedy',
          company: 'Empresa ABC',
          identificacion: '1106227910',
          fechaNacimiento: '27/09/2007',
          ciudad: 'Ibagué'
        },
        {
          id: 2,
          name: 'Sergio Fanero',
          email: 'sergiofanero475@gmail.com',
          phone: '3243634210',
          address: 'Cra9 sur 2376 Kennedy',
          company: 'Empresa XYZ',
          identificacion: '1104547363',
          fechaNacimiento: '02/05/2008',
          ciudad: 'Chicoral'
        },
        {
          id: 3,
          name: 'Nicolas Castro',
          email: 'nicolascastro69@gmail.com',
          phone: '3178935077',
          address: 'Casa 1 mz7 murillo',
          company: 'Tech Solutions',
          identificacion: '1105466557',
          fechaNacimiento: '25/11/2007',
          ciudad: 'Medellín'
        },
        {
          id: 4,
          name: 'Samuel Trujillo',
          email: 'samueltrujillo201@gmail.com',
          phone: '3172252360',
          address: 'Mz8 lote 5 casa 2',
          company: 'Innovate Corp',
          identificacion: '1107979303',
          fechaNacimiento: '24/07/2008',
          ciudad: 'Manizales'
        },
        {
          id: 5,
          name: 'Dayro Moreno',
          email: 'Dayromoreno9@gmail.com',
          phone: '3123017173',
          address: '2484 mz7 Yuldaima',
          company: 'Global Services',
          identificacion: '65754846',
          fechaNacimiento: '21/04/1998',
          ciudad: 'Pitalito'
        }
      ],
      suppliers: [
        {
          id: 1,
          name: 'Carlos Acosta',
          contact: 'Carlos Acosta',
          email: 'carlosmariaacosta@gmail.com',
          phone: '3177875585',
          address: 'Cra8 23a01 Kennedy',
          category: 'Calzado',
          identificacion: '1106227910',
          fechaNacimiento: '27/09/2007',
          ciudad: 'Ibagué'
        },
        {
          id: 2,
          name: 'Sergio Fanero',
          contact: 'Sergio Fanero',
          email: 'sergiofanero475@gmail.com',
          phone: '3243634210',
          address: 'Cra9 sur 2376 Kennedy',
          category: 'Calzado',
          identificacion: '1104547363',
          fechaNacimiento: '02/05/2008',
          ciudad: 'Chicoral'
        },
        {
          id: 3,
          name: 'Nicolas Castro',
          contact: 'Nicolas Castro',
          email: 'nicolascastro69@gmail.com',
          phone: '3178935077',
          address: 'Casa 1 mz7 murillo',
          category: 'Calzado',
          identificacion: '1105466557',
          fechaNacimiento: '25/11/2007',
          ciudad: 'Medellín'
        },
        {
          id: 4,
          name: 'Samuel Trujillo',
          contact: 'Samuel Trujillo',
          email: 'samueltrujillo201@gmail.com',
          phone: '3172252360',
          address: 'Mz8 lote 5 casa 2',
          category: 'Calzado',
          identificacion: '1107979303',
          fechaNacimiento: '24/07/2008',
          ciudad: 'Manizales'
        },
        {
          id: 5,
          name: 'Dayro Moreno',
          contact: 'Dayro Moreno',
          email: 'Dayromoreno9@gmail.com',
          phone: '3123017173',
          address: '2484 mz7 Yuldaima',
          category: 'Calzado',
          identificacion: '65754846',
          fechaNacimiento: '21/04/1998',
          ciudad: 'Pitalito'
        }
      ],
      products: [
        {
          id: 1,
          name: 'Valentino',
          code: 'VAL001',
          category: 'Sandalia',
          price: 50000,
          cost: 35000,
          supplier: 'Carlos Acosta',
          description: 'Sandalia elegante para ocasiones especiales',
          color: 'Rojo',
          talla: '38',
          tipo: 'Sandalia',
          cantidad: 18
        },
        {
          id: 2,
          name: 'Paco Rabanne',
          code: 'PAC001',
          category: 'Tacón',
          price: 55000,
          cost: 38000,
          supplier: 'Sergio Fanero',
          description: 'Tacón alto de diseñador',
          color: 'Azul',
          talla: '36',
          tipo: 'Tacón',
          cantidad: 16
        },
        {
          id: 3,
          name: 'Air max 90 luchador',
          code: 'AIR001',
          category: 'Zapatilla',
          price: 95000,
          cost: 70000,
          supplier: 'Nicolas Castro',
          description: 'Zapatilla deportiva de alta calidad',
          color: 'Negro',
          talla: '34',
          tipo: 'Zapatilla',
          cantidad: 17
        },
        {
          id: 4,
          name: 'Crocs',
          code: 'CRO001',
          category: 'Chanclas',
          price: 40000,
          cost: 25000,
          supplier: 'Santiago Morales',
          description: 'Chanclas cómodas para uso diario',
          color: 'Rosado',
          talla: '38',
          tipo: 'Chanclas',
          cantidad: 14
        },
        {
          id: 5,
          name: 'Converse',
          code: 'CON001',
          category: 'Tenis',
          price: 55000,
          cost: 40000,
          supplier: 'Amanda Bonita',
          description: 'Tenis clásicos de lona',
          color: 'Amarillo',
          talla: '36',
          tipo: 'Tenis',
          cantidad: 12
        }
      ],
      orders: [
        {
          id: 1,
          orderNumber: 'ORD-001',
          productName: 'Adidas',
          client: 'Sasone Zarate',
          date: '16/06/2025',
          quantity: 5,
          telefono: '3177875585',
          direccion: 'Cra8 23a01 Kennedy',
          status: 'Pendiente',
          total: 50000,
          items: [
            { product: 'Adidas', quantity: 5, price: 50000 }
          ]
        },
        {
          id: 2,
          orderNumber: 'ORD-002',
          productName: 'Nike',
          client: 'Nath Cortez',
          date: '24/12/2025',
          quantity: 3,
          telefono: '3243634210',
          direccion: 'Cra9 sur 2376 Kennedy',
          status: 'Completado',
          total: 55000,
          items: [
            { product: 'Nike', quantity: 3, price: 55000 }
          ]
        },
        {
          id: 3,
          orderNumber: 'ORD-003',
          productName: 'Valentino',
          client: 'Ana Yepes',
          date: '12/01/2025',
          quantity: 4,
          telefono: '3178935077',
          direccion: 'Casa 1 mz7 murillo',
          status: 'En Proceso',
          total: 95000,
          items: [
            { product: 'Valentino', quantity: 4, price: 95000 }
          ]
        },
        {
          id: 4,
          orderNumber: 'ORD-004',
          productName: 'new balance',
          client: 'Isabella Triana',
          date: '25/11/2025',
          quantity: 1,
          telefono: '3172252360',
          direccion: 'Mz8 lote 5 casa 2',
          status: 'Pendiente',
          total: 40000,
          items: [
            { product: 'new balance', quantity: 1, price: 40000 }
          ]
        },
        {
          id: 5,
          orderNumber: 'ORD-005',
          productName: 'Puma',
          client: 'Fedra Daiana',
          date: '19/03/2025',
          quantity: 6,
          telefono: '3123017173',
          direccion: '2484 mz7 Yuldaima',
          status: 'Completado',
          total: 55000,
          items: [
            { product: 'Puma', quantity: 6, price: 55000 }
          ]
        }
      ]
    };

    return initialData[module] || [];
  }

  // Obtener todos los elementos de un módulo
  getAll(module) {
    const data = localStorage.getItem(module);
    return data ? JSON.parse(data) : [];
  }

  // Obtener un elemento por ID
  getById(module, id) {
    const items = this.getAll(module);
    return items.find(item => item.id === parseInt(id));
  }

  // Crear un nuevo elemento
  create(module, item) {
    const items = this.getAll(module);
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    const newItem = { ...item, id: newId };
    items.push(newItem);
    localStorage.setItem(module, JSON.stringify(items));
    return newItem;
  }

  // Actualizar un elemento
  update(module, id, updatedItem) {
    const items = this.getAll(module);
    const index = items.findIndex(item => item.id === parseInt(id));
    if (index !== -1) {
      items[index] = { ...updatedItem, id: parseInt(id) };
      localStorage.setItem(module, JSON.stringify(items));
      return items[index];
    }
    return null;
  }

  // Eliminar un elemento
  delete(module, id) {
    const items = this.getAll(module);
    const filteredItems = items.filter(item => item.id !== parseInt(id));
    localStorage.setItem(module, JSON.stringify(filteredItems));
    return true;
  }

  // Generar reporte básico
  generateReport(module) {
    const items = this.getAll(module);
    return {
      total: items.length,
      data: items,
      generatedAt: new Date().toISOString()
    };
  }

  // Exportar todos los datos
  exportAllData() {
    const allData = {
      inventory: this.getAll('inventory'),
      clients: this.getAll('clients'),
      suppliers: this.getAll('suppliers'),
      products: this.getAll('products'),
      orders: this.getAll('orders'),
      exportedAt: new Date().toISOString(),
      version: '1.0.0'
    };
    
    const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-sistema-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    return allData;
  }

  // Importar datos desde archivo
  importData(jsonData) {
    try {
      const data = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      
      // Validar estructura básica
      const requiredModules = ['inventory', 'clients', 'suppliers', 'products', 'orders'];
      const hasValidStructure = requiredModules.every(module => Array.isArray(data[module]));
      
      if (!hasValidStructure) {
        throw new Error('Estructura de datos inválida');
      }

      // Importar cada módulo
      requiredModules.forEach(module => {
        localStorage.setItem(module, JSON.stringify(data[module]));
      });

      return { success: true, message: 'Datos importados correctamente' };
    } catch (error) {
      return { success: false, message: `Error al importar: ${error.message}` };
    }
  }

  // Limpiar todos los datos
  clearAllData() {
    const modules = ['inventory', 'clients', 'suppliers', 'products', 'orders'];
    modules.forEach(module => {
      localStorage.removeItem(module);
    });
    this.initializeData(); // Reinicializar con datos de ejemplo
  }

  // Obtener estadísticas generales
  getGeneralStats() {
    return {
      inventory: this.getAll('inventory').length,
      clients: this.getAll('clients').length,
      suppliers: this.getAll('suppliers').length,
      products: this.getAll('products').length,
      orders: this.getAll('orders').length,
      lastUpdate: new Date().toISOString()
    };
  }
}

export default new StorageService();