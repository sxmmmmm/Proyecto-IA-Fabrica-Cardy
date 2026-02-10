import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Package, 
  Users, 
  Truck, 
  ShoppingCart, 
  ClipboardList, 
  HelpCircle,
  Settings
} from 'lucide-react';

const Layout = ({ children }) => {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/inventory', label: 'Inventario', icon: Package },
    { path: '/clients', label: 'Clientes', icon: Users },
    { path: '/suppliers', label: 'Proveedores', icon: Truck },
    { path: '/products', label: 'Productos', icon: ShoppingCart },
    { path: '/orders', label: 'Pedidos', icon: ClipboardList },
    { path: '/settings', label: 'Configuración', icon: Settings },
    { path: '/support', label: 'Soporte', icon: HelpCircle },
  ];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-container">
            <img 
              src="/logo-cardy.svg" 
              alt="Cardy Logo" 
              style={{
                width: '80px',
                height: '50px',
                objectFit: 'contain'
              }}
              onError={(e) => {
                // Fallback si no carga el SVG
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div 
              className="logo-fallback"
              style={{
                display: 'none',
                width: '80px',
                height: '50px',
                background: 'linear-gradient(135deg, #f8bbd9 0%, #a5f3fc 100%)',
                borderRadius: '10px',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f06292',
                fontWeight: 'bold',
                fontSize: '16px',
                fontFamily: 'serif',
                boxShadow: '0 3px 12px rgba(248, 187, 217, 0.3)',
                border: '1px solid #f8bbd9'
              }}
            >
              Cardy
            </div>
          </div>
          <h2>FÁBRICA CARDY</h2>
        </div>
        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => 
                  `nav-item ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={20} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;