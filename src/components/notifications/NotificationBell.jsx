import { useState, useMemo, useId } from "react";
import PropTypes from "prop-types";
import { Bell } from "lucide-react";

import NotificationList from "./NotificationList";

const NotificationBell = ({ notifications = [] }) => {
  const dropdownId = useId();
  const [open, setOpen] = useState(false);

  // Memoize data calculations to guard against runtime parent array sweeps
  const unreadCount = useMemo(() => {
    return (notifications || []).filter((item) => item && !item.read).length;
  }, [notifications]);

  return (
    <div className="relative inline-block">
      {/* Interactive Trigger Node */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={open ? dropdownId : undefined}
        aria-label={`Open notifications menu, ${unreadCount} unread items`}
        className="relative p-2 rounded-xl text-slate-600 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 cursor-pointer group"
      >
        <Bell className="h-5 w-5 transition-transform duration-200 group-hover:rotate-6" strokeWidth={2.2} />

        {/* Floating Context Pill Indicator */}
        {unreadCount > 0 && (
          <span 
            aria-live="polite"
            className="absolute top-1 right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-black text-white ring-2 ring-white dark:ring-slate-950 tabular-nums select-none"
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* Floating Panel Overlay Content */}
      {open && (
        <>
          {/* Clickaway backdrop block for closing safely */}
          <div 
            className="fixed inset-0 z-40 bg-transparent" 
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          
          <div
            id={dropdownId}
            role="region"
            aria-label="Unread alerts display context"
            className="absolute right-0 mt-2 z-50 w-80 sm:w-96 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white shadow-xl animate-in fade-in-50 slide-in-from-top-1 dark:border-slate-800 dark:bg-slate-950"
          >
            <NotificationList
              notifications={notifications}
              onClose={() => setOpen(false)}
            />
          </div>
        </>
      )}
    </div>
  );
};

NotificationBell.propTypes = {
  notifications: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      read: PropTypes.bool,
    })
  ),
};

export default NotificationBell;