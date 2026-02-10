import { useState, useEffect } from 'react';
import { Plus, FileText } from 'lucide-react';
import DataTable from '../components/Tables/DataTable';
import FormField from '../components/Forms/FormField';
import storageService from '../services/storage';

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    productName: '',
    color: '',
    talla: '',
    precio: '',
    tipo: '',
    quantity: '',
    proveedor: '',
    category: '',
    minStock: '',
    location: '',
    lastUpdate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = () => {
    const data = storageService.getAll('inventory');
    setInventory(data);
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
    
    if (editingItem) {
      storageService.update('inventory', editingItem.id, formData);
    } else {
      storageService.create('inventory', formData);
    }
    
    loadInventory();
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este elemento?')) {
      storageService.delete('inventory', id);
      loadInventory();
    }
  };

  const resetForm = () => {
    setFormData({
      productName: '',
      color: '',
      talla: '',
      precio: '',
      tipo: '',
      quantity: '',
      proveedor: '',
      category: '',
      minStock: '',
      location: '',
      lastUpdate: new Date().toISOString().split('T')[0]
    });
    setEditingItem(null);
    setShowForm(false);
  };

  const generateReport = () => {
    const report = storageService.generateReport('inventory');
    const reportData = `
REPORTE DE INVENTARIO
Generado: ${new Date().toLocaleString()}
Total de elementos: ${report.total}

${report.data.map(item => `
Producto: ${item.productName}
Categoría: ${item.category}
Cantidad: ${item.quantity}
Stock Mínimo: ${item.minStock}
Ubicación: ${item.location}
Última Actualización: ${item.lastUpdate}
---`).join('')}
    `;
    
    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reporte-inventario.txt';
    a.click();
  };

  const columns = [
    { key: 'productName', label: 'Nombre producto' },
    { key: 'color', label: 'Color' },
    { key: 'talla', label: 'Talla' },
    { 
      key: 'precio', 
      label: 'Precio',
      render: (value) => `$${value}`
    },
    { key: 'tipo', label: 'Tipo' },
    { 
      key: 'quantity', 
      label: 'Cantidad',
      render: (value, item) => (
        <span style={{ 
          color: value <= item.minStock ? '#f87171' : '#86efac',
          fontWeight: value <= item.minStock ? 'bold' : 'normal'
        }}>
          {value}
        </span>
      )
    },
    { key: 'proveedor', label: 'Proveedor' }
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Inventario</h1>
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
            {showForm ? 'Cancelar' : 'Agregar Inventario'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>{editingItem ? 'Editar' : 'Agregar'} Inventario</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <FormField
                label="Nombre del Producto"
                name="productName"
                value={formData.productName}
                onChange={handleInputChange}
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
                label="Precio"
                name="precio"
                value={formData.precio}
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
                name="quantity"
                type="number"
                value={formData.quantity}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Proveedor"
                name="proveedor"
                value={formData.proveedor}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Stock Mínimo"
                name="minStock"
                type="number"
                value={formData.minStock}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Ubicación"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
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
        data={inventory}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Inventory;