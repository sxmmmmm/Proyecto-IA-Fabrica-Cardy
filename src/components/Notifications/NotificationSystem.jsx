import { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, XCircle, X } from 'lucide-react';

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Escuchar eventos de notificación personalizados
    const handleNotification = (event) => {
      const { type, message, duration = 5000 } = event.detail;
      const id = Date.now();
      
      const notification = {
        id,
        type,
        message,
        duration
      };

      setNotifications(prev => [...prev, notification]);

      // Auto-remover después del tiempo especificado
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    };

    window.addEventListener('showNotification', handleNotification);
    
    return () => {
      window.removeEventListener('showNotification', handleNotification);
    };
  }, []);

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} />;
      case 'error':
        return <XCircle size={20} />;
      case 'warning':
        return <AlertCircle size={20} />;
      default:
        return <AlertCircle size={20} />;
    }
  };

  const getStyles = (type) => {
    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '15px 20px',
      borderRadius: '15px',
      marginBottom: '10px',
      boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
      animation: 'slideIn 0.3s ease-out',
      position: 'relative',
      minWidth: '320px',
      maxWidth: '500px',
      border: '2px solid'
    };

    switch (type) {
      case 'success':
        return {
          ...baseStyles,
          background: 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)',
          color: 'white',
          borderColor: '#4ecdc4'
        };
      case 'error':
        return {
          ...baseStyles,
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
          color: 'white',
          borderColor: '#ff6b6b'
        };
      case 'warning':
        return {
          ...baseStyles,
          background: 'linear-gradient(135deg, #ffd93d 0%, #ff9500 100%)',
          color: 'white',
          borderColor: '#ffd93d'
        };
      default:
        return {
          ...baseStyles,
          background: 'linear-gradient(135deg, #40e0d0 0%, #48cae4 100%)',
          color: 'white',
          borderColor: '#40e0d0'
        };
    }
  };

  if (notifications.length === 0) return null;

  return (
    <>
      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          
          @keyframes slideOut {
            from {
              transform: translateX(0);
              opacity: 1;
            }
            to {
              transform: translateX(100%);
              opacity: 0;
            }
          }
        `}
      </style>
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {notifications.map((notification) => (
          <div
            key={notification.id}
            style={getStyles(notification.type)}
          >
            {getIcon(notification.type)}
            <span style={{ flex: 1 }}>{notification.message}</span>
            <button
              onClick={() => removeNotification(notification.id)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '2px',
                display: 'flex',
                alignItems: 'center',
                opacity: 0.7
              }}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

// Función helper para mostrar notificaciones
export const showNotification = (type, message, duration = 5000) => {
  const event = new CustomEvent('showNotification', {
    detail: { type, message, duration }
  });
  window.dispatchEvent(event);
};

export default NotificationSystem;