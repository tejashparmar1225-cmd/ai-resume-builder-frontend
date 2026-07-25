import * as React from "react";
import PropTypes from "prop-types";
import { cn } from "@/utils/helpers";

/* ==========================
   TABLE WRAPPER & CORE
========================== */
const Table = React.forwardRef(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-auto rounded-xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm border-collapse text-slate-950 dark:text-slate-50", className)}
      {...props}
    />
  </div>
));
Table.displayName = "Table";

/* ==========================
   HEADER SECTION (THEAD)
========================== */
const TableHeader = React.forwardRef(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    className={cn("bg-slate-50/70 border-b border-slate-200 dark:bg-slate-900/40 dark:border-slate-800 [&_tr]:border-b-0", className)}
    {...props}
  />
));
TableHeader.displayName = "TableHeader";

/* ==========================
   BODY SECTION (TBODY)
========================== */
const TableBody = React.forwardRef(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
));
TableBody.displayName = "TableBody";

/* ==========================
   FOOTER SECTION (TFOOT)
========================== */
const TableFooter = React.forwardRef(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "border-t border-slate-200 bg-slate-50/50 font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900/30 dark:text-slate-50",
      className
    )}
    {...props}
  />
));
TableFooter.displayName = "TableFooter";

/* ==========================
   ROW GRID (TR)
========================== */
const TableRow = React.forwardRef(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b border-slate-200/60 transition-colors duration-150 hover:bg-slate-50/60 data-[state=selected]:bg-slate-100 dark:border-slate-800/60 dark:hover:bg-slate-900/40 dark:data-[state=selected]:bg-slate-900",
      className
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

/* ==========================
   COLUMN HEADER CELL (TH)
========================== */
const TableHead = React.forwardRef(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-10 px-4 text-left align-middle text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
));
TableHead.displayName = "TableHead";

/* ==========================
   STANDARD BODY CELL (TD)
========================== */
const TableCell = React.forwardRef(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn(
      "p-4 align-middle font-semibold text-slate-700 dark:text-slate-300 [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
));
TableCell.displayName = "TableCell";

/* ==========================
   CAPTION
========================== */
const TableCaption = React.forwardRef(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-xs font-medium text-slate-400 dark:text-slate-500 select-none", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";

/* ==========================
   PROP TYPES VALIDATION
========================== */
const genericShape = { className: PropTypes.string };
Table.propTypes = genericShape;
TableHeader.propTypes = genericShape;
TableBody.propTypes = genericShape;
TableFooter.propTypes = genericShape;
TableRow.propTypes = genericShape;
TableHead.propTypes = genericShape;
TableCell.propTypes = genericShape;
TableCaption.propTypes = genericShape;

/* ==========================
   EXPORTS
========================== */
export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};