import { useMemo } from "react";
import PropTypes from "prop-types";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const MatchScore = ({ score = 0 }) => {
  const sanitizedScore = useMemo(
    () =>
      Math.min(
        Math.max(Number(score) || 0, 0),
        100
      ),
    [score]
  );

  const configuration = useMemo(() => {
    if (sanitizedScore >= 85) {
      return {
        label: "Excellent Match",
        ringColor:
          "text-emerald-500 dark:text-emerald-400",
        badgeStyle:
          "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50",
      };
    }

    if (sanitizedScore >= 70) {
      return {
        label: "Good Match",
        ringColor:
          "text-sky-500 dark:text-sky-400",
        badgeStyle:
          "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-900/50",
      };
    }

    if (sanitizedScore >= 50) {
      return {
        label: "Fair Match",
        ringColor:
          "text-amber-500 dark:text-amber-400",
        badgeStyle:
          "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50",
      };
    }

    return {
      label: "Needs Improvement",
      ringColor:
        "text-rose-500 dark:text-rose-400",
      badgeStyle:
        "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/50",
    };
  }, [sanitizedScore]);

  const strokeDashoffset = useMemo(() => {
    return (
      CIRCUMFERENCE -
      (CIRCUMFERENCE * sanitizedScore) / 100
    );
  }, [sanitizedScore]);

  return (
    <Card className="flex flex-col justify-between border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950 md:p-6">
      <div className="mb-6 flex items-center justify-between border-b border-slate-50 pb-2 dark:border-slate-900">
        <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-base">
          Match Score
        </h3>

        <Badge
          variant="outline"
          className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${configuration.badgeStyle}`}
        >
          {configuration.label}
        </Badge>
      </div>

      <div className="my-auto flex flex-col items-center py-2">
        <div
          className="relative flex h-40 w-40 items-center justify-center"
          role="img"
          aria-label={`Match score is ${sanitizedScore}%.`}
        >
          <svg
            className="h-40 w-40 -rotate-90 transform-gpu"
            viewBox="0 0 120 120"
          >
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="9"
              className="text-slate-100 transition-colors dark:text-slate-800/80"
            />

            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className={`${configuration.ringColor} transition-all duration-1000 ease-out`}
            />
          </svg>

          <div className="absolute select-none text-center">
            <span className="block text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums dark:text-slate-50">
              {sanitizedScore}%
            </span>

            <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Match
            </span>
          </div>
        </div>

        <div className="mt-6 max-w-sm text-center">
          <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400 md:text-sm">
            This score estimates how closely your resume matches the selected
            job based on the available skills, experience, and keywords.
          </p>
        </div>
      </div>
    </Card>
  );
};

MatchScore.propTypes = {
  score: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
  ]),
};

export default MatchScore;