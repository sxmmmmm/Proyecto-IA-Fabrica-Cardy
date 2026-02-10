const FormField = ({ 
  label, 
  type = 'text', 
  name, 
  value, 
  onChange, 
  options = [], 
  required = false,
  placeholder = '' 
}) => {
  const renderInput = () => {
    switch (type) {
      case 'select':
        return (
          <select
            name={name}
            value={value}
            onChange={onChange}
            required={required}
          >
            <option value="">Seleccionar...</option>
            {options.map((option, index) => (
              <option key={index} value={option.value || option}>
                {option.label || option}
              </option>
            ))}
          </select>
        );
      case 'textarea':
        return (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            placeholder={placeholder}
            rows={3}
          />
        );
      default:
        return (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            placeholder={placeholder}
          />
        );
    }
  };

  return (
    <div className="form-group">
      <label>
        {label} {required && <span style={{ color: 'red' }}>*</span>}
      </label>
      {renderInput()}
    </div>
  );
};

export default FormField;