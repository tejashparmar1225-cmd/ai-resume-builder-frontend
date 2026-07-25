import {
  FileText,
  Target,
  AlertTriangle,
  TrendingUp,
  Sparkles,
  Gauge,
  HelpCircle,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ResumeAnalytics = ({
  atsScore = 0,
  completion = 0,
  keywordCoverage = 0,
  suggestions = [],
}) => {
  const normalizeScore = (score) => {
    const value = Number(score || 0);

    if (value < 0) return 0;
    if (value > 100) return 100;

    return value;
  };

  const safeAtsScore = normalizeScore(atsScore);
  const safeCompletion = normalizeScore(completion);
  const safeKeywordCoverage = normalizeScore(keywordCoverage);

  const getTierConfiguration = (score) => {
    if (score >= 85) {
      return {
        label: "Excellent",
        badge:
          "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        bar: "bg-emerald-500 dark:bg-emerald-600",
        text: "text-emerald-600 dark:text-emerald-400",
      };
    }

    if (score >= 70) {
      return {
        label: "Good",
        badge:
          "border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
        bar: "bg-indigo-500 dark:bg-indigo-600",
        text: "text-indigo-600 dark:text-indigo-400",
      };
    }

    if (score >= 50) {
      return {
        label: "Needs Improvement",
        badge:
          "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
        bar: "bg-amber-500 dark:bg-amber-600",
        text: "text-amber-600 dark:text-amber-400",
      };
    }

    return {
      label: "Needs Review",
      badge:
        "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400",
      bar: "bg-rose-500 dark:bg-rose-600",
      text: "text-rose-600 dark:text-rose-400",
    };
  };

  const atsTier = getTierConfiguration(safeAtsScore);
  const completionTier = getTierConfiguration(safeCompletion);
  const keywordTier = getTierConfiguration(safeKeywordCoverage);

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Resume summary */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
        {/* ATS score */}
        <Card className="relative min-h-[132px] overflow-hidden border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-3 pr-12">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                ATS Score
              </p>

              <h3
                className={`text-3xl font-black tracking-tight ${atsTier.text}`}
              >
                {safeAtsScore}%
              </h3>
            </div>

            <Badge
              className={`h-5 w-fit rounded-md border px-2 text-[10px] font-bold shadow-none ${atsTier.badge}`}
            >
              {atsTier.label}
            </Badge>
          </div>

          <div className="absolute right-5 top-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <Target className="h-4 w-4" />
          </div>
        </Card>

        {/* Resume completion */}
        <Card className="relative min-h-[132px] overflow-hidden border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1 pr-12">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Resume Completion
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {safeCompletion}%
            </h3>
          </div>

          <div className="absolute right-5 top-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/20 bg-slate-100 text-slate-500 dark:border-slate-800/20 dark:bg-slate-900 dark:text-slate-400">
            <FileText className="h-4 w-4" />
          </div>
        </Card>

        {/* Keyword coverage */}
        <Card className="relative min-h-[132px] overflow-hidden border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1 pr-12">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Keyword Coverage
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {safeKeywordCoverage}%
            </h3>
          </div>

          <div className="absolute right-5 top-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/20 bg-slate-100 text-slate-500 dark:border-slate-800/20 dark:bg-slate-900 dark:text-slate-400">
            <TrendingUp className="h-4 w-4" />
          </div>
        </Card>

        {/* Suggestions */}
        <Card className="relative min-h-[132px] overflow-hidden border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1 pr-12">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Suggestions
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {suggestions.length}
            </h3>
          </div>

          <div
            className={`absolute right-5 top-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${suggestions.length > 0
                ? "border-amber-500/20 bg-amber-500/10 text-amber-500"
                : "border-slate-200/20 bg-slate-100 text-slate-400 dark:border-slate-800/20 dark:bg-slate-900"
              }`}
          >
            <AlertTriangle className="h-4 w-4" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">
        {/* Resume score details */}
        <Card className="space-y-6 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 lg:col-span-2">
          <div className="space-y-1">
            <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              <Gauge className="h-4 w-4 text-primary" />
              Resume Score Details
            </h4>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Review the main areas that affect your resume quality.
            </p>
          </div>

          <div className="space-y-5 pt-1">
            {/* Resume completion */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">
                  Resume Completion
                </span>

                <span className="font-bold text-slate-900 dark:text-slate-50">
                  {safeCompletion}%
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-900">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${completionTier.bar}`}
                  style={{
                    width: `${safeCompletion}%`,
                  }}
                />
              </div>

              <p className="text-[11px] font-medium leading-normal text-slate-400 dark:text-slate-500">
                Your resume is {safeCompletion}% complete based on the
                sections you have filled.
              </p>
            </div>

            {/* ATS score */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">
                  ATS Score
                </span>

                <span className="font-bold text-slate-900 dark:text-slate-50">
                  {safeAtsScore}%
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-900">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${atsTier.bar}`}
                  style={{
                    width: `${safeAtsScore}%`,
                  }}
                />
              </div>

              <p className="text-[11px] font-medium leading-normal text-slate-400 dark:text-slate-500">
                This score estimates how well your resume follows common
                ATS-friendly formatting and content rules.
              </p>
            </div>

            {/* Keyword coverage */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">
                  Keyword Coverage
                </span>

                <span className="font-bold text-slate-900 dark:text-slate-50">
                  {safeKeywordCoverage}%
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-900">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${keywordTier.bar}`}
                  style={{
                    width: `${safeKeywordCoverage}%`,
                  }}
                />
              </div>

              <p className="text-[11px] font-medium leading-normal text-slate-400 dark:text-slate-500">
                Your resume includes {safeKeywordCoverage}% of the recommended
                keywords for the selected role or target profile.
              </p>
            </div>
          </div>
        </Card>

        {/* Suggested improvements */}
        <Card className="space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 lg:col-span-3">
          <div className="space-y-1">
            <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Suggested Improvements
            </h4>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Simple recommendations to improve your resume.
            </p>
          </div>

          <div className="pt-1">
            {suggestions.length > 0 ? (
              <div className="space-y-2.5">
                {suggestions.map((suggestion, index) => (
                  <div
                    key={`${suggestion}-${index}`}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/40 p-3.5 transition-colors duration-200 hover:border-slate-200/80 dark:border-slate-900 dark:bg-slate-900/10 dark:hover:border-slate-800/80"
                  >
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <AlertTriangle className="h-3 w-3" />
                    </div>

                    <p className="pt-0.5 text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-400">
                      {suggestion}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3 rounded-xl border border-dashed border-slate-200/60 p-10 text-center dark:border-slate-800/60">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900">
                  <HelpCircle className="h-4 w-4" />
                </div>

                <div className="space-y-0.5">
                  <h5 className="text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    No Suggestions Right Now
                  </h5>

                  <p className="mx-auto max-w-xs text-[11px] font-medium text-slate-400 dark:text-slate-500">
                    There are no improvement suggestions available for this
                    resume at the moment.
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ResumeAnalytics;