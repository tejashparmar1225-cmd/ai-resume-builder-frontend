import { useMemo, useState, useId } from "react";
import PropTypes from "prop-types";
import {
  BookmarkCheck,
  Search,
  Trash2,
} from "lucide-react";

import JobCard from "./JobCard";
import EmptyState from "@/components/common/EmptyState";
import { Card } from "@/components/ui/card";

const getCompanyName = (job) => {
  if (!job) return "";

  if (typeof job.company === "string") {
    return job.company;
  }

  return job.company?.name || job.companyName || "";
};

const getSavedJobData = (item) => {
  if (item?.job && typeof item.job === "object") {
    return {
      ...item.job,
      saved: true,
      savedJobId: item._id || item.id,
    };
  }

  return {
    ...item,
    saved: true,
    savedJobId: item?._id || item?.id,
  };
};

const SavedJobs = ({
  jobs = [],
  onRemove,
  onApply,
}) => {
  const searchInputId = useId();
  const [search, setSearch] = useState("");

  const normalizedJobs = useMemo(() => {
    return (jobs || []).map(getSavedJobData);
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const cleanSearch = search.trim().toLowerCase();

    if (!cleanSearch) {
      return normalizedJobs;
    }

    return normalizedJobs.filter((job) => {
      const companyName = getCompanyName(job);

      return (
        job.title?.toLowerCase().includes(cleanSearch) ||
        companyName.toLowerCase().includes(cleanSearch) ||
        job.location?.toLowerCase().includes(cleanSearch)
      );
    });
  }, [normalizedJobs, search]);

  if (!normalizedJobs.length) {
    return (
      <EmptyState
        title="No Saved Jobs"
        description="Jobs you save will appear here for quick access later."
      />
    );
  }

  return (
    <div className="w-full space-y-6 animate-fade-in">
      <Card className="border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-950">
        <div className="relative">
          <label
            htmlFor={searchInputId}
            className="sr-only"
          >
            Search saved jobs
          </label>

          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
            strokeWidth={2.5}
          />

          <input
            id={searchInputId}
            type="text"
            placeholder="Search by job title, company, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-2xs transition-all duration-200 placeholder:text-slate-400 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:placeholder:text-slate-500"
          />
        </div>
      </Card>

      <div className="flex items-center gap-2.5 px-0.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground">
          <BookmarkCheck
            className="h-4 w-4"
            strokeWidth={2.5}
          />
        </div>

        <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-lg">
          Saved Jobs
        </h2>

        <span className="inline-flex items-center justify-center rounded-full border border-slate-200/40 bg-slate-100 px-2.5 py-0.5 text-xs font-bold tabular-nums text-slate-600 dark:border-slate-800/40 dark:bg-slate-900 dark:text-slate-400">
          {filteredJobs.length}
        </span>
      </div>

      {filteredJobs.length === 0 ? (
        <EmptyState
          title="No Saved Jobs Match"
          description="Try changing your search keyword."
        />
      ) : (
        <div className="space-y-4">
          {filteredJobs.map((job, index) => {
            const targetId =
              job.savedJobId ||
              job.id ||
              job._id ||
              index;

            return (
              <div
                key={`saved-job-wrapper-${targetId}`}
                className="group relative rounded-xl transition-all duration-200 hover:shadow-xs"
              >
                <JobCard
                  job={job}
                  onApply={onApply}
                />

                <div className="absolute right-4 top-4 z-10 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => onRemove?.(targetId)}
                    aria-label={`Remove ${job.title || "this job"} from saved jobs`}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold text-rose-600 shadow-2xs transition-colors hover:bg-rose-50 hover:text-rose-700 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/30 dark:border-slate-800 dark:bg-slate-950 dark:text-rose-400 dark:hover:bg-rose-950/30 dark:hover:text-rose-300"
                  >
                    <Trash2
                      className="h-3.5 w-3.5"
                      strokeWidth={2.5}
                    />

                    <span className="hidden sm:inline">
                      Remove
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

SavedJobs.propTypes = {
  jobs: PropTypes.arrayOf(PropTypes.object),
  onRemove: PropTypes.func,
  onApply: PropTypes.func,
};

export default SavedJobs;