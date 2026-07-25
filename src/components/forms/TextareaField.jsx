import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import PropTypes from "prop-types";
import FormError from "./FormError";

const TextareaField = forwardRef(
  (
    {
      label,
      name,
      value,
      defaultValue = "",
      placeholder = "",
      error,
      required = false,
      disabled = false,
      rows = 4,
      maxLength,
      showCounter = true,
      autoResize = true,
      className = "",
      textareaClassName = "",
      onChange,
      ...props
    },
    ref
  ) => {
    const textareaRef = useRef(null);
    const hasError = !!error;

    const [charCount, setCharCount] = useState(
      String(value ?? defaultValue ?? "").length
    );

    // Unify forwarded refs and internal ref instances
    const setRefs = useCallback(
      (node) => {
        textareaRef.current = node;

        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    // Compute dynamic layout rows based on runtime DOM scroll boundaries
    const resizeTextarea = useCallback(() => {
      if (!autoResize || !textareaRef.current) return;

      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }, [autoResize]);

    useEffect(() => {
      if (value !== undefined) {
        setCharCount(String(value ?? "").length);
      }
      resizeTextarea();
    }, [value, resizeTextarea]);

    const handleChange = (event) => {
      setCharCount(event.target.value.length);

      if (typeof onChange === "function") {
        onChange(event);
      }

      // Defer DOM calculation safely to clear layout paint flashing
      requestAnimationFrame(resizeTextarea);
    };

    return (
      <div className={`space-y-1.5 w-full ${className}`}>
        {/* Label Header Row */}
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

        {/* Textarea Multi-line input control */}
        <textarea
          ref={setRefs}
          id={name}
          name={name}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
          maxLength={maxLength}
          defaultValue={value === undefined ? defaultValue : undefined}
          value={value !== undefined ? value : undefined}
          onChange={handleChange}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${name}-error` : undefined}
          className={`
            flex
            min-h-[120px]
            w-full
            resize-none
            rounded-xl
            border
            bg-white
            dark:bg-slate-950
            px-3.5
            py-3
            text-sm
            font-medium
            text-slate-900
            dark:text-slate-50
            shadow-2xs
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

            ${
              hasError
                ? "border-rose-300 dark:border-rose-900/50 focus-visible:border-rose-500 focus-visible:ring-rose-500/20"
                : "border-slate-200 dark:border-slate-800 focus-visible:border-primary focus-visible:ring-primary/20"
            }

            ${textareaClassName}
          `}
          {...props}
        />

        {/* Sub-Metadata Contextual Row */}
        {(hasError || (showCounter && maxLength)) && (
          <div className="flex items-start justify-between gap-4 pt-0.5">
            {/* Contextual Alert Slot */}
            <div className="flex-1 min-w-0">
              {hasError && (
                <FormError 
                  id={`${name}-error`} 
                  error={error} 
                />
              )}
            </div>

            {/* Character Count Metrics */}
            {showCounter && maxLength && (
              <span className="shrink-0 pt-1 text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 tabular-nums">
                {charCount} / {maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

TextareaField.displayName = "TextareaField";

TextareaField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  placeholder: PropTypes.string,
  error: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  rows: PropTypes.number,
  maxLength: PropTypes.number,
  showCounter: PropTypes.bool,
  autoResize: PropTypes.bool,
  className: PropTypes.string,
  textareaClassName: PropTypes.string,
  onChange: PropTypes.func,
};

export default TextareaField;