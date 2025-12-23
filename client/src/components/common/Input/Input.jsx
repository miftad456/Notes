import React, { useState } from 'react';
import './Input.scss';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  icon,
  showPasswordToggle = false,
  clearable = false,
  className = '',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => {
    const event = {
      target: {
        name,
        value: '',
      },
    };
    onChange(event);
  };

  return (
    <div className={`input-group ${className}`}>
      {label && (
        <label htmlFor={name} className="input-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          id={name}
          type={showPasswordToggle && showPassword ? 'text' : type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="input-field"
          {...props}
        />
        {showPasswordToggle && (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}
        {clearable && value && (
          <button type="button" className="clear-button" onClick={handleClear}>
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;