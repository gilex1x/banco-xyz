import type { ComponentType, InputHTMLAttributes, SVGProps } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
}

/**
 * Accessible form input with optional leading icon and validation error message.
 */
export const Input = ({
  label,
  error,
  icon: Icon,
  id,
  className = '',
  ...props
}: InputProps) => {
  const inputId = id ?? props.name;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-2 block text-xs font-medium text-gray-900"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={inputId}
          {...props}
          className={`peer block w-full rounded-md border bg-white py-[9px] pr-3 text-sm text-gray-900 outline-2 placeholder:text-gray-500 ${
            Icon ? 'pl-10' : 'pl-3'
          } ${
            error
              ? 'border-red-500 focus:outline-red-500'
              : 'border-gray-200 focus:outline-blue-500'
          } ${className}`}
        />
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900"
            aria-hidden="true"
          />
        )}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};
