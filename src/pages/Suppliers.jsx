import { useState, useEffect } from 'react';
import { Plus, FileText } from 'lucide-react';
import DataTable from '../components/Tables/DataTable';
import FormField from '../components/Forms/FormField';
import storageService from '../services/storage';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    identificacion: '',
    fechaNacimiento: '',
    email: '',
    phone: '',
    ciudad: '',
    address: '',
    category: '',
    contact: ''
  });

  useEffect(() => {
    loadSuppliers();
  }, []);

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
    
    if (editingItem) {
      storageService.update('suppliers', editingItem.id, formData);
    } else {
      storageService.create('suppliers', formData);
    }
    
    loadSuppliers();
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este proveedor?')) {
      storageService.delete('suppliers', id);
      loadSuppliers();
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      identificacion: '',
      fechaNacimiento: '',
      email: '',
      phone: '',
      ciudad: '',
      address: '',
      category: '',
      contact: ''
    });
    setEditingItem(null);
    setShowForm(false);
  };

  const generateReport = () => {
    const report = storageService.generateReport('suppliers');
    const reportData = `
REPORTE DE PROVEEDORES
Generado: ${new Date().toLocaleString()}
Total de proveedores: ${report.total}

${report.data.map(item => `
Nombre: ${item.name}
Contacto: ${item.contact}
Email: ${item.email}
Teléfono: ${item.phone}
Dirección: ${item.address}
Categoría: ${item.category}
---`).join('')}
    `;
    
    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reporte-proveedores.txt';
    a.click();
  };

  const categoryOptions = [
    'Calzado',
    'Ropa',
    'Accesorios',
    'Deportivo',
    'Formal',
    'Otros'
  ];

  const columns = [
    { key: 'name', label: 'Nombre Proveedores' },
    { key: 'identificacion', label: 'Identificación' },
    { key: 'fechaNacimiento', label: 'Fecha nacimiento' },
    { key: 'email', label: 'Correo' },
    { key: 'phone', label: 'Teléfono' },
    { key: 'ciudad', label: 'Ciudad' },
    { key: 'address', label: 'Dirección' }
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Proveedores</h1>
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
            {showForm ? 'Cancelar' : 'Agregar Proveedor'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>{editingItem ? 'Editar' : 'Agregar'} Proveedor</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <FormField
                label="Nombre de la Empresa"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Identificación"
                name="identificacion"
                value={formData.identificacion}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Fecha de Nacimiento"
                name="fechaNacimiento"
                type="date"
                value={formData.fechaNacimiento}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Teléfono"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Ciudad"
                name="ciudad"
                value={formData.ciudad}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Dirección"
                name="address"
                value={formData.address}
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
        data={suppliers}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Suppliers;