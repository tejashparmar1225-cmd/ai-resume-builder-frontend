import { useState } from "react";
import PropTypes from "prop-types";
import { ChevronDown, ChevronUp, GripVertical, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

const ResumeSection = ({
  title,
  description,
  children,
  collapsible = true,
  defaultExpanded = true,
  showDragHandle = false,
  showDelete = false,
  showAdd = false,
  onDelete,
  onAdd,
  className = "",
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const hasContent = Boolean(children);

  return (
    <div
      className={`
        rounded-xl border border-slate-200 bg-white shadow-xs 
        dark:border-slate-800 dark:bg-slate-950 transition-all duration-200 
        ${className}
      `}
    >
      {/* Control Header Strip */}
      <div
        className={`
          flex items-center justify-between gap-4 p-5
          ${expanded && hasContent ? "border-b border-slate-200 dark:border-slate-800" : ""}
        `}
      >
        <div className="flex items-center gap-3 min-w-0">
          {showDragHandle && (
            <GripVertical 
              className="h-5 w-5 shrink-0 text-slate-400 dark:text-slate-500 cursor-grab active:cursor-grabbing" 
              aria-hidden="true"
            />
          )}

          <div className="min-w-0">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50 tracking-tight truncate">
              {title}
            </h3>
            
            {description && (
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Workspace Functional Actions Strip */}
        <div className="flex items-center gap-1.5 shrink-0">
          {showAdd && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={onAdd}
              className="h-8 px-3 text-xs font-medium border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300"
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add
            </Button>
          )}

          {showDelete && (
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={onDelete}
              className="h-8 w-8 text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:text-rose-400 dark:hover:bg-rose-950/30 dark:hover:text-rose-300"
              aria-label={`Delete section ${title}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}

          {collapsible && (
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={() => setExpanded(!expanded)}
              className="h-8 w-8 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
              aria-label={expanded ? "Collapse section" : "Expand section"}
              aria-expanded={expanded}
            >
              {expanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Primary Configuration Form Work Area */}
      {expanded && hasContent && (
        <div className="p-5 space-y-5 bg-transparent animate-in fade-in-50 duration-150">
          {children}
        </div>
      )}
    </div>
  );
};

ResumeSection.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  children: PropTypes.node,
  collapsible: PropTypes.bool,
  defaultExpanded: PropTypes.bool,
  showDragHandle: PropTypes.bool,
  showDelete: PropTypes.bool,
  showAdd: PropTypes.bool,
  onDelete: PropTypes.func,
  onAdd: PropTypes.func,
  className: PropTypes.string,
};

export default ResumeSection;