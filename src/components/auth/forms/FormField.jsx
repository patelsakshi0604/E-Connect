import { useId } from 'react';
import PropTypes from 'prop-types';

export function FormField({ label, type = 'text', as = 'input', error, hint, className = '', ...props }) {
  const id = useId();
  const Control = as === 'textarea' ? 'textarea' : as === 'select' ? 'select' : 'input';
  const base = `w-full p-3 rounded-lg bg-[#F8F9FC] border focus:outline-none focus:ring-2 ${
    error ? 'border-red-400 focus:ring-red-100' : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-100'
  }`;

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[#1a1a1a] font-medium mb-2">{label}</label>
      <Control
        id={id}
        {...(Control === 'input' ? { type } : {})}
        {...(Control === 'textarea' ? { rows: 4 } : {})}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${id}-msg` : undefined}
        className={base}
        {...props}
      />
      {(error || hint) && (
        <p id={`${id}-msg`} className={`text-sm mt-1 ${error ? 'text-red-600' : 'text-gray-500'}`}>{error || hint}</p>
      )}
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  as: PropTypes.oneOf(['input', 'textarea', 'select']),
  error: PropTypes.string,
  hint: PropTypes.string,
  className: PropTypes.string,
};
