import { useState } from 'react';
import { Download, Upload, Trash2, RefreshCw, Database, AlertTriangle } from 'lucide-react';
import { showNotification } from '../components/Notifications/NotificationSystem';
import storageService from '../services/storage';

const Settings = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleExportData = () => {
    try {
      setIsLoading(true);
      storageService.exportAllData();
      showNotification('success', 'Datos exportados correctamente');
    } catch (error) {
      showNotification('error', 'Error al exportar los datos');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImportData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        setIsLoading(true);
        const result = storageService.importData(e.target.result);
        
        if (result.success) {
          showNotification('success', result.message);
          setTimeout(() => {
            window.location.reload();
          }, 2000);
        } else {
          showNotification('error', result.message);
        }
      } catch (error) {
        showNotification('error', 'Error al procesar el archivo');
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    const confirmation = window.confirm(
      '⚠️ ADVERTENCIA: Esta acción eliminará TODOS los datos y los reemplazará con datos de ejemplo.\n\n¿Estás seguro de que deseas continuar?'
    );
    
    if (confirmation) {
      const secondConfirmation = window.confirm(
        '🚨 ÚLTIMA CONFIRMACIÓN: Se perderán todos los datos actuales.\n\n¿Proceder con el reinicio?'
      );
      
      if (secondConfirmation) {
        try {
          setIsLoading(true);
          storageService.clearAllData();
          showNotification('success', 'Datos reiniciados correctamente');
          setTimeout(() => {
            window.location.reload();
          }, 2000);
        } catch (error) {
          showNotification('error', 'Error al reiniciar los datos');
        } finally {
          setIsLoading(false);
        }
      }
    }
  };

  const stats = storageService.getGeneralStats();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Configuración y Respaldo</h1>
      </div>

      {/* Estadísticas del Sistema */}
      <div className="form-container">
        <h2 style={{ marginBottom: '20px', color: '#e91e63' }}>
          <Database size={24} style={{ verticalAlign: 'middle', marginRight: '10px' }} />
          Estado del Sistema
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: '15px',
          marginBottom: '20px'
        }}>
          <div className="stats-card" style={{ textAlign: 'center', padding: '20px' }}>
            <strong style={{ fontSize: '28px', color: '#40e0d0', display: 'block', marginBottom: '8px' }}>{stats.inventory}</strong>
            <small style={{ color: '#666', fontWeight: '600' }}>Elementos de Inventario</small>
          </div>
          <div className="stats-card" style={{ textAlign: 'center', padding: '20px' }}>
            <strong style={{ fontSize: '28px', color: '#4ecdc4', display: 'block', marginBottom: '8px' }}>{stats.clients}</strong>
            <small style={{ color: '#666', fontWeight: '600' }}>Clientes</small>
          </div>
          <div className="stats-card" style={{ textAlign: 'center', padding: '20px' }}>
            <strong style={{ fontSize: '28px', color: '#ff9500', display: 'block', marginBottom: '8px' }}>{stats.suppliers}</strong>
            <small style={{ color: '#666', fontWeight: '600' }}>Proveedores</small>
          </div>
          <div className="stats-card" style={{ textAlign: 'center', padding: '20px' }}>
            <strong style={{ fontSize: '28px', color: '#e91e63', display: 'block', marginBottom: '8px' }}>{stats.products}</strong>
            <small style={{ color: '#666', fontWeight: '600' }}>Productos</small>
          </div>
          <div className="stats-card" style={{ textAlign: 'center', padding: '20px' }}>
            <strong style={{ fontSize: '28px', color: '#ff6b6b', display: 'block', marginBottom: '8px' }}>{stats.orders}</strong>
            <small style={{ color: '#666', fontWeight: '600' }}>Pedidos</small>
          </div>
        </div>
        
        <p style={{ color: '#666', fontSize: '14px' }}>
          <strong>Última actualización:</strong> {new Date(stats.lastUpdate).toLocaleString()}
        </p>
      </div>

      {/* Respaldo y Restauración */}
      <div className="form-container">
        <h2 style={{ marginBottom: '20px', color: '#e91e63' }}>Respaldo y Restauración</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {/* Exportar Datos */}
          <div style={{ 
            padding: '20px', 
            border: '2px solid #4ecdc4', 
            borderRadius: '15px',
            background: 'linear-gradient(135deg, #f0fdfc 0%, #e6fffa 100%)'
          }}>
            <h3 style={{ color: '#4ecdc4', marginBottom: '10px' }}>
              <Download size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
              Exportar Datos
            </h3>
            <p style={{ color: '#666', marginBottom: '15px', fontSize: '14px' }}>
              Descarga una copia de seguridad completa de todos tus datos en formato JSON.
            </p>
            <button
              className="btn btn-success"
              onClick={handleExportData}
              disabled={isLoading}
              style={{ width: '100%' }}
            >
              {isLoading ? <RefreshCw size={16} className="spinning" /> : <Download size={16} />}
              {isLoading ? 'Exportando...' : 'Descargar Respaldo'}
            </button>
          </div>

          {/* Importar Datos */}
          <div style={{ 
            padding: '20px', 
            border: '2px solid #40e0d0', 
            borderRadius: '15px',
            background: 'linear-gradient(135deg, #f0fdff 0%, #e0f7fa 100%)'
          }}>
            <h3 style={{ color: '#40e0d0', marginBottom: '10px' }}>
              <Upload size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
              Importar Datos
            </h3>
            <p style={{ color: '#666', marginBottom: '15px', fontSize: '14px' }}>
              Restaura datos desde un archivo de respaldo. Esto reemplazará todos los datos actuales.
            </p>
            <input
              type="file"
              accept=".json"
              onChange={handleImportData}
              disabled={isLoading}
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                marginBottom: '10px'
              }}
            />
            <small style={{ color: '#666' }}>Solo archivos JSON válidos</small>
          </div>
        </div>
      </div>

      {/* Zona de Peligro */}
      <div className="form-container" style={{ borderColor: '#ff6b6b' }}>
        <h2 style={{ marginBottom: '20px', color: '#ff6b6b' }}>
          <AlertTriangle size={24} style={{ verticalAlign: 'middle', marginRight: '10px' }} />
          Zona de Peligro
        </h2>
        
        <div style={{ 
          padding: '20px', 
          border: '2px solid #ff6b6b', 
          borderRadius: '15px',
          background: 'linear-gradient(135deg, #fff5f5 0%, #fed7d7 100%)'
        }}>
          <h3 style={{ color: '#ff6b6b', marginBottom: '10px' }}>
            <Trash2 size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
            Reiniciar Sistema
          </h3>
          <p style={{ color: '#666', marginBottom: '15px', fontSize: '14px' }}>
            <strong>⚠️ ADVERTENCIA:</strong> Esta acción eliminará TODOS los datos actuales 
            y restaurará el sistema con datos de ejemplo. Esta acción no se puede deshacer.
          </p>
          <p style={{ color: '#ff6b6b', marginBottom: '15px', fontSize: '14px', fontWeight: 'bold' }}>
            Recomendamos exportar un respaldo antes de proceder.
          </p>
          <button
            className="btn btn-danger"
            onClick={handleClearData}
            disabled={isLoading}
            style={{ width: '100%' }}
          >
            {isLoading ? <RefreshCw size={16} className="spinning" /> : <Trash2 size={16} />}
            {isLoading ? 'Reiniciando...' : 'Reiniciar Sistema'}
          </button>
        </div>
      </div>

      {/* Información Técnica */}
      <div className="form-container">
        <h2 style={{ marginBottom: '20px', color: '#e91e63' }}>Información Técnica</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div>
            <strong>Versión del Sistema:</strong>
            <br />
            <span style={{ color: '#666' }}>1.0.0 MVP</span>
          </div>
          <div>
            <strong>Almacenamiento:</strong>
            <br />
            <span style={{ color: '#666' }}>LocalStorage del navegador</span>
          </div>
          <div>
            <strong>Capacidad Utilizada:</strong>
            <br />
            <span style={{ color: '#666' }}>
              {Math.round(JSON.stringify(localStorage).length / 1024)} KB
            </span>
          </div>
          <div>
            <strong>Navegador:</strong>
            <br />
            <span style={{ color: '#666' }}>{navigator.userAgent.split(' ')[0]}</span>
          </div>
        </div>
      </div>

      <style>
        {`
          .spinning {
            animation: spin 1s linear infinite;
          }
          
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Settings;