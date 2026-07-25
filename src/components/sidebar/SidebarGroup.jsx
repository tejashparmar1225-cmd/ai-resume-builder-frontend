import { useState, useId } from "react";
import PropTypes from "prop-types";
import { ChevronDown } from "lucide-react";

import SidebarItem from "./SidebarItem";

const SidebarGroup = ({
  title,
  icon: Icon,
  items = [],
  collapsed = false,
  defaultOpen = true,
  onItemClick,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  // Guard clause against processing or layout generation for completely empty collections
  if (!items || items.length === 0) {
    return null;
  }

  // Collapsed State layout flow template mapping
  if (collapsed) {
    return (
      <div className="space-y-1">
        {items.map((item) => (
          <SidebarItem
            key={`collapsed-group-item-${item.href}`}
            {...item}
            collapsed
            onClick={onItemClick}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {/* Dynamic Accordion Group Interactive Controller Node */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-xs font-bold text-slate-400 dark:text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-900/50 dark:hover:text-slate-300 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 group"
      >
        <div className="flex items-center gap-2">
          {Icon && (
            <Icon 
              className="h-3.5 w-3.5 text-slate-400/80 group-hover:text-slate-600 dark:text-slate-500/80 dark:group-hover:text-slate-400 transition-colors" 
              strokeWidth={2.2} 
            />
          )}
          <span className="tracking-wide uppercase text-[11px]">{title}</span>
        </div>

        <ChevronDown
          className={`h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          strokeWidth={2.5}
        />
      </button>

      {/* Accordion Context Item Grid Node */}
      {isOpen && (
        <div 
          id={contentId}
          className="ml-4 space-y-1 border-l border-slate-100 pl-3 dark:border-slate-900 animate-in fade-in-40 slide-in-from-top-1 duration-150"
        >
          {items.map((item) => (
            <SidebarItem
              key={`expanded-group-item-${item.href}`}
              {...item}
              onClick={onItemClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

SidebarGroup.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.elementType,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      icon: PropTypes.elementType,
      badge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    })
  ),
  collapsed: PropTypes.bool,
  defaultOpen: PropTypes.bool,
  onItemClick: PropTypes.func,
};

export default SidebarGroup;