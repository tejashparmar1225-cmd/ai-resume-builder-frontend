import PropTypes from "prop-types";
import {
  FileText,
  Sparkles,
  Briefcase,
  TrendingUp,
  Crown,
  CheckCircle,
} from "lucide-react";
import EmptyState from "@/components/common/EmptyState";

const activityConfig = {
  resume_created: { icon: FileText, color: "bg-blue-500" },
  resume_updated: { icon: FileText, color: "bg-indigo-500" },
  ats_improved: { icon: TrendingUp, color: "bg-emerald-500" },
  ai_suggestion: { icon: Sparkles, color: "bg-violet-500" },
  application_submitted: { icon: Briefcase, color: "bg-orange-500" },
  match_found: { icon: CheckCircle, color: "bg-teal-500" },
  subscription_upgraded: { icon: Crown, color: "bg-amber-500" },
};

const ActivityFeed = ({ activities = [] }) => {
  if (!activities.length) {
    return (
      <EmptyState
        title="No Activity Yet"
        description="Your recent resume updates, AI suggestions, and job applications will appear here."
      />
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 p-6 shadow-sm">
      
      {/* Feed Header */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
          Recent Activity
        </h2>
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">
          Track your latest actions and progress.
        </p>
      </div>

      {/* Vertical Timeline Matrix */}
      <div className="space-y-0">
        {activities.map((activity, index) => {
          const config = activityConfig[activity.type] || { icon: FileText, color: "bg-slate-500" };
          const Icon = config.icon;
          const isLast = index === activities.length - 1;

          return (
            <div key={activity.id || index} className="flex gap-4 group">
              {/* Timeline Stem & Indicator */}
              <div className="flex flex-col items-center w-10">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-lg shadow-black/5 ${config.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                {!isLast && (
                  <div className="w-px h-full bg-slate-200 dark:bg-slate-800 my-2" />
                )}
              </div>

              {/* Activity Content Node */}
              <div className="flex-1 pb-8">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {activity.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {activity.description}
                  </p>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-300 dark:text-slate-600 pt-1">
                    {activity.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

ActivityFeed.propTypes = {
  activities: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      type: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      time: PropTypes.string.isRequired,
    })
  ),
};

export default ActivityFeed;