import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Select = forwardRef(({ label, error, options, placeholder, className = '', ...props }, ref) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          className={`
            w-full px-3.5 py-2.5 text-sm rounded-lg border appearance-none transition-colors duration-150
            bg-white cursor-pointer
            ${error
              ? 'border-danger focus:outline-danger'
              : 'border-border hover:border-slate-400 focus:outline-primary-500'
            }
            ${!props.value ? 'text-text-tertiary' : 'text-text-primary'}
            ${className}
          `}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary pointer-events-none" />
      </div>
      {error && <p className="text-xs text-danger mt-1">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
