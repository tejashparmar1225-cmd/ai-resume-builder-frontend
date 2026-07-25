import { forwardRef, useState } from "react";
import PropTypes from "prop-types";
import { Eye, EyeOff, Lock } from "lucide-react";
import InputField from "./InputField";
import FormError from "./FormError";

const getPasswordStrength = (password = "") => {
  if (!password) {
    return {
      score: 0,
      label: "",
      color: "",
      textColor: "",
    };
  }

  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) {
    return {
      score,
      label: "Weak",
      color: "bg-rose-500",
      textColor: "text-rose-600 dark:text-rose-400",
    };
  }

  if (score <= 4) {
    return {
      score,
      label: "Medium",
      color: "bg-amber-500",
      textColor: "text-amber-600 dark:text-amber-400",
    };
  }

  return {
    score,
    label: "Strong",
    color: "bg-emerald-500",
    textColor: "text-emerald-600 dark:text-emerald-400",
  };
};

const PasswordField = forwardRef(
  (
    {
      label,
      name,
      value,
      error,
      required = false,
      showStrength = false,
      icon: Icon,
      leftIcon: LeftIcon,
      inputClassName = "",
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const passwordValue = value || "";
    const strength = getPasswordStrength(passwordValue);
    const hasError = !!error;

    const controlledProps = value !== undefined ? { value } : {};

    return (
      <div className="space-y-1.5 w-full">
        {/* Label Handling Section */}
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

        {/* Input Wrapper containing Interactive Visibility Toggle */}
        <div className="relative">
          <InputField
            ref={ref}
            name={name}
            error={error}
            {...props}
            {...controlledProps}
            type={showPassword ? "text" : "password"}
            leftIcon={Icon || LeftIcon || Lock}
            inputClassName={`pr-11 ${inputClassName}`}
            /* Suppress duplicate label/error layout cycles inside input child */
            label={undefined}
            
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Eye className="h-4 w-4" strokeWidth={2} />
            )}
          </button>
        </div>

        {/* Password Strength Meter */}
        {showStrength && passwordValue && (
          <div className="space-y-1.5 pt-0.5">
            <div className="flex gap-1" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((level) => (
                <div
                  key={level}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    level <= strength.score
                      ? strength.color
                      : "bg-slate-100 dark:bg-slate-800"
                  }`}
                />
              ))}
            </div>

            <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              Password Strength:{" "}
              <span className={`font-bold ${strength.textColor}`}>
                {strength.label}
              </span>
            </p>
          </div>
        )}

        {/* Dedicated Contextual Form Error Slot */}
        {hasError && (
          <FormError
            id={`${name}-error`}
            error={error}
            className="mt-1.5"
          />
        )}
      </div>
    );
  }
);

PasswordField.displayName = "PasswordField";

PasswordField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  value: PropTypes.string,
  error: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  required: PropTypes.bool,
  showStrength: PropTypes.bool,
  icon: PropTypes.elementType,
  leftIcon: PropTypes.elementType,
  inputClassName: PropTypes.string,
};

export default PasswordField;