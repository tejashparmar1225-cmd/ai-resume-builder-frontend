import * as React from "react";
import PropTypes from "prop-types";
import { cn } from "@/utils/helpers";

const Input = React.forwardRef(({ className, type = "text", ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 shadow-xs transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:outline-none focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:focus-visible:border-blue-500 dark:focus-visible:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-40",
        // System File Uploader sub-element matching style rules
        "file:border-0 file:bg-transparent file:text-sm file:font-bold file:text-slate-700 dark:file:text-slate-300 file:cursor-pointer",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Input.displayName = "Input";

Input.propTypes = {
  className: PropTypes.string,
  type: PropTypes.string,
};

export { Input };