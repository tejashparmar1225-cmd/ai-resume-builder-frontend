import PropTypes from "prop-types";
import { TrendingUp, TrendingDown } from "lucide-react";
import clsx from "clsx";

const AnalyticsCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  description,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="animate-pulse rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 shadow-sm">
        <div className="h-4 w-24 bg-slate-100 dark:bg-slate-900 rounded-md mb-4" />
        <div className="h-8 w-32 bg-slate-100 dark:bg-slate-900 rounded-md mb-3" />
        <div className="h-3 w-40 bg-slate-100 dark:bg-slate-900 rounded-md" />
      </div>
    );
  }

  const isPositive = trend === "up";

  return (
    <div className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700">
      
      {/* Header Section */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {title}
          </p>
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
            {value}
          </h3>
        </div>

        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 group-hover:scale-105 transition-transform">
            <Icon className="h-5 w-5 stroke-[2]" />
          </div>
        )}
      </div>

      {/* Footer Section */}
      <div className="mt-6 flex flex-col gap-3">
        {trend && (
          <div
            className={clsx(
              "inline-flex items-center gap-1.5 w-fit rounded-lg px-2 py-1 text-[11px] font-bold",
              isPositive
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400"
                : "bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400"
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {trendValue}
          </div>
        )}

        {description && (
          <p className="text-xs font-medium text-slate-400 dark:text-slate-500 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

AnalyticsCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.elementType,
  trend: PropTypes.oneOf(["up", "down"]),
  trendValue: PropTypes.string,
  description: PropTypes.string,
  loading: PropTypes.bool,
};

export default AnalyticsCard;