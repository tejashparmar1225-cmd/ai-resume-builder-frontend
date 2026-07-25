import * as React from "react";
import PropTypes from "prop-types";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/utils/helpers";

/* ==========================
   ROOT COMPONENT
========================== */
const Tabs = TabsPrimitive.Root;

/* ==========================
   LIST CONTAINER
========================== */
const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-11 items-center justify-center rounded-xl bg-slate-100 p-1 text-slate-500 dark:bg-slate-900 dark:text-slate-400",
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

/* ==========================
   TAB TRIGGER BUTTON
========================== */
const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-bold tracking-tight transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-slate-300 dark:focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-40 data-[state=active]:bg-white data-[state=active]:text-slate-950 data-[state=active]:shadow-xs dark:data-[state=active]:bg-slate-950 dark:data-[state=active]:text-slate-50 active:scale-[0.98] data-[state=active]:active:scale-100 cursor-pointer select-none",
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

/* ==========================
   PANEL CONTENT
========================== */
const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4 outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-slate-300 dark:focus-visible:ring-offset-slate-950 rounded-xl",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

/* ==========================
   PROP TYPES VALIDATION
========================== */
const genericShape = { className: PropTypes.string };
TabsList.propTypes = genericShape;
TabsTrigger.propTypes = genericShape;
TabsContent.propTypes = genericShape;

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
};