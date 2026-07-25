import PropTypes from "prop-types";
import {
  Bell,
  Briefcase,
  Sparkles,
  CreditCard,
  AlertTriangle,
  Trash2,
} from "lucide-react";

// Categorized theme maps for granular visual separation across notification sources
const TYPE_CONFIGS = {
  job: {
    icon: Briefcase,
    styles: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/40",
  },
  ai: {
    icon: Sparkles,
    styles: "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-950/40",
  },
  payment: {
    icon: CreditCard,
    styles: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/40",
  },
  warning: {
    icon: AlertTriangle,
    styles: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/40",
  },
  default: {
    icon: Bell,
    styles: "text-slate-600 bg-slate-50 dark:text-slate-400 dark:bg-slate-900/40",
  },
};

const formatTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return ""; // Defensive catch against invalid date configurations

  const now = new Date();
  const diff = Math.floor((now - date) / 1000);

  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;

  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

const NotificationItem = ({ notification, onClick, onDelete }) => {
  const config = TYPE_CONFIGS[notification?.type] || TYPE_CONFIGS.default;
  const IconComponent = config.icon;

  return (
    <div
      className={`group relative flex items-start gap-3 border-b border-slate-100 p-4 transition-colors duration-150 dark:border-slate-900 ${
        !notification?.read
          ? "bg-primary/5 hover:bg-primary/[0.08]"
          : "bg-white hover:bg-slate-50 dark:bg-slate-950 dark:hover:bg-slate-900/40"
      }`}
    >
      {/* Primary Row Interactive Node Trigger */}
      <button
        type="button"
        onClick={() => onClick?.(notification)}
        className="absolute inset-0 w-full h-full cursor-pointer opacity-0 z-10 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:bg-primary/[0.02]"
        aria-label={`View notification: ${notification?.title || "Untitled"}`}
      />

      {/* Styled Icon Wrapper Node */}
      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-102 ${config.styles}`}>
        <IconComponent className="h-4 w-4" strokeWidth={2.2} />
      </div>

      {/* Main Copy Context Area */}
      <div className="flex-1 min-w-0 space-y-1 z-20 pointer-events-none">
        <div className="flex items-center justify-between gap-2">
          <h4
            className={`text-sm tracking-tight truncate pr-4 text-slate-900 dark:text-slate-50 ${
              !notification?.read ? "font-bold" : "font-semibold"
            }`}
          >
            {notification?.title || "Notification"}
          </h4>

          {!notification?.read && (
            <span
              className="h-2 w-2 rounded-full bg-blue-500 shrink-0 project-pulse"
              aria-hidden="true"
            />
          )}
        </div>

        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {notification?.message}
        </p>

        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
          {formatTime(notification?.createdAt)}
        </p>
      </div>

      {/* Row Context Deletion Controller */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDelete?.(notification?.id);
        }}
        aria-label={`Delete notification element: ${notification?.title || "Untitled"}`}
        className="relative z-30 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-slate-900 dark:hover:text-rose-400 transition-colors cursor-pointer sm:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/20"
      >
        <Trash2 className="h-4 w-4" strokeWidth={2.2} />
      </button>
    </div>
  );
};

NotificationItem.propTypes = {
  notification: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    type: PropTypes.oneOf(["job", "ai", "payment", "warning", "default"]),
    title: PropTypes.string,
    message: PropTypes.string,
    read: PropTypes.bool,
    createdAt: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func,
  onDelete: PropTypes.func,
};

export default NotificationItem;