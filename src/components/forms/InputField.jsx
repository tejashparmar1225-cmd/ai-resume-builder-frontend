import PropTypes from "prop-types";
import { forwardRef } from "react";
import FormError from "./FormError";

const InputField = forwardRef(
  (
    {
      label,
      name,
      type = "text",
      placeholder = "",
      error,
      required = false,
      disabled = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      className = "",
      inputClassName = "",
      ...props
    },
    ref
  ) => {
    const hasError = !!error;

    return (
      <div className={`space-y-1.5 ${className}`}>
        {/* Label */}
        {label && (
          <label
            htmlFor={name}
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
          >
            {label}
            {required && (
              <span className="ml-1 text-rose-500 dark:text-rose-400" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        {/* Input Interactive Element Wrapper */}
        <div className="relative rounded-xl shadow-2xs">
          {/* Left Accessory Icon */}
          {LeftIcon && (
            <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
              <LeftIcon className="h-4 w-4" strokeWidth={2} />
            </div>
          )}

          {/* Form Input Control */}
          <input
            ref={ref}
            id={name}
            name={name}
            type={type}
            disabled={disabled}
            placeholder={placeholder}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${name}-error` : undefined}
            className={`
              flex
              h-11
              w-full
              rounded-xl
              border
              bg-white
              dark:bg-slate-950
              px-3.5
              py-2
              text-sm
              font-medium
              text-slate-900
              dark:text-slate-50
              transition-all
              duration-200
              placeholder:text-slate-400
              dark:placeholder:text-slate-500
              focus-visible:outline-none
              focus-visible:ring-2
              disabled:cursor-not-allowed
              disabled:bg-slate-50/70
              dark:disabled:bg-slate-900/40
              disabled:text-slate-400
              dark:disabled:text-slate-500
              disabled:opacity-70
              
              ${LeftIcon ? "pl-10" : ""}
              ${RightIcon ? "pr-10" : ""}
              
              ${
                hasError
                  ? "border-rose-300 dark:border-rose-900/50 focus-visible:border-rose-500 focus-visible:ring-rose-500/20"
                  : "border-slate-200 dark:border-slate-800 focus-visible:border-primary focus-visible:ring-primary/20"
              }
              
              ${inputClassName}
            `}
            {...props}
          />

          {/* Right Accessory Icon */}
          {RightIcon && (
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
              <RightIcon className="h-4 w-4" strokeWidth={2} />
            </div>
          )}
        </div>

        {/* Dynamic Contextual Error Validation Messaging */}
        {hasError && (
          <FormError
            id={`${name}-error`}
            error={error}
            className="mt-1"
          />
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";

InputField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  error: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  leftIcon: PropTypes.elementType,
  rightIcon: PropTypes.elementType,
  className: PropTypes.string,
  inputClassName: PropTypes.string,
};

export default InputField;