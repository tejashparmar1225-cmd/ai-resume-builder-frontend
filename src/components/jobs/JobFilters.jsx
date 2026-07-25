import { useId } from "react";
import PropTypes from "prop-types";
import { Search, X } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const JobFilters = ({ filters = {}, onChange, onClear }) => {
  const searchFieldId = useId();
  const locationFieldId = useId();
  const jobTypeFieldId = useId();
  const workModeFieldId = useId();
  const experienceFieldId = useId();
  const sortByFieldId = useId();

  const handleChange = (field, value) => {
    onChange?.({
      ...filters,
      [field]: value,
    });
  };

  const baseInputStyles = `
    w-full 
    rounded-xl 
    border 
    border-slate-200 
    dark:border-slate-800 
    bg-white 
    dark:bg-slate-950 
    px-3.5 
    py-2 
    text-sm 
    text-slate-900 
    dark:text-slate-50 
    placeholder:text-slate-400 
    dark:placeholder:text-slate-500 
    shadow-2xs 
    transition-all 
    duration-200 
    focus:outline-none 
    focus:ring-2 
    focus:ring-primary/40 
    focus:border-primary/50
  `;

  const labelStyles =
    "block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300 mb-1.5";

  return (
    <Card className="p-5 md:p-6 bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 shadow-xs">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100 dark:border-slate-900">
        <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          Filter Jobs
        </h3>

        <Button
          variant="outline"
          size="sm"
          onClick={onClear}
          className="h-8 rounded-lg border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-semibold text-xs hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
        >
          <X
            className="h-3.5 w-3.5 mr-1.5 text-slate-400"
            strokeWidth={2.5}
          />
          Clear Filters
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-1">
          <label htmlFor={searchFieldId} className={labelStyles}>
            Search
          </label>

          <div className="relative">
            <Search
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none"
              strokeWidth={2}
            />

            <input
              id={searchFieldId}
              type="text"
              placeholder="Job title, skill, or company..."
              value={filters.search || ""}
              onChange={(e) => handleChange("search", e.target.value)}
              className={`${baseInputStyles} pl-10`}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor={locationFieldId} className={labelStyles}>
            Location
          </label>

          <input
            id={locationFieldId}
            type="text"
            placeholder="City, state, or country"
            value={filters.location || ""}
            onChange={(e) => handleChange("location", e.target.value)}
            className={baseInputStyles}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor={jobTypeFieldId} className={labelStyles}>
            Job Type
          </label>

          <select
            id={jobTypeFieldId}
            value={filters.jobType || ""}
            onChange={(e) => handleChange("jobType", e.target.value)}
            className={`${baseInputStyles} cursor-pointer appearance-none`}
          >
            <option value="">All Job Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor={workModeFieldId} className={labelStyles}>
            Work Mode
          </label>

          <select
            id={workModeFieldId}
            value={filters.workMode || ""}
            onChange={(e) => handleChange("workMode", e.target.value)}
            className={`${baseInputStyles} cursor-pointer appearance-none`}
          >
            <option value="">All Work Modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Onsite">Onsite</option>
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor={experienceFieldId} className={labelStyles}>
            Experience Level
          </label>

          <select
            id={experienceFieldId}
            value={filters.experienceLevel || ""}
            onChange={(e) => handleChange("experienceLevel", e.target.value)}
            className={`${baseInputStyles} cursor-pointer appearance-none`}
          >
            <option value="">All Experience Levels</option>
            <option value="Fresher">Fresher / Entry Level</option>
            <option value="Junior">Junior</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Senior">Senior</option>
            <option value="Lead">Lead</option>
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor={sortByFieldId} className={labelStyles}>
            Sort By
          </label>

          <select
            id={sortByFieldId}
            value={filters.sortBy || ""}
            onChange={(e) => handleChange("sortBy", e.target.value)}
            className={`${baseInputStyles} cursor-pointer appearance-none`}
          >
            <option value="">Relevance</option>
            <option value="match">Match Score</option>
            <option value="latest">Latest Jobs</option>
            <option value="salary">Salary</option>
          </select>
        </div>
      </div>
    </Card>
  );
};

JobFilters.propTypes = {
  filters: PropTypes.shape({
    search: PropTypes.string,
    location: PropTypes.string,
    jobType: PropTypes.string,
    workMode: PropTypes.string,
    experienceLevel: PropTypes.string,
    sortBy: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};

export default JobFilters;