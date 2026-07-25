import * as AvatarPrimitive from "@radix-ui/react-avatar";
import PropTypes from "prop-types";

export function Avatar({ className, ...props }) {
  return (
    <AvatarPrimitive.Root
      className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-100 dark:border-slate-800 ${className || ""}`}
      {...props}
    />
  );
}

export function AvatarImage({ className, ...props }) {
  return (
    <AvatarPrimitive.Image
      className={`aspect-square h-full w-full object-cover ${className || ""}`}
      {...props}
    />
  );
}

export function AvatarFallback({ className, ...props }) {
  return (
    <AvatarPrimitive.Fallback
      className={`flex h-full w-full items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400 ${className || ""}`}
      {...props}
    />
  );
}

// PropTypes for documentation and runtime checks
Avatar.propTypes = { className: PropTypes.string };
AvatarImage.propTypes = { className: PropTypes.string };
AvatarFallback.propTypes = { className: PropTypes.string };