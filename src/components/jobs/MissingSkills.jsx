import PropTypes from "prop-types";
import {
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const MissingSkills = ({
  skills = [],
  recommendedSkills = [],
}) => {
  const hasMissingSkills = skills.length > 0;

  return (
    <Card className="flex flex-col justify-between border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-950 md:p-6">
      {hasMissingSkills ? (
        <>
          <div className="w-full">
            <div className="mb-4 flex items-center gap-2 border-b border-slate-50 pb-2 dark:border-slate-900">
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-amber-500 md:h-5 md:w-5"
                strokeWidth={2.5}
              />

              <h3 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-base">
                Missing Skills
              </h3>
            </div>

            <p className="mb-4 text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400 md:text-sm">
              These skills appear in the job description but are not clearly
              found in your resume.
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <Badge
                  key={`missing-skill-${index}`}
                  variant="outline"
                  className="rounded-lg border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 transition-colors dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-400"
                >
                  {skill}
                </Badge>
              ))}
            </div>

            {recommendedSkills.length > 0 && (
              <div className="mt-5 border-t border-slate-100/70 pt-4 animate-fade-in dark:border-slate-900/60">
                <h4 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  <Lightbulb
                    className="h-3.5 w-3.5 text-sky-500"
                    strokeWidth={2.5}
                  />
                  Recommended Skills
                </h4>

                <div className="flex flex-wrap gap-2">
                  {recommendedSkills.map((skill, index) => (
                    <Badge
                      key={`recommended-skill-${index}`}
                      variant="outline"
                      className="rounded-lg border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50/30 p-3.5 text-xs font-medium leading-relaxed text-slate-600 dark:border-amber-950/20 dark:bg-amber-950/10 dark:text-slate-400 md:text-sm">
            <span className="font-bold text-amber-700 dark:text-amber-400">
              Tip:
            </span>{" "}
            Add these skills only if they honestly match your experience,
            projects, or learning.
          </div>
        </>
      ) : (
        <div className="my-auto flex flex-col items-center justify-center py-10 text-center animate-fade-in md:py-14">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-emerald-500 shadow-2xs dark:border-emerald-900/30 dark:bg-emerald-950/30 dark:text-emerald-400">
            <CheckCircle2
              className="h-7 w-7"
              strokeWidth={2.5}
            />
          </div>

          <h4 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
            No Missing Skills Found
          </h4>

          <p className="mt-2 max-w-xs text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400 md:text-sm">
            Your resume includes the main skills found in this job description.
          </p>
        </div>
      )}
    </Card>
  );
};

MissingSkills.propTypes = {
  skills: PropTypes.arrayOf(PropTypes.string),
  recommendedSkills: PropTypes.arrayOf(PropTypes.string),
};

export default MissingSkills;