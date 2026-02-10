import { useEffect, useState } from 'react';
import { Package, Users, Truck, ShoppingCart, ClipboardList } from 'lucide-react';
import StockAlerts from '../components/Alerts/StockAlerts';
import AdvancedStats from '../components/Stats/AdvancedStats';
import { showNotification } from '../components/Notifications/NotificationSystem';
import storageService from '../services/storage';

const Dashboard = () => {
  const [stats, setStats] = useState({
    inventory: 0,
    clients: 0,
    suppliers: 0,
    products: 0,
    orders: 0
  });

  useEffect(() => {
    const loadStats = () => {
      setStats({
        inventory: storageService.getAll('inventory').length,
        clients: storageService.getAll('clients').length,
        suppliers: storageService.getAll('suppliers').length,
        products: storageService.getAll('products').length,
        orders: storageService.getAll('orders').length
      });
    };

    loadStats();
  }, []);

  const statCards = [
    { title: 'Inventario', value: stats.inventory, icon: Package, color: '#e91e63' },
    { title: 'Clientes', value: stats.clients, icon: Users, color: '#4ecdc4' },
    { title: 'Proveedores', value: stats.suppliers, icon: Truck, color: '#ff9500' },
    { title: 'Productos', value: stats.products, icon: ShoppingCart, color: '#40e0d0' },
    { title: 'Pedidos', value: stats.orders, icon: ClipboardList, color: '#ff6b6b' }
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="stats-card"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div
                  style={{
                    background: `linear-gradient(135deg, ${card.color} 0%, ${card.color}dd 100%)`,
                    padding: '20px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 4px 15px ${card.color}40`
                  }}
                >
                  <Icon size={28} color="white" />
                </div>
                <div>
                  <h3 style={{ 
                    fontSize: '28px', 
                    fontWeight: '700', 
                    marginBottom: '5px',
                    color: '#e91e63'
                  }}>
                    {card.value}
                  </h3>
                  <p style={{ color: '#666', fontSize: '16px', fontWeight: '600' }}>
                    {card.title}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alertas de Stock */}
      <StockAlerts />

      {/* Estadísticas Avanzadas */}
      <AdvancedStats />

      <div className="form-container">
        <h2 style={{ marginBottom: '20px', color: '#be185d' }}>Bienvenido al Sistema de Fábrica Cardy</h2>
        <p style={{ color: '#666', lineHeight: '1.6', fontSize: '16px' }}>
          Este sistema te permite gestionar de manera eficiente el inventario de calzado, clientes, proveedores, 
          productos y pedidos de Fábrica Cardy. Utiliza el menú lateral para navegar entre las diferentes secciones.
        </p>
        
        <div style={{ marginTop: '30px' }}>
          <h3 style={{ marginBottom: '15px', color: '#be185d' }}>Funcionalidades principales:</h3>
          <ul style={{ color: '#666', lineHeight: '1.8', fontSize: '15px' }}>
            <li>Gestión completa de inventario de calzado con control de stock mínimo</li>
            <li>Administración de clientes y proveedores especializados</li>
            <li>Catálogo de productos de calzado con precios y costos</li>
            <li>Sistema de pedidos con seguimiento de estado y entrega</li>
            <li>Reportes especializados para cada módulo</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;