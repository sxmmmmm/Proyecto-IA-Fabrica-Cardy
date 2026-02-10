import { useState, useEffect } from 'react';
import { Plus, FileText } from 'lucide-react';
import DataTable from '../components/Tables/DataTable';
import FormField from '../components/Forms/FormField';
import { showNotification } from '../components/Notifications/NotificationSystem';
import storageService from '../services/storage';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    category: '',
    price: '',
    cost: '',
    supplier: '',
    description: '',
    color: '',
    talla: '',
    tipo: '',
    cantidad: ''
  });

  useEffect(() => {
    loadProducts();
    loadSuppliers();
  }, []);

  const loadProducts = () => {
    const data = storageService.getAll('products');
    setProducts(data);
  };

  const loadSuppliers = () => {
    const data = storageService.getAll('suppliers');
    setSuppliers(data);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validaciones adicionales
    if (parseFloat(formData.cost) >= parseFloat(formData.price)) {
      showNotification('warning', 'El precio de venta debe ser mayor al costo para tener margen de ganancia');
      return;
    }

    // Verificar código único (solo para nuevos productos)
    if (!editingItem) {
      const existingProduct = products.find(p => p.code === formData.code);
      if (existingProduct) {
        showNotification('error', 'Ya existe un producto con este código');
        return;
      }
    }
    
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      cost: parseFloat(formData.cost),
      cantidad: parseInt(formData.cantidad) || 0
    };
    
    try {
      if (editingItem) {
        storageService.update('products', editingItem.id, productData);
        showNotification('success', 'Producto actualizado correctamente');
      } else {
        storageService.create('products', productData);
        showNotification('success', 'Producto agregado correctamente');
      }
      
      loadProducts();
      resetForm();
    } catch (error) {
      showNotification('error', 'Error al guardar el producto');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      ...item,
      price: item.price.toString(),
      cost: item.cost.toString(),
      cantidad: item.cantidad ? item.cantidad.toString() : '',
      color: item.color || '',
      talla: item.talla || '',
      tipo: item.tipo || ''
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      try {
        storageService.delete('products', id);
        loadProducts();
        showNotification('success', 'Producto eliminado correctamente');
      } catch (error) {
        showNotification('error', 'Error al eliminar el producto');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      category: '',
      price: '',
      cost: '',
      supplier: '',
      description: '',
      color: '',
      talla: '',
      tipo: '',
      cantidad: ''
    });
    setEditingItem(null);
    setShowForm(false);
  };

  const generateReport = () => {
    const report = storageService.generateReport('products');
    const reportData = `
REPORTE DE PRODUCTOS
Generado: ${new Date().toLocaleString()}
Total de productos: ${report.total}

${report.data.map(item => `
Nombre: ${item.name}
Código: ${item.code}
Categoría: ${item.category}
Precio: $${item.price}
Costo: $${item.cost}
Margen: ${(((item.price - item.cost) / item.cost) * 100).toFixed(2)}%
Proveedor: ${item.supplier}
Descripción: ${item.description}
---`).join('')}
    `;
    
    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reporte-productos.txt';
    a.click();
  };

  const categoryOptions = [
    'Sandalia',
    'Tacón',
    'Zapatilla',
    'Chanclas',
    'Tenis',
    'Botas',
    'Zapatos formales',
    'Otros'
  ];

  const columns = [
    { key: 'name', label: 'Nombre Producto' },
    { key: 'color', label: 'Color' },
    { key: 'talla', label: 'Talla' },
    { key: 'tipo', label: 'Tipo' },
    { key: 'cantidad', label: 'Cantidad' },
    { 
      key: 'price', 
      label: 'Precio',
      render: (value) => `$${value.toLocaleString()}`
    },
    { 
      key: 'cost', 
      label: 'Costo',
      render: (value) => `$${value.toLocaleString()}`
    },
    { key: 'supplier', label: 'Proveedor' }
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Productos</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="btn btn-secondary"
            onClick={generateReport}
          >
            <FileText size={16} />
            Generar Reporte
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={16} />
            {showForm ? 'Cancelar' : 'Agregar Producto'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>{editingItem ? 'Editar' : 'Agregar'} Producto</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <FormField
                label="Nombre del Producto"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Código"
                name="code"
                value={formData.code}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Categoría"
                name="category"
                type="select"
                value={formData.category}
                onChange={handleInputChange}
                options={categoryOptions}
                required
              />
              <FormField
                label="Precio de Venta"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Costo"
                name="cost"
                type="number"
                value={formData.cost}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Proveedor"
                name="supplier"
                type="select"
                value={formData.supplier}
                onChange={handleInputChange}
                options={suppliers.map(s => s.name)}
                required
              />
              <FormField
                label="Color"
                name="color"
                value={formData.color}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Talla"
                name="talla"
                value={formData.talla}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Tipo"
                name="tipo"
                value={formData.tipo}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Cantidad"
                name="cantidad"
                type="number"
                value={formData.cantidad}
                onChange={handleInputChange}
                required
              />
            </div>
            <FormField
              label="Descripción"
              name="description"
              type="textarea"
              value={formData.description}
              onChange={handleInputChange}
            />
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn btn-success">
                {editingItem ? 'Actualizar' : 'Guardar'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <DataTable
        data={products}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Products;