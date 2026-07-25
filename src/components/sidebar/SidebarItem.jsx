import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";

const SidebarItem = ({
  icon: Icon,
  label,
  href,
  badge,
  collapsed = false,
  onClick,
}) => {
  return (
    <NavLink
      to={href}
      onClick={onClick}
      end={href === "/dashboard"}
      aria-label={collapsed ? label : undefined}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
          isActive
            ? "bg-primary text-white shadow-sm shadow-primary/20 dark:shadow-none"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-50"
        } ${collapsed ? "justify-center px-0" : ""}`
      }
    >
      {/* Icon Node */}
      <Icon
        className={`h-5 w-5 shrink-0 transition-colors duration-200 ${
          // We don't need group-hover logic here because the parent hover handles the state
          "stroke-[2.2]"
        }`}
      />

      {/* Label and Badge Container (Only rendered when not collapsed) */}
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{label}</span>

          {badge && (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                // Automatically invert badge colors if parent is active
                "bg-white/20 text-white" 
              }`}
            >
              {badge}
            </span>
          )}
        </>
      )}

      {/* Tooltip hint for collapsed mode (Optional enhancement) */}
      {collapsed && (
        <span className="absolute left-14 hidden w-max rounded-md bg-slate-900 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:block group-hover:opacity-100 z-50">
          {label}
        </span>
      )}
    </NavLink>
  );
};

SidebarItem.propTypes = {
  icon: PropTypes.elementType.isRequired,
  label: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  badge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  collapsed: PropTypes.bool,
  onClick: PropTypes.func,
};

export default SidebarItem;