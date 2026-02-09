'use client';

import Select from 'react-select';

export default function PhoneNumber({
  label = 'Phone Number',
  phoneCodeValue = '+1',
  phoneCodeOptions = [
    { label: '+1 (US)', value: '+1' },
    { label: '+91 (IN)', value: '+91' },
    { label: '+44 (UK)', value: '+44' },
    { label: '+81 (JP)', value: '+81' },
    { label: '+86 (CN)', value: '+86' },
    { label: '+886 (TW)', value: '+886' },
    { label: '+33 (FR)', value: '+33' },
    { label: '+49 (DE)', value: '+49' },
    { label: '+39 (IT)', value: '+39' },
    { label: '+34 (ES)', value: '+34' },
    { label: '+65 (SG)', value: '+65' },
  ],
  phoneValue = '',
  phonePlaceholder = '000 0000 000',
  className = '',
  onPhoneCodeChange,
  onPhoneChange,
  required = false,
  disabled = false,
  error,
  'aria-describedby',
  'aria-invalid',
  'aria-required'
}) {
  const handlePhoneCodeChange = (option) => {
    if (onPhoneCodeChange && option) {
      onPhoneCodeChange(option.value);
    }
  };

  return (
    <div className={`form-group phone-code-group ${className} ${error ? 'form-group-error' : ''}`}>
      <label>{label}{required && <span className="required-indicator" aria-label="required">*</span>}</label>
      <div className={`form-phone-row`}>
        <Select
          instanceId="phone-code-select"
          value={phoneCodeOptions.find(option => option.value === phoneCodeValue)}
          options={phoneCodeOptions}
          onChange={handlePhoneCodeChange}
          isSearchable={false}
          placeholder="Select country code"
          className="select-new"
          classNamePrefix="select-pre-new"
          isDisabled={disabled}
          aria-label="Country code"
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid || !!error}
          aria-required={ariaRequired || required}
        />
        <input
          id="phone"
          type="tel"
          placeholder={phonePlaceholder}
          className={`form-control ${error ? 'is-invalid' : ''}`}
          value={phoneValue}
          onChange={onPhoneChange}
          required={required}
          disabled={disabled}
          aria-label="Phone number"
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid || !!error}
          aria-required={ariaRequired || required}
        />
      </div>
      {error && (
        <div className="error-message" role="alert" aria-live="polite">
          {error}
        </div>
      )}
    </div>
  );
}
