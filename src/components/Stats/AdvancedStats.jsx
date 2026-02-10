import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Calendar, Target } from 'lucide-react';
import storageService from '../../services/storage';

const AdvancedStats = () => {
  const [stats, setStats] = useState({
    totalInventoryValue: 0,
    averageMargin: 0,
    recentOrders: 0,
    topCategory: ''
  });

  useEffect(() => {
    calculateAdvancedStats();
  }, []);

  const calculateAdvancedStats = () => {
    const inventory = storageService.getAll('inventory');
    const products = storageService.getAll('products');
    const orders = storageService.getAll('orders');

    // Calcular valor total del inventario
    let totalValue = 0;
    inventory.forEach(item => {
      const product = products.find(p => p.name === item.productName);
      if (product) {
        totalValue += item.quantity * product.cost;
      }
    });

    // Calcular margen promedio
    let totalMargin = 0;
    let validProducts = 0;
    products.forEach(product => {
      if (product.cost > 0) {
        const margin = ((product.price - product.cost) / product.cost) * 100;
        totalMargin += margin;
        validProducts++;
      }
    });
    const averageMargin = validProducts > 0 ? totalMargin / validProducts : 0;

    // Pedidos recientes (últimos 30 días)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentOrders = orders.filter(order => 
      new Date(order.date) >= thirtyDaysAgo
    ).length;

    // Categoría más popular en inventario
    const categoryCount = {};
    inventory.forEach(item => {
      categoryCount[item.category] = (categoryCount[item.category] || 0) + item.quantity;
    });
    const topCategory = Object.keys(categoryCount).reduce((a, b) => 
      categoryCount[a] > categoryCount[b] ? a : b, ''
    );

    setStats({
      totalInventoryValue: totalValue,
      averageMargin: averageMargin,
      recentOrders: recentOrders,
      topCategory: topCategory
    });
  };

  const statCards = [
    {
      title: 'Valor del Inventario',
      value: `$${stats.totalInventoryValue.toFixed(2)}`,
      icon: DollarSign,
      color: '#4ecdc4',
      description: 'Valor total basado en costos'
    },
    {
      title: 'Margen Promedio',
      value: `${stats.averageMargin.toFixed(1)}%`,
      icon: TrendingUp,
      color: '#40e0d0',
      description: 'Rentabilidad promedio'
    },
    {
      title: 'Pedidos Recientes',
      value: stats.recentOrders,
      icon: Calendar,
      color: '#ff9500',
      description: 'Últimos 30 días'
    },
    {
      title: 'Categoría Principal',
      value: stats.topCategory || 'N/A',
      icon: Target,
      color: '#e91e63',
      description: 'Mayor stock disponible'
    }
  ];

  return (
    <div className="form-container">
      <h2 style={{ marginBottom: '20px', color: '#e91e63' }}>Estadísticas Avanzadas</h2>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px'
      }}>
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="stats-card"
              style={{
                textAlign: 'center'
              }}
            >
              <div
                style={{
                  background: `linear-gradient(135deg, ${card.color} 0%, ${card.color}dd 100%)`,
                  padding: '15px',
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '15px',
                  boxShadow: `0 4px 15px ${card.color}40`
                }}
              >
                <Icon size={24} color="white" />
              </div>
              <h4 style={{ 
                fontSize: '20px', 
                fontWeight: '700', 
                marginBottom: '8px',
                color: '#e91e63'
              }}>
                {card.value}
              </h4>
              <p style={{ 
                color: '#666', 
                fontSize: '14px', 
                fontWeight: '600',
                marginBottom: '5px'
              }}>
                {card.title}
              </p>
              <small style={{ color: '#999', fontSize: '12px' }}>
                {card.description}
              </small>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdvancedStats;