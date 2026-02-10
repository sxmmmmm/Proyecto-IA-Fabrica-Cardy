import { useState, useEffect } from 'react';
import { Plus, FileText } from 'lucide-react';
import DataTable from '../components/Tables/DataTable';
import FormField from '../components/Forms/FormField';
import storageService from '../services/storage';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [clients, setClients] = useState([]);
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    productName: '',
    client: '',
    date: new Date().toISOString().split('T')[0],
    quantity: 1,
    telefono: '',
    direccion: '',
    status: 'Pendiente',
    items: [{ product: '', quantity: 1, price: 0 }],
    total: 0
  });

  useEffect(() => {
    loadOrders();
    loadClients();
    loadProducts();
  }, []);

  const loadOrders = () => {
    const data = storageService.getAll('orders');
    setOrders(data);
  };

  const loadClients = () => {
    const data = storageService.getAll('clients');
    setClients(data);
  };

  const loadProducts = () => {
    const data = storageService.getAll('products');
    setProducts(data);
  };

  const generateOrderNumber = () => {
    const orders = storageService.getAll('orders');
    const nextNumber = orders.length + 1;
    return `ORD-${nextNumber.toString().padStart(3, '0')}`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    
    if (field === 'product') {
      const product = products.find(p => p.name === value);
      if (product) {
        newItems[index].price = product.price;
      }
    }
    
    const total = newItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    
    setFormData(prev => ({
      ...prev,
      items: newItems,
      total: total
    }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { product: '', quantity: 1, price: 0 }]
    }));
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      const newItems = formData.items.filter((_, i) => i !== index);
      const total = newItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
      
      setFormData(prev => ({
        ...prev,
        items: newItems,
        total: total
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const orderData = {
      ...formData,
      orderNumber: formData.orderNumber || generateOrderNumber()
    };
    
    if (editingItem) {
      storageService.update('orders', editingItem.id, orderData);
    } else {
      storageService.create('orders', orderData);
    }
    
    loadOrders();
    resetForm();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este pedido?')) {
      storageService.delete('orders', id);
      loadOrders();
    }
  };

  const resetForm = () => {
    setFormData({
      productName: '',
      client: '',
      date: new Date().toISOString().split('T')[0],
      quantity: 1,
      telefono: '',
      direccion: '',
      status: 'Pendiente',
      items: [{ product: '', quantity: 1, price: 0 }],
      total: 0
    });
    setEditingItem(null);
    setShowForm(false);
  };

  const generateReport = () => {
    const report = storageService.generateReport('orders');
    const reportData = `
REPORTE DE PEDIDOS
Generado: ${new Date().toLocaleString()}
Total de pedidos: ${report.total}

${report.data.map(item => `
Número de Pedido: ${item.orderNumber}
Cliente: ${item.client}
Fecha: ${item.date}
Estado: ${item.status}
Total: $${item.total.toFixed(2)}
Productos:
${item.items.map(product => `  - ${product.product} x${product.quantity} = $${(product.quantity * product.price).toFixed(2)}`).join('\n')}
---`).join('')}
    `;
    
    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reporte-pedidos.txt';
    a.click();
  };

  const statusOptions = ['Pendiente', 'En Proceso', 'Completado', 'Cancelado'];

  const columns = [
    { key: 'productName', label: 'Nombre producto' },
    { key: 'client', label: 'Cliente' },
    { key: 'date', label: 'Fecha' },
    { key: 'quantity', label: 'Cantidad' },
    { key: 'telefono', label: 'Teléfono' },
    { key: 'direccion', label: 'Dirección' },
    { 
      key: 'status', 
      label: 'Estado',
      render: (value) => (
        <span style={{
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: 'bold',
          color: 'white',
          backgroundColor: 
            value === 'Completado' ? '#27ae60' :
            value === 'En Proceso' ? '#f39c12' :
            value === 'Cancelado' ? '#e74c3c' : '#95a5a6'
        }}>
          {value}
        </span>
      )
    },
    { 
      key: 'total', 
      label: 'Total',
      render: (value) => `$${value.toLocaleString()}`
    }
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Pedidos</h1>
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
            {showForm ? 'Cancelar' : 'Agregar Pedido'}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>{editingItem ? 'Editar' : 'Agregar'} Pedido</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <FormField
                label="Número de Pedido"
                name="orderNumber"
                value={formData.orderNumber}
                onChange={handleInputChange}
                placeholder="Se generará automáticamente"
              />
              <FormField
                label="Cliente"
                name="client"
                type="select"
                value={formData.client}
                onChange={handleInputChange}
                options={clients.map(c => c.name)}
                required
              />
              <FormField
                label="Fecha"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleInputChange}
                required
              />
              <FormField
                label="Estado"
                name="status"
                type="select"
                value={formData.status}
                onChange={handleInputChange}
                options={statusOptions}
                required
              />
            </div>

            <div style={{ marginTop: '20px' }}>
              <h3>Productos</h3>
              {formData.items.map((item, index) => (
                <div key={index} style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '2fr 1fr 1fr auto', 
                  gap: '10px', 
                  alignItems: 'end',
                  marginBottom: '10px',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}>
                  <FormField
                    label="Producto"
                    type="select"
                    value={item.product}
                    onChange={(e) => handleItemChange(index, 'product', e.target.value)}
                    options={products.map(p => p.name)}
                    required
                  />
                  <FormField
                    label="Cantidad"
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value))}
                    required
                  />
                  <FormField
                    label="Precio"
                    type="number"
                    value={item.price}
                    onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value))}
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => removeItem(index)}
                    disabled={formData.items.length === 1}
                    style={{ marginTop: '20px' }}
                  >
                    Eliminar
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={addItem}
                style={{ marginBottom: '20px' }}
              >
                Agregar Producto
              </button>
            </div>

            <div style={{ 
              padding: '15px', 
              backgroundColor: '#f8f9fa', 
              borderRadius: '4px',
              marginBottom: '20px'
            }}>
              <h3>Total: ${formData.total.toFixed(2)}</h3>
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
        data={orders}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Orders;