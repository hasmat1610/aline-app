'use client';

import ReactSelect, { MenuPlacement, MenuPosition } from 'react-select';

export const SelectOption = {
  value: string,
  label: string,
  disabled: boolean
};

export default function Select({
  label,
  options,
  placeholder = 'Select an option',
  className = '',
  value,
  onChange,
  required = false,
  disabled = false,
  error,
  menuPlacement,
  menuPosition,
  'aria-describedby',
  'aria-invalid',
  'aria-required'
}) {
  const handleChange = (option) => {
    if (onChange && option) {
      onChange(option);
    }
  };

  return (
    <ReactSelect
      instanceId="select"
      value={value}
      options={options}
      onChange={handleChange}
      placeholder={placeholder}
      className={className}
      isDisabled={disabled}
      aria-label={label}
      aria-describedby={ariaDescribedby}
      aria-invalid={ariaInvalid || !!error}
      aria-required={ariaRequired || required}
      menuPlacement={menuPlacement}
      menuPosition={menuPosition}
    />
  );
}
