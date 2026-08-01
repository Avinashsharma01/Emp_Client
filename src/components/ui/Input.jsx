import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`
          w-full px-3.5 py-2.5 text-sm rounded-lg border transition-colors duration-150
          placeholder:text-text-tertiary bg-white
          ${error
            ? 'border-danger focus:outline-danger'
            : 'border-border hover:border-slate-400 focus:outline-primary-500'
          }
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-xs text-danger mt-1">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
