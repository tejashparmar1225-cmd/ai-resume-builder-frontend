import {
  Target,
  TrendingUp,
  Award,
  Briefcase,
  Layers3,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const MatchAnalytics = ({ jobs = [] }) => {
  const totalJobs = jobs.length;

  const averageMatch =
    totalJobs > 0
      ? Math.round(
          jobs.reduce(
            (sum, job) =>
              sum +
              Number(job?.matchScore || 0),
            0
          ) / totalJobs
        )
      : 0;

  const highestMatch =
    totalJobs > 0
      ? Math.max(
          ...jobs.map((job) =>
            Number(job?.matchScore || 0)
          )
        )
      : 0;

  const excellentMatches = jobs.filter(
    (job) =>
      Number(job?.matchScore || 0) >= 85
  ).length;

  const goodMatches = jobs.filter((job) => {
    const score = Number(
      job?.matchScore || 0
    );

    return score >= 70 && score < 85;
  }).length;

  const lowMatches = jobs.filter(
    (job) =>
      Number(job?.matchScore || 0) < 70
  ).length;

  const topJobs = [...jobs]
    .sort(
      (a, b) =>
        Number(b?.matchScore || 0) -
        Number(a?.matchScore || 0)
    )
    .slice(0, 5);

  const getScoreTierProperties = (
    score
  ) => {
    if (score >= 85) {
      return {
        badge:
          "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        text:
          "text-emerald-600 dark:text-emerald-400",
      };
    }

    if (score >= 70) {
      return {
        badge:
          "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
        text:
          "text-amber-600 dark:text-amber-400",
      };
    }

    return {
      badge:
        "border-slate-200/40 bg-slate-100 text-slate-500 dark:border-slate-800/40 dark:bg-slate-900 dark:text-slate-400",
      text:
        "text-slate-500 dark:text-slate-400",
    };
  };

  const avgTier =
    getScoreTierProperties(
      averageMatch
    );

  if (totalJobs === 0) {
    return (
      <Card className="space-y-4 border-slate-200/60 bg-white p-12 text-center dark:border-slate-800/60 dark:bg-slate-950">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900">
          <Layers3 className="h-5 w-5" />
        </div>

        <div className="space-y-1">
          <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
            No Job Match Data Yet
          </h4>

          <p className="mx-auto max-w-xs text-xs font-medium leading-normal text-slate-500 dark:text-slate-400">
            Your job match statistics
            will appear here after you
            compare your resume with job
            listings.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Match summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Average match */}
        <Card className="flex items-center justify-between gap-4 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Average Match
            </p>

            <h3
              className={`text-3xl font-black tracking-tight ${avgTier.text}`}
            >
              {averageMatch}%
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <Target className="h-5 w-5" />
          </div>
        </Card>

        {/* Highest match */}
        <Card className="flex items-center justify-between gap-4 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Highest Match
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {highestMatch}%
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
            <Award className="h-5 w-5" />
          </div>
        </Card>

        {/* Strong matches */}
        <Card className="flex items-center justify-between gap-4 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Strong Matches
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {excellentMatches}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500">
            <TrendingUp className="h-5 w-5" />
          </div>
        </Card>

        {/* Jobs compared */}
        <Card className="flex items-center justify-between gap-4 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Jobs Compared
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {totalJobs}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200/20 bg-slate-100 text-slate-500 dark:border-slate-800/20 dark:bg-slate-900 dark:text-slate-400">
            <Briefcase className="h-5 w-5" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">
        {/* Match score breakdown */}
        <Card className="space-y-5 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 lg:col-span-2">
          <div className="space-y-1">
            <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              <Layers3 className="h-4 w-4 text-primary" />
              Match Score Breakdown
            </h4>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              See how the compared jobs
              are grouped by match score.
            </p>
          </div>

          <div className="space-y-4 pt-1">
            {/* Strong matches */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">
                  Strong Match (85%+)
                </span>

                <span className="font-bold text-slate-900 dark:text-slate-50">
                  {excellentMatches}{" "}
                  <span className="text-[10px] font-normal text-slate-400">
                    jobs
                  </span>
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-900">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all dark:bg-emerald-600"
                  style={{
                    width: `${
                      totalJobs
                        ? (excellentMatches /
                            totalJobs) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Good matches */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">
                  Good Match (70%–84%)
                </span>

                <span className="font-bold text-slate-900 dark:text-slate-50">
                  {goodMatches}{" "}
                  <span className="text-[10px] font-normal text-slate-400">
                    jobs
                  </span>
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-900">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all dark:bg-amber-600"
                  style={{
                    width: `${
                      totalJobs
                        ? (goodMatches /
                            totalJobs) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Lower matches */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 dark:text-slate-300">
                  Lower Match (Below 70%)
                </span>

                <span className="font-bold text-slate-900 dark:text-slate-50">
                  {lowMatches}{" "}
                  <span className="text-[10px] font-normal text-slate-400">
                    jobs
                  </span>
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-900">
                <div
                  className="h-full rounded-full bg-slate-400 transition-all dark:bg-slate-600"
                  style={{
                    width: `${
                      totalJobs
                        ? (lowMatches /
                            totalJobs) *
                          100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Top job matches */}
        <Card className="space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 lg:col-span-3">
          <div className="space-y-1">
            <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              <Award className="h-4 w-4 text-amber-500" />
              Top Job Matches
            </h4>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              The five jobs with the
              highest calculated match
              scores.
            </p>
          </div>

          <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-100 dark:divide-slate-900 dark:border-slate-900">
            {topJobs.map(
              (job, index) => {
                const matchScore =
                  Number(
                    job?.matchScore || 0
                  );

                const tier =
                  getScoreTierProperties(
                    matchScore
                  );

                return (
                  <div
                    key={
                      job?._id ||
                      job?.id ||
                      index
                    }
                    className="flex items-center justify-between gap-4 bg-white p-3.5 transition-colors hover:bg-slate-50/50 dark:bg-slate-950 dark:hover:bg-slate-900/30"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <h5 className="truncate text-xs font-bold tracking-tight text-slate-800 dark:text-slate-200 sm:text-sm">
                        {job?.title ||
                          "Untitled Job"}
                      </h5>

                      <p className="truncate text-[11px] font-medium text-slate-400 dark:text-slate-500 sm:text-xs">
                        {job?.company ||
                          "Company not provided"}
                      </p>
                    </div>

                    <Badge
                      className={`h-6 rounded-md border px-2 text-[11px] font-bold shadow-none ${tier.badge}`}
                    >
                      {matchScore}% Match
                    </Badge>
                  </div>
                );
              }
            )}
          </div>
        </Card>
      </div>

      {/* Match insights */}
      <Card className="space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
        <div className="space-y-1">
          <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <Sparkles className="h-4 w-4 text-primary" />
            Match Insights
          </h4>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            A summary based on your
            current job match scores.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 pt-1 md:grid-cols-3">
          <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/30 p-4 dark:border-slate-900 dark:bg-slate-900/5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />

            <div className="text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-400">
              Your average match score
              across the compared jobs is{" "}
              <strong className="font-bold text-slate-800 dark:text-slate-200">
                {averageMatch}%
              </strong>
              .
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/30 p-4 dark:border-slate-900 dark:bg-slate-900/5">
            <Sparkles className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />

            <div className="text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-400">
              You currently have{" "}
              <strong className="font-bold text-slate-800 dark:text-slate-200">
                {excellentMatches}
              </strong>{" "}
              job
              {excellentMatches === 1
                ? ""
                : "s"}{" "}
              with a match score of 85%
              or higher.
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/30 p-4 dark:border-slate-900 dark:bg-slate-900/5">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />

            <div className="text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-400">
              Review the missing skills
              and keywords for lower-match
              jobs before updating your
              resume.
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MatchAnalytics;