import { useMemo } from "react";
import PropTypes from "prop-types";
import { X, BellOff } from "lucide-react";
import NotificationItem from "./NotificationItem";
import { Button } from "@/components/ui/button";

const NotificationList = ({
  notifications = [],
  onNotificationClick,
  onDeleteNotification,
  onMarkAllRead,
  onDeleteAll,
  onClose,
}) => {
  // Memoize state arrays to avoid repeating filters across child item updates
  const unreadCount = useMemo(() => {
    return notifications.filter((item) => item && !item.read).length;
  }, [notifications]);

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden dark:border-slate-800 dark:bg-slate-950 transition-colors duration-200">
      
      {/* Container Header Section */}
      <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-900">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            Notifications
          </h3>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-0.5" aria-live="polite">
            {unreadCount} unread clear {unreadCount === 1 ? "alert" : "alerts"}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Collapse notification list window overlay"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-900 dark:hover:text-slate-300 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>

      {/* Global Quick Action Control Node Bar */}
      {notifications.length > 0 && (
        <div className="flex items-center gap-2 p-2.5 bg-slate-50/50 dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-900">
          <Button
            size="sm"
            variant="outline"
            onClick={onMarkAllRead}
            className="h-8 rounded-lg text-xs font-bold px-3 border-slate-200 text-slate-700 hover:bg-white dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-950 shadow-none cursor-pointer"
          >
            Mark All Read
          </Button>

          <Button
            size="sm"
            variant="destructive"
            onClick={onDeleteAll}
            className="h-8 rounded-lg text-xs font-bold px-3 bg-rose-500 text-white hover:bg-rose-600 dark:bg-rose-950/40 dark:text-rose-400 dark:hover:bg-rose-950/60 shadow-none border-none cursor-pointer"
          >
            Clear List
          </Button>
        </div>
      )}

      {/* Scrollable Context Panel Window */}
      <div className="max-h-[450px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-900 scroll-smooth">
        {notifications.length > 0 ? (
          notifications.map((item) => (
            <NotificationItem
              key={`list-item-${item.id}`}
              notification={item}
              onClick={onNotificationClick}
              onDelete={onDeleteNotification}
            />
          ))
        ) : (
          /* Empty List Placeholder Graphic */
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center select-none animate-in fade-in-40 duration-200">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-400 dark:bg-slate-900 dark:text-slate-600 mb-3">
              <BellOff className="h-5 w-5" strokeWidth={2.2} />
            </div>

            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight">
              Inbox is Empty
            </h4>
            
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 max-w-[200px] mt-1.5 leading-relaxed">
              You are completely caught up with your network updates.
            </p>
          </div>
        )}
      </div>

    </div>
  );
};

NotificationList.propTypes = {
  notifications: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      read: PropTypes.bool,
    })
  ),
  onNotificationClick: PropTypes.func,
  onDeleteNotification: PropTypes.func,
  onMarkAllRead: PropTypes.func,
  onDeleteAll: PropTypes.func,
  onClose: PropTypes.func.isRequired,
};

export default NotificationList;