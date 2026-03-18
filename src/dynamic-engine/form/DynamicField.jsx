import React from 'react';
import Input from '../../shared/components/Input';
import { INPUT_TYPES } from '../../shared/utils/constants';

export default function DynamicField({ field, register, errors }) {
  const { name, type, label, required, options } = field;

  const getValidationRules = () => {
    return { required: required ? `${label || name} is required` : false };
  };

  switch (type) {
    case INPUT_TYPES.SELECT:
      return (
        <div className="w-full">
          {label && (
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
              {label} {required && <span className="text-red-500">*</span>}
            </label>
          )}
          <select
            id={name}
            className={`block w-full rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border bg-white ${
              errors[name] ? 'border-red-500' : 'border-gray-300'
            }`}
            {...register(name, getValidationRules())}
          >
            <option value="">Select an option</option>
            {options && options.map((opt) => (
              <option key={opt.value || opt} value={opt.value || opt}>
                {opt.label || opt}
              </option>
            ))}
          </select>
          {errors[name] && (
            <p className="mt-1 text-sm text-red-600">{errors[name].message}</p>
          )}
        </div>
      );

    case INPUT_TYPES.DATE:
    case INPUT_TYPES.EMAIL:
    case INPUT_TYPES.NUMBER:
    case INPUT_TYPES.TEXT:
    default:
      return (
        <Input
          label={label || name}
          id={name}
          type={type || 'text'}
          required={required}
          {...register(name, getValidationRules())}
          error={errors[name]}
        />
      );
  }
}
