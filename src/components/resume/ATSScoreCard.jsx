import PropTypes from "prop-types";
import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/utils/helpers";

/* ==========================
   DYNAMIC STATUS CALCULATOR
========================== */
const getScoreStatus = (score) => {
  if (score >= 85) {
    return {
      label: "Excellent",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/30",
      themeClass: "text-emerald-500 dark:text-emerald-400",
    };
  }

  if (score >= 70) {
    return {
      label: "Good",
      badgeClass: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-900/30",
      themeClass: "text-blue-500 dark:text-blue-400",
    };
  }

  if (score >= 50) {
    return {
      label: "Needs Improvement",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/30",
      themeClass: "text-amber-500 dark:text-amber-400",
    };
  }

  return {
    label: "Poor",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/30",
    themeClass: "text-rose-500 dark:text-rose-400",
  };
};

/* ==========================
   MAIN ATS SCORE COMPONENT
========================== */
const ATSScoreCard = ({
  atsScore = 0,
  keywordMatch = 0,
  completeness = 0,
  missingSkills = [],
  suggestions = [],
  className,
  ...props
}) => {
  const status = getScoreStatus(atsScore);

  return (
    <Card className={cn("rounded-2xl border border-slate-200/80 bg-white p-6 text-slate-950 shadow-xs dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50", className)} {...props}>
      
      {/* Header Container */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            ATS Resume Analysis
          </h3>
          <p className="text-sm font-medium text-slate-400 dark:text-slate-500 mt-0.5">
            AI-powered resume optimization engine
          </p>
        </div>

        <Badge variant="outline" className={cn("rounded-lg px-2.5 py-1 text-xs font-bold border tracking-wide select-none shadow-2xs", status.badgeClass)}>
          {status.label}
        </Badge>
      </div>

      {/* Main Circular Score Graphic */}
      <div className="mb-8 flex justify-center">
        <div className={cn(
          "h-44 w-44 font-black select-none tracking-tight transition-colors duration-300",
          "[&_.CircularProgressbar-trail]:stroke-slate-100 dark:[&_.CircularProgressbar-trail]:stroke-slate-900",
          "[&_.CircularProgressbar-path]:stroke-current [&_.CircularProgressbar-path]:stroke-[8] [&_.CircularProgressbar-trail]:stroke-[8]",
          "[&_.CircularProgressbar-text]:fill-current",
          status.themeClass
        )}>
          <CircularProgressbar
            value={atsScore}
            text={`${atsScore}%`}
            styles={{
              text: {
                fontSize: "20px",
                fontWeight: "800",
              }
            }}
          />
        </div>
      </div>

      {/* Core Operational Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200/60 bg-slate-50/40 p-4 dark:border-slate-800/60 dark:bg-slate-900/20">
          <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
            <TrendingUp className="h-4 w-4" strokeWidth={2.2} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Keyword Match
            </span>
          </div>
          <p className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
            {keywordMatch}%
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/60 bg-slate-50/40 p-4 dark:border-slate-800/60 dark:bg-slate-900/20">
          <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500">
            <CheckCircle2 className="h-4 w-4" strokeWidth={2.2} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Completeness
            </span>
          </div>
          <p className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
            {completeness}%
          </p>
        </div>
      </div>

      <hr className="my-6 border-slate-100 dark:border-slate-900" />

      {/* Missing Skills Section */}
      <div className="mb-6">
        <div className="mb-3 flex items-center gap-2 text-amber-500 dark:text-amber-400">
          <AlertTriangle className="h-4 w-4" strokeWidth={2.5} />
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-50">
            Missing Skill Tokens
          </h4>
        </div>

        {missingSkills.length ? (
          <div className="flex flex-wrap gap-1.5">
            {missingSkills.map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="bg-slate-50/50 text-slate-700 border-slate-200 dark:bg-slate-900/40 dark:text-slate-300 dark:border-slate-800 font-semibold rounded-lg px-2.5 py-1"
              >
                {skill}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
            No critical baseline skills missing.
          </p>
        )}
      </div>

      <hr className="my-6 border-slate-100 dark:border-slate-900" />

      {/* AI Suggestions Stack */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-blue-600 dark:text-blue-400">
          <Sparkles className="h-4 w-4" strokeWidth={2.5} />
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-50">
            AI Action Recommendations
          </h4>
        </div>

        {suggestions.length ? (
          <ul className="space-y-2.5">
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                className="rounded-xl border border-slate-200/60 bg-slate-50/20 p-3.5 text-sm font-semibold text-slate-700 shadow-2xs dark:border-slate-800/60 dark:bg-slate-900/10 dark:text-slate-300"
              >
                {suggestion}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
            No active vector recommendations available.
          </p>
        )}
      </div>
    </Card>
  );
};

/* ==========================
   PROP TYPES VALIDATION
========================== */
ATSScoreCard.propTypes = {
  atsScore: PropTypes.number,
  keywordMatch: PropTypes.number,
  completeness: PropTypes.number,
  missingSkills: PropTypes.arrayOf(PropTypes.string),
  suggestions: PropTypes.arrayOf(PropTypes.string),
  className: PropTypes.string,
};

export default ATSScoreCard;