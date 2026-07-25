import PropTypes from "prop-types";
import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import FormError from "./FormError";

const SelectField = ({
  label,
  name,
  value = "",
  onValueChange,
  options = [],
  placeholder = "Select an option",
  error,
  required = false,
  disabled = false,
  className = "",
}) => {
  const hasError = !!error;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {/* Label section tracking consistent with layout guidelines */}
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

      <Select.Root
        value={value || undefined}
        onValueChange={onValueChange}
        disabled={disabled}
      >
        <Select.Trigger
          id={name}
          type="button"
          aria-invalid={hasError}
          className={`
            flex
            h-11
            w-full
            items-center
            justify-between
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
            shadow-2xs
            transition-all
            duration-200
            focus:outline-none
            focus:ring-2
            disabled:cursor-not-allowed
            disabled:bg-slate-50/70
            dark:disabled:bg-slate-900/40
            disabled:text-slate-400
            dark:disabled:text-slate-500
            disabled:opacity-70
            
            ${
              hasError
                ? "border-rose-300 dark:border-rose-900/50 focus:border-rose-500 focus:ring-rose-500/20"
                : "border-slate-200 dark:border-slate-800 focus:border-primary focus:ring-primary/20"
            }
          `}
        >
          <Select.Value placeholder={placeholder} />
          <Select.Icon asChild>
            <ChevronDown className="h-4 w-4 text-slate-400 dark:text-slate-500 transition-transform duration-200" strokeWidth={2} />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            position="popper"
            side="bottom"
            align="start"
            sideOffset={6}
            className="
              z-[99999]
              max-h-60
              w-[var(--radix-select-trigger-width)]
              overflow-hidden
              rounded-xl
              border
              border-slate-200
              dark:border-slate-800
              bg-white
              dark:bg-slate-950
              text-slate-900
              dark:text-slate-50
              shadow-xl
              animate-in
              fade-in-50
              zoom-in-95
              duration-100
            "
          >
            <Select.ScrollUpButton className="flex items-center justify-center py-1.5 text-slate-400 dark:text-slate-500">
              <ChevronUp className="h-4 w-4" strokeWidth={2} />
            </Select.ScrollUpButton>

            <Select.Viewport className="p-1.5">
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="
                    relative
                    flex
                    cursor-pointer
                    select-none
                    items-center
                    rounded-lg
                    py-2
                    pl-9
                    pr-3
                    text-sm
                    font-medium
                    text-slate-700
                    dark:text-slate-300
                    outline-none
                    transition-colors
                    data-[disabled]:pointer-events-none
                    data-[disabled]:opacity-40
                    data-[highlighted]:bg-slate-100
                    dark:data-[highlighted]:bg-slate-900
                    data-[highlighted]:text-slate-900
                    dark:data-[highlighted]:text-slate-50
                  "
                >
                  <Select.ItemIndicator className="absolute left-3 flex items-center justify-center text-primary dark:text-slate-200">
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                  </Select.ItemIndicator>

                  <Select.ItemText>{option.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>

            <Select.ScrollDownButton className="flex items-center justify-center py-1.5 text-slate-400 dark:text-slate-500">
              <ChevronDown className="h-4 w-4" strokeWidth={2} />
            </Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>

      {/* Dynamic Error Messaging Output */}
      {hasError && (
        <FormError 
          id={`${name}-error`}
          error={error} 
          className="mt-1.5" 
        />
      )}
    </div>
  );
};

SelectField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  value: PropTypes.string,
  onValueChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  error: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  className: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    })
  ),
};

export default SelectField;