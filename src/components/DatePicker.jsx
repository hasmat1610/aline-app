'use client';

import { forwardRef, useState } from 'react';
import ReactDatePicker, { ReactDatePickerCustomHeaderProps } from 'react-datepicker';
import { getYear, getMonth } from 'date-fns';
import 'react-datepicker/dist/react-datepicker.css';
import { Select } from './Select';

// Custom range function since date-fns doesn't export range
const range = (start, end, step = 1) => {
  const result = [];
  for (let i = start; i < end; i += step) {
    result.push(i);
  }
  return result;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function DatePicker({
  label,
  className = '',
  value,
  onChange,
  required = false,
  disabled = false,
  error,
  'aria-describedby',
  'aria-invalid',
  'aria-required'
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dateRef = forwardRef();

  const handleDateChange = (date) => {
    if (onChange) {
      onChange(date);
    }
  };

  const handleCalendarOpen = () => {
    setIsOpen(!isOpen);
  };

  const renderCustomHeader = ({
    date,
    decreaseMonth,
    increaseMonth,
    changeYear,
    changeMonth,
  }) => {
    return (
      <div className="cst-datepicker-header">
        <div className="form-group">
          <Select
            label="Month"
            options={MONTHS.map((month, index) => ({
              value: index.toString(),
              label: month
            }))}
            value={getMonth(date)}
            onChange={changeMonth}
            className="select-pre-new"
          />
          <Select
            label="Year"
            options={range(getYear(date) - 10, getYear(date) + 10, 1)}
            value={getYear(date)}
            onChange={changeYear}
            className="select-pre-new"
          />
        </div>
        <button className="btn date-next-btn" onClick={decreaseMonth}>
          <i className="icon-chevron-down"></i>
        </button>
        <button className="btn date-prev-btn" onClick={increaseMonth}>
          <i className="icon-chevron-down"></i>
        </button>
      </div>
    );
  };

  return (
    <div className="date-picker-dv">
      <div className="date-picker-group">
        <ReactDatePicker
          ref={dateRef}
          selected={value}
          onChange={handleDateChange}
          onCalendarOpen={handleCalendarOpen}
          renderCustomHeader={renderCustomHeader}
          className="react-datepicker"
          calendarClassName="custom-calendar"
          customInputClass="form-control"
          showYearDropdown
          showMonthYearDropdown
          dateFormat="MMMM d, yyyy"
          placeholderText={label}
          required={required}
          disabled={disabled}
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid || !!error}
          aria-required={ariaRequired || required}
        />
      </div>
    </div>
  );
}
