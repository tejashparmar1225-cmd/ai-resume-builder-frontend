import {
  Sparkles,
  Crown,
  Zap,
  Activity,
  Gauge,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const AIUsageStats = ({
  used = 0,
  limit = 100,
  plan = "Free",
  onUpgrade,
}) => {
  const safeUsed = Math.max(Number(used || 0), 0);
  const safeLimit = Math.max(Number(limit || 0), 0);

  const remaining = Math.max(safeLimit - safeUsed, 0);

  const percentage =
    safeLimit > 0
      ? Math.min((safeUsed / safeLimit) * 100, 100)
      : 0;

  const currentPlan = String(plan || "Free");
  const isPremium = currentPlan.toLowerCase() !== "free";

  const isNearLimit = percentage >= 85;

  const progressColorClass = isNearLimit
    ? "bg-amber-500 dark:bg-amber-600"
    : "bg-primary";

  return (
    <Card className="space-y-6 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 dark:border-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Usage
          </h3>

          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            Track how many AI credits you have used this month.
          </p>
        </div>

        {/* Plan badge */}
        <div className="flex items-center self-start sm:self-center">
          <div
            className={`
              flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider
              ${
                isPremium
                  ? "border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  : "border border-slate-200/40 bg-slate-100 text-slate-600 dark:border-slate-800/40 dark:bg-slate-900 dark:text-slate-400"
              }
            `}
          >
            {isPremium ? (
              <Crown className="h-3.5 w-3.5" />
            ) : (
              <Zap className="h-3.5 w-3.5" />
            )}

            {currentPlan} Plan
          </div>
        </div>
      </div>

      {/* Usage summary */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
        {/* Used credits */}
        <div className="relative min-h-[118px] overflow-hidden rounded-xl border border-slate-100 bg-slate-50/30 p-4 dark:border-slate-900 dark:bg-slate-900/10">
          <div className="space-y-2 pr-12">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Used Credits
            </span>

            <div className="flex items-baseline gap-1">
              <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-50">
                {safeUsed}
              </h4>

              <span className="text-[10px] font-bold text-slate-400">
                used
              </span>
            </div>
          </div>

          <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/40 bg-white text-slate-400 dark:border-slate-800/40 dark:bg-slate-950 dark:text-slate-500">
            <Activity className="h-4 w-4" />
          </div>
        </div>

        {/* Remaining credits */}
        <div className="relative min-h-[118px] overflow-hidden rounded-xl border border-slate-100 bg-slate-50/30 p-4 dark:border-slate-900 dark:bg-slate-900/10">
          <div className="space-y-2 pr-12">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Remaining Credits
            </span>

            <div className="flex items-baseline gap-1">
              <h4
                className={`text-2xl font-black tracking-tight ${
                  isNearLimit && remaining > 0
                    ? "text-amber-500"
                    : "text-slate-900 dark:text-slate-50"
                }`}
              >
                {remaining}
              </h4>

              <span className="text-[10px] font-bold text-slate-400">
                left
              </span>
            </div>
          </div>

          <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/40 bg-white text-slate-400 dark:border-slate-800/40 dark:bg-slate-950 dark:text-slate-500">
            <Gauge className="h-4 w-4" />
          </div>
        </div>

        {/* Monthly limit */}
        <div className="relative min-h-[118px] overflow-hidden rounded-xl border border-slate-100 bg-slate-50/30 p-4 dark:border-slate-900 dark:bg-slate-900/10">
          <div className="space-y-2 pr-12">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Monthly Limit
            </span>

            <div className="flex items-baseline gap-1">
              <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-50">
                {safeLimit}
              </h4>

              <span className="text-[10px] font-bold text-slate-400">
                credits
              </span>
            </div>
          </div>

          <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/40 bg-white text-slate-400 dark:border-slate-800/40 dark:bg-slate-950 dark:text-slate-500">
            <TrendingUp className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Monthly usage progress */}
      <div className="space-y-2 rounded-xl border border-slate-100/80 bg-slate-50/20 p-4 dark:border-slate-900/80 dark:bg-slate-900/5">
        <div className="flex items-center justify-between text-xs font-semibold tracking-tight sm:text-sm">
          <span className="text-slate-700 dark:text-slate-300">
            Monthly Usage
          </span>

          <span className="font-bold text-slate-900 dark:text-slate-50">
            {percentage.toFixed(0)}%
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full border border-slate-200/20 bg-slate-100 dark:border-slate-800/20 dark:bg-slate-900">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${progressColorClass}`}
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>

        <p className="pt-1 text-[11px] font-medium leading-normal text-slate-400 dark:text-slate-500 sm:text-xs">
          {remaining > 0 ? (
            <>
              You have{" "}
              <strong className="font-bold text-slate-600 dark:text-slate-400">
                {remaining}
              </strong>{" "}
              AI credits remaining for this month.
            </>
          ) : (
            <span className="font-semibold text-amber-500">
              You have used all AI credits for this month. Upgrade your plan to
              continue using AI features.
            </span>
          )}
        </p>
      </div>

      {/* Upgrade prompt */}
      {!isPremium && (
        <div className="rounded-xl border border-amber-500/10 bg-gradient-to-r from-amber-500/[0.03] to-primary/[0.02] p-5 dark:border-amber-500/5 dark:from-amber-500/[0.01] dark:to-primary/[0.01]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl space-y-1">
              <h4 className="flex items-center gap-1.5 text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
                <Crown className="h-4 w-4 text-amber-500" />
                Get More AI Credits
              </h4>

              <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                Upgrade your plan to use more AI resume rewrites, keyword
                suggestions, cover letters, and job matching features.
              </p>
            </div>

            <div className="flex-shrink-0">
              <Button
                onClick={onUpgrade}
                className="h-9 w-full bg-amber-500 px-4 text-xs font-bold tracking-wide text-white shadow-sm transition-all hover:bg-amber-600 active:scale-95 dark:bg-amber-600 dark:hover:bg-amber-700 sm:w-auto"
              >
                Upgrade Plan
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default AIUsageStats;