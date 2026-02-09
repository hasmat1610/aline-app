'use client';

import { useState, forwardRef } from 'react';

const FormInput = forwardRef(({
  label,
  id,
  type = 'text',
  placeholder = '',
  className = '',
  containerClassName = '',
  value,
  onChange,
  required = false,
  disabled = false,
  readOnly = false,
  error,
  showPasswordToggle = false,
  step,
  min,
  max,
  maxLength,
  inputMode,
  autoComplete,
  ariaDescribedBy,
  ariaInvalid,
  ariaLabel,
  ariaRequired,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const inputType = type === 'password' && showPasswordToggle ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`form-group ${containerClassName} ${error ? 'form-group-error' : ''}`}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}{required && <span className="required-indicator" aria-label="required">*</span>}
        </label>
      )}
      
      {type === 'textarea' ? (
        <textarea
          ref={ref}
          placeholder={placeholder}
          className={`form-control ${error ? 'is-invalid' : ''} ${className}`}
          id={id}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid || !!error}
          aria-label={ariaLabel}
          aria-required={ariaRequired || required}
          rows={4}
          {...props}
        />
      ) : type === 'password' && showPasswordToggle ? (
        <div className='form-inner-input'>
          <input
            ref={ref}
            type={inputType}
            className={`form-control pass-control ${error ? 'is-invalid' : ''} ${className}`}
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            step={step}
            min={min}
            max={max}
            maxLength={maxLength}
            inputMode={inputMode}
            autoComplete={autoComplete}
            aria-describedby={ariaDescribedBy}
            aria-invalid={ariaInvalid || !!error}
            aria-label={ariaLabel}
            aria-required={ariaRequired || required}
            {...props}
          />
          <button
            type='button'
            className='btn-password'
            onClick={togglePassword}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
          >
            <i className={`${showPassword ? 'icon-eye-off' : 'icon-eye'}`} aria-hidden="true"></i>
          </button>
        </div>
      ) : (
        <input
          ref={ref}
          type={inputType}
          className={`form-control ${error ? 'is-invalid' : ''} ${className}`}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          step={step}
          min={min}
          max={max}
          maxLength={maxLength}
          inputMode={inputMode}
          autoComplete={autoComplete}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid || !!error}
          aria-label={ariaLabel}
          aria-required={ariaRequired || required}
          {...props}
        />
      )}
      
      {error && (
        <div className="error-message" role="alert" aria-live="polite">
          {error}
        </div>
      )}
    </div>
  );
});

FormInput.displayName = 'FormInput';

export default FormInput;
