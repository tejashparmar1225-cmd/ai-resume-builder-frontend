import * as React from "react";
import PropTypes from "prop-types";
import { cn } from "@/utils/helpers";

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-2xl border border-slate-200/80 bg-white text-slate-950 shadow-xs dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-xs font-medium text-slate-400 dark:text-slate-500", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0 border-slate-100 dark:border-slate-900", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

// Runtime PropType Validation Setup
const propTypesShape = { className: PropTypes.string };
Card.propTypes = propTypesShape;
CardHeader.propTypes = propTypesShape;
CardTitle.propTypes = propTypesShape;
CardDescription.propTypes = propTypesShape;
CardContent.propTypes = propTypesShape;
CardFooter.propTypes = propTypesShape;

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };