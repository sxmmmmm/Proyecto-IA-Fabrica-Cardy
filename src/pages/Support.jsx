import { Mail, Phone, MapPin, Clock, HelpCircle } from 'lucide-react';

const Support = () => {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Soporte</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {/* Información de Contacto */}
        <div className="form-container">
          <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Información de Contacto</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={20} color="#3498db" />
              <div>
                <strong>Email:</strong>
                <br />
                <a href="mailto:info@fabricacardy.com" style={{ color: '#7dd3fc' }}>
                  info@fabricacardy.com
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Phone size={20} color="#27ae60" />
              <div>
                <strong>Teléfono:</strong>
                <br />
                +57 (8) 555-CARDY
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MapPin size={20} color="#e74c3c" />
              <div>
                <strong>Dirección:</strong>
                <br />
                Zona Industrial Cardy<br />
                Ibagué, Tolima - Colombia
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Clock size={20} color="#f39c12" />
              <div>
                <strong>Horario de Atención:</strong>
                <br />
                Lunes a Viernes: 9:00 AM - 6:00 PM<br />
                Sábados: 9:00 AM - 2:00 PM
              </div>
            </div>
          </div>
        </div>

        {/* Preguntas Frecuentes */}
        <div className="form-container">
          <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>
            <HelpCircle size={24} style={{ verticalAlign: 'middle', marginRight: '10px' }} />
            Preguntas Frecuentes
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <h4 style={{ color: '#3498db', marginBottom: '8px' }}>
                ¿Cómo puedo agregar un nuevo producto?
              </h4>
              <p style={{ color: '#666', lineHeight: '1.5' }}>
                Ve a la sección "Productos" en el menú lateral, haz clic en "Agregar Producto" 
                y completa el formulario con la información requerida.
              </p>
            </div>

            <div>
              <h4 style={{ color: '#3498db', marginBottom: '8px' }}>
                ¿Cómo genero un reporte?
              </h4>
              <p style={{ color: '#666', lineHeight: '1.5' }}>
                En cada sección (Inventario, Clientes, etc.) encontrarás un botón "Generar Reporte" 
                que descargará un archivo con toda la información.
              </p>
            </div>

            <div>
              <h4 style={{ color: '#3498db', marginBottom: '8px' }}>
                ¿Los datos se guardan automáticamente?
              </h4>
              <p style={{ color: '#666', lineHeight: '1.5' }}>
                Sí, todos los datos se guardan automáticamente en el almacenamiento local de tu navegador 
                cuando haces clic en "Guardar".
              </p>
            </div>

            <div>
              <h4 style={{ color: '#3498db', marginBottom: '8px' }}>
                ¿Puedo editar la información después de guardarla?
              </h4>
              <p style={{ color: '#666', lineHeight: '1.5' }}>
                Sí, puedes editar cualquier registro haciendo clic en el botón "Editar" 
                en la tabla correspondiente.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Formulario de Contacto */}
      <div className="form-container" style={{ marginTop: '20px' }}>
        <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Enviar Mensaje</h2>
        
        <form onSubmit={(e) => {
          e.preventDefault();
          alert('Mensaje enviado correctamente. Te contactaremos pronto.');
        }}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre *</label>
              <input type="text" required />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" required />
            </div>
            <div className="form-group">
              <label>Teléfono</label>
              <input type="tel" />
            </div>
            <div className="form-group">
              <label>Asunto *</label>
              <select required>
                <option value="">Seleccionar...</option>
                <option value="soporte-tecnico">Soporte Técnico</option>
                <option value="consulta-general">Consulta General</option>
                <option value="reporte-error">Reporte de Error</option>
                <option value="sugerencia">Sugerencia</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label>Mensaje *</label>
            <textarea 
              required 
              rows={5} 
              placeholder="Describe tu consulta o problema..."
            />
          </div>
          
          <button type="submit" className="btn btn-primary">
            <Mail size={16} />
            Enviar Mensaje
          </button>
        </form>
      </div>

      {/* Información del Sistema */}
      <div className="form-container" style={{ marginTop: '20px' }}>
        <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Información del Sistema</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div>
            <strong>Versión:</strong> 1.0.0 MVP
          </div>
          <div>
            <strong>Última Actualización:</strong> {new Date().toLocaleDateString()}
          </div>
          <div>
            <strong>Navegador Compatible:</strong> Chrome, Firefox, Safari, Edge
          </div>
          <div>
            <strong>Almacenamiento:</strong> Local Storage
          </div>
        </div>
        
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f4fd', borderRadius: '4px' }}>
          <p style={{ margin: 0, color: '#2c3e50' }}>
            <strong>Nota:</strong> Este es un MVP (Producto Mínimo Viable) diseñado para demostrar 
            las funcionalidades básicas del sistema. Los datos se almacenan localmente en tu navegador.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Support;