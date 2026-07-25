import { cva } from "class-variance-authority";
import PropTypes from "prop-types";
import { cn } from "@/utils/helpers";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 select-none",
  {
    variants: {
      variant: {
        default:
          "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-transparent",
        
        success:
          "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-transparent",
        
        warning:
          "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-transparent",
        
        destructive:
          "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-transparent",
        
        outline:
          "border border-slate-200 text-slate-700 bg-transparent dark:border-slate-800 dark:text-slate-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return (
    <div
      role="status"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

Badge.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf(["default", "success", "warning", "destructive", "outline"]),
};

export { badgeVariants };