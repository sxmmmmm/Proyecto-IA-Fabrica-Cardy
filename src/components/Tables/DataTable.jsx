import { useState } from 'react';
import { Edit, Trash2, Search, ChevronUp, ChevronDown } from 'lucide-react';

const DataTable = ({ 
  data, 
  columns, 
  onEdit, 
  onDelete, 
  showActions = true 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Filtrar datos basado en el término de búsqueda
  const filteredData = data.filter(item =>
    columns.some(column =>
      String(item[column.key]).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Ordenar datos
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig.key) return 0;
    
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) return null;
    return sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />;
  };

  return (
    <div className="table-container">
      {/* Barra de búsqueda */}
      <div className="search-container">
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '10px'
        }}>
          <Search size={20} color="#e91e63" />
          <input
            type="text"
            placeholder="Buscar en la tabla..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flex: 1,
              padding: '12px 20px',
              border: '2px solid #f8bbd9',
              borderRadius: '25px',
              fontSize: '14px',
              background: 'white'
            }}
          />
          {searchTerm && (
            <span style={{ fontSize: '14px', color: '#e91e63', fontWeight: '600' }}>
              {sortedData.length} de {data.length} registros
            </span>
          )}
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th 
                key={column.key}
                onClick={() => handleSort(column.key)}
                style={{ 
                  cursor: 'pointer', 
                  userSelect: 'none',
                  position: 'relative'
                }}
                title="Clic para ordenar"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  {column.label}
                  {getSortIcon(column.key)}
                </div>
              </th>
            ))}
            {showActions && <th>Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (showActions ? 1 : 0)} style={{ textAlign: 'center', padding: '20px' }}>
                {searchTerm ? 'No se encontraron resultados para la búsqueda' : 'No hay datos disponibles'}
              </td>
            </tr>
          ) : (
            sortedData.map((item) => (
              <tr key={item.id}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render ? column.render(item[column.key], item) : item[column.key]}
                  </td>
                ))}
                {showActions && (
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn btn-primary"
                        onClick={() => onEdit(item)}
                        title="Editar"
                      >
                        <Edit size={14} />
                        Editar
                      </button>
                      <button
                        className="action-btn btn-danger"
                        onClick={() => onDelete(item.id)}
                        title="Eliminar"
                      >
                        <Trash2 size={14} />
                        Eliminar
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;