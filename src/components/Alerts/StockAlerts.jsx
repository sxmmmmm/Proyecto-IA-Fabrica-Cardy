import { useState, useEffect } from 'react';
import { AlertTriangle, Package } from 'lucide-react';
import storageService from '../../services/storage';

const StockAlerts = () => {
  const [lowStockItems, setLowStockItems] = useState([]);

  useEffect(() => {
    loadLowStockItems();
  }, []);

  const loadLowStockItems = () => {
    const inventory = storageService.getAll('inventory');
    const lowStock = inventory.filter(item => item.quantity <= item.minStock);
    setLowStockItems(lowStock);
  };

  if (lowStockItems.length === 0) {
    return (
      <div className="form-container">
        <h3 style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px', 
          color: '#4ecdc4',
          marginBottom: '15px' 
        }}>
          <Package size={20} />
          Estado del Inventario
        </h3>
        <p style={{ color: '#4ecdc4', margin: 0, fontWeight: '600' }}>
          ✅ Todos los productos tienen stock suficiente
        </p>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h3 style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '10px', 
        color: '#e91e63',
        marginBottom: '15px' 
      }}>
        <AlertTriangle size={20} />
        Alertas de Stock Bajo ({lowStockItems.length})
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {lowStockItems.map(item => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '15px',
              background: 'linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%)',
              border: '2px solid #ffd93d',
              borderRadius: '15px',
              boxShadow: '0 4px 15px rgba(255, 217, 61, 0.3)'
            }}
          >
            <div>
              <strong style={{ color: '#e91e63', fontSize: '16px' }}>{item.productName}</strong>
              <br />
              <small style={{ color: '#666' }}>
                Ubicación: {item.location} | Categoría: {item.category}
              </small>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ 
                color: item.quantity === 0 ? '#ff6b6b' : '#ff9500',
                fontWeight: 'bold',
                fontSize: '14px'
              }}>
                {item.quantity === 0 ? 'SIN STOCK' : `${item.quantity} unidades`}
              </div>
              <small style={{ color: '#666' }}>
                Mínimo: {item.minStock}
              </small>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ 
        marginTop: '15px', 
        padding: '15px', 
        background: 'linear-gradient(135deg, #e8f4fd 0%, #d1ecf1 100%)', 
        borderRadius: '15px',
        border: '2px solid #40e0d0'
      }}>
        <small style={{ color: '#0c5460', fontWeight: '600' }}>
          💡 <strong>Recomendación:</strong> Revisa estos productos en la sección de Inventario 
          y considera realizar pedidos a los proveedores correspondientes.
        </small>
      </div>
    </div>
  );
};

export default StockAlerts;