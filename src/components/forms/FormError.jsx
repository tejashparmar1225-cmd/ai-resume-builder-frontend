import PropTypes from "prop-types";
import { AlertCircle } from "lucide-react";

const FormError = ({ error, className = "" }) => {
  if (!error) return null;

  // Normalize single error string or array of error strings
  const errors = Array.isArray(error) ? error : [error];
  
  // Filter out any accidental empty strings or null entries
  const activeErrors = errors.filter(Boolean);
  if (activeErrors.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`rounded-xl border border-rose-200 dark:border-rose-900/30 bg-rose-50 dark:bg-rose-950/20 p-3.5 ${className}`}
    >
      <div className="flex gap-2.5">
        <AlertCircle
          className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
          strokeWidth={2}
        />

        <div className="flex-1 space-y-1">
          {activeErrors.map((message, index) => (
            <p
              key={`${index}-${message.slice(0, 10)}`}
              className="text-xs font-semibold text-rose-700 dark:text-rose-300 leading-relaxed"
            >
              {message}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

FormError.propTypes = {
  error: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  className: PropTypes.string,
};

export default FormError;