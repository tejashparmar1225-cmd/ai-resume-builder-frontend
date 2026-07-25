import { useMemo, useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  MapPin,
  Building2,
  IndianRupee,
  Bookmark,
  BookmarkCheck,
  Briefcase,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const getCompanyName = (job) => {
  if (!job) return "Company not available";
  if (typeof job.company === "string") return job.company;
  return job.company?.name || job.companyName || "Company not available";
};

const getCompanyLogo = (job) => {
  return job?.companyLogo || job?.company?.logo || "";
};

const getJobSkills = (job) => {
  return job?.skills || job?.requiredSkills || [];
};

const formatSalary = (salary) => {
  if (!salary) return "";
  if (typeof salary === "string" || typeof salary === "number") {
    return String(salary);
  }

  const isDisclosed = salary.isDisclosed ?? salary.isVisible ?? true;
  if (!isDisclosed) return "Not disclosed";

  const currency = salary.currency || "INR";
  const min = salary.min || 0;
  const max = salary.max || 0;
  const period = salary.period || "yearly";

  if (min && max) {
    return `${currency} ${min.toLocaleString()} - ${max.toLocaleString()} / ${period}`;
  }
  if (min) {
    return `${currency} ${min.toLocaleString()}+ / ${period}`;
  }
  if (max) {
    return `Up to ${currency} ${max.toLocaleString()} / ${period}`;
  }

  return "Not disclosed";
};

const formatWorkMode = (job) => {
  if (job?.workMode) return job.workMode;
  if (job?.remote === true) return "Remote";
  if (job?.remote === false) return "Onsite";
  return "";
};

const JobCard = ({ job, onSave, onApply }) => {
  const [saved, setSaved] = useState(job?.saved || false);

  // Synchronize state lifecycle with incoming parent context properties
  useEffect(() => {
    setSaved(job?.saved || false);
  }, [job?.saved, job?.id]);

  const companyName = useMemo(() => getCompanyName(job), [job]);
  const companyLogo = useMemo(() => getCompanyLogo(job), [job]);
  const skills = useMemo(() => getJobSkills(job), [job]);
  const salaryText = useMemo(() => formatSalary(job?.salary), [job?.salary]);
  const workMode = useMemo(() => formatWorkMode(job), [job]);

  const handleSave = (e) => {
    e.preventDefault();
    const newState = !saved;
    setSaved(newState);
    onSave?.(job, newState);
  };

  const matchBadgeStyles = useMemo(() => {
    const score = job?.matchScore || 0;
    if (score >= 85) {
      return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50";
    }
    if (score >= 70) {
      return "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-900/50";
    }
    if (score >= 50) {
      return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50";
    }
    return "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/50";
  }, [job?.matchScore]);

  return (
    <Card className="p-5 md:p-6 bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200">
      <div className="flex flex-col gap-4">
        
        {/* Header Block Container */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            {/* Company Visual Avatar */}
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center overflow-hidden shrink-0">
              {companyLogo ? (
                <img
                  src={companyLogo}
                  alt={`${companyName} logo`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              ) : (
                <Building2 className="h-6 w-6 text-slate-400 dark:text-slate-500" strokeWidth={2} />
              )}
            </div>

            {/* Core Text Info Block */}
            <div className="min-w-0">
              <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-slate-50 tracking-tight truncate hover:text-primary transition-colors">
                {job?.title || "Untitled Position"}
              </h3>

              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1.5 text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
                <div className="flex items-center gap-1.5 truncate">
                  <Building2 className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
                  <span className="truncate">{companyName}</span>
                </div>
                <div className="hidden sm:block text-slate-300 dark:text-slate-700">&bull;</div>
                <div className="flex items-center gap-1.5 truncate">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
                  <span className="truncate">{job?.location || "Location Variant Open"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Machine Scoring Badge Layer */}
          {job?.matchScore !== undefined && (
            <Badge
              variant="outline"
              className={`shrink-0 text-xs font-bold px-2.5 py-0.5 rounded-full ${matchBadgeStyles}`}
            >
              {job.matchScore}% Match
            </Badge>
          )}
        </div>

        {/* Structural Metadata Badges Row */}
        <div className="flex flex-wrap gap-1.5">
          {job?.jobType && (
            <Badge variant="secondary" className="bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300 border-transparent font-medium text-xs">
              <Briefcase className="mr-1.5 h-3 w-3 text-slate-500" strokeWidth={2.5} />
              {job.jobType}
            </Badge>
          )}

          {workMode && (
            <Badge variant="outline" className="border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-medium text-xs">
              {workMode}
            </Badge>
          )}

          {job?.experienceLevel && (
            <Badge variant="outline" className="border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-medium text-xs">
              {job.experienceLevel}
            </Badge>
          )}
        </div>

        {/* Financial Remuneration Band */}
        {salaryText && (
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
            <IndianRupee className="h-4 w-4 text-emerald-500 dark:text-emerald-400 shrink-0" strokeWidth={2.5} />
            <span>{salaryText}</span>
          </div>
        )}

        {/* Explicit Excerpt Summary Text Block */}
        {job?.description && (
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 md:line-clamp-3">
            {job.description}
          </p>
        )}

        {/* Target Core Requirements Skill Array */}
        {skills.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {skills.slice(0, 5).map((skill, index) => (
              <Badge
                key={`${job?.id || "skill"}-${skill}-${index}`}
                variant="outline"
                className="bg-slate-50/50 dark:bg-slate-900/20 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-medium text-[11px] px-2 py-0"
              >
                {skill}
              </Badge>
            ))}

            {skills.length > 5 && (
              <Badge variant="secondary" className="bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400 font-bold text-[11px] px-1.5 py-0">
                +{skills.length - 5} more
              </Badge>
            )}
          </div>
        )}

        {/* Interactive Action Control Section */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-900">
          <Button
            size="sm"
            onClick={handleSave}
            aria-label={saved ? "Remove job from saved jobs" : "Save job"}
            className={`font-semibold text-xs md:text-sm rounded-xl h-9 px-4 shadow-2xs transition-colors ${saved
                ? "bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
                : "bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
              }`}
          >
            {saved ? (
              <>
                <BookmarkCheck
                  className="mr-2 h-4 w-4 fill-white text-white"
                  strokeWidth={2}
                />
                Saved
              </>
            ) : (
              <>
                <Bookmark
                  className="mr-2 h-4 w-4 text-white"
                  strokeWidth={2}
                />
                Save
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};

JobCard.propTypes = {
  job: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title: PropTypes.string,
    company: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        name: PropTypes.string,
        logo: PropTypes.string,
      }),
    ]),
    companyName: PropTypes.string,
    companyLogo: PropTypes.string,
    location: PropTypes.string,
    matchScore: PropTypes.number,
    jobType: PropTypes.string,
    workMode: PropTypes.string,
    remote: PropTypes.bool,
    experienceLevel: PropTypes.string,
    description: PropTypes.string,
    saved: PropTypes.bool,
    skills: PropTypes.arrayOf(PropTypes.string),
    requiredSkills: PropTypes.arrayOf(PropTypes.string),
    salary: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
      PropTypes.shape({
        isDisclosed: PropTypes.bool,
        isVisible: PropTypes.bool,
        currency: PropTypes.string,
        min: PropTypes.number,
        max: PropTypes.number,
        period: PropTypes.string,
      }),
    ]),
  }).isRequired,
  onSave: PropTypes.func,
  onApply: PropTypes.func,
};

export default JobCard;