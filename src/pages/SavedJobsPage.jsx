// src/pages/SavedJobsPage.jsx

import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  Search,
  Trash2,
  Briefcase,
  TrendingUp,
  MapPin,
  Target,
  Calendar,
  CheckCircle2,
  Loader2,
  AlertCircle
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import PageLoader from "@/components/loaders/PageLoader";
import PageHeader from "@/components/common/PageHeader";
import jobService from "@/services/job.service";

// Multi-tier defensive array extractors for arbitrary server payload profiles
const extractSavedJobsArray = (response) => {
  const possibleArrays = [
    response,
    response?.savedJobs,
    response?.jobs,
    response?.results,
    response?.data,
    response?.data?.savedJobs,
    response?.data?.jobs,
    response?.data?.results,
    response?.data?.data,
    response?.data?.data?.savedJobs,
    response?.data?.data?.jobs,
    response?.data?.data?.results,
  ];
  return possibleArrays.find(Array.isArray) || [];
};

const getCompanyName = (company, fallback = "") => {
  if (!company) return fallback;
  return typeof company === "string" ? company : company?.name || fallback;
};

const getPopulatedJob = (item) => {
  if (item?.job && typeof item.job === "object") return item.job;
  if (item?.jobId && typeof item.jobId === "object") return item.jobId;
  return item || {};
};

const normalizeSavedJob = (item) => {
  const job = getPopulatedJob(item);
  const jobId =
    job?._id || job?.id || item?.jobId || item?.job || item?._id || item?.id;

  const savedStatus = String(
    item?.status || item?.applicationStatus || item?.application?.status || ""
  ).toLowerCase();

  const isApplied =
    item?.applied === true ||
    item?.isApplied === true ||
    savedStatus === "applied" ||
    Boolean(item?.appliedAt);

  return {
    ...job,
    _id: jobId,
    id: jobId,
    savedRecordId: item?.savedRecordId || item?._id || item?.id,
    title: job?.title || item?.title || "Untitled Job",
    company: job?.company || item?.company || "",
    companyName: getCompanyName(
      job?.company || item?.company,
      job?.companyName || item?.companyName || ""
    ),
    location: job?.location || item?.location || "Remote",
    matchScore: item?.matchScore ?? job?.matchScore ?? 0,
    savedAt: item?.savedAt || item?.createdAt || job?.savedAt || job?.createdAt,
    applied: isApplied,
    status: isApplied ? "applied" : "pending",
    appliedAt: item?.appliedAt || null,
  };
};

const SavedJobsPage = () => {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("matchScore");
  
  // Track operational requests on independent data indexes to protect layout context
  const [processingIds, setProcessingIds] = useState(new Set());

  const fetchSavedJobs = async (isCurrentFetch = { current: true }) => {
    try {
      if (isCurrentFetch.current) setLoading(true);
      const response = await jobService.getSavedJobs();
      
      if (!isCurrentFetch.current) return;
      const savedJobsArray = extractSavedJobsArray(response).map(normalizeSavedJob);
      setSavedJobs(savedJobsArray);
    } catch (error) {
      console.error("Failed to fetch saved jobs payload layout:", error);
      if (isCurrentFetch.current) setSavedJobs([]);
    } finally {
      if (isCurrentFetch.current) setLoading(false);
    }
  };

  useEffect(() => {
    const isCurrentFetch = { current: true };
    fetchSavedJobs(isCurrentFetch);
    return () => {
      isCurrentFetch.current = false;
    };
  }, []);

  const toggleIdProcessing = (id, status) => {
    setProcessingIds((prev) => {
      const next = new Set(prev);
      if (status) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const handleRemoveJob = async (job) => {
    const savedRecordId = job?.savedRecordId || job?._id || job?.id;
    const jobId = job?._id || job?.id;
    const uniqueKey = savedRecordId || jobId;

    if (processingIds.has(uniqueKey)) return;

    try {
      toggleIdProcessing(uniqueKey, true);

      if (jobService.unsaveJob) {
        await jobService.unsaveJob(jobId);
      } else if (jobService.removeSavedJob) {
        await jobService.removeSavedJob(savedRecordId);
      } else if (jobService.deleteSavedJob) {
        await jobService.deleteSavedJob(savedRecordId);
      }

      setSavedJobs((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        return list.filter(
          (item) =>
            item._id !== jobId &&
            item.id !== jobId &&
            item.savedRecordId !== savedRecordId
        );
      });
    } catch (error) {
      console.error("Database connection exception dropped during removal thread:", error);
    } finally {
      toggleIdProcessing(uniqueKey, false);
    }
  };

  const handleApply = async (job) => {
    const savedRecordId = job?.savedRecordId;
    const uniqueKey = savedRecordId || job?._id || job?.id;

    if (!uniqueKey || processingIds.has(uniqueKey) || job?.applied) return;

    try {
      toggleIdProcessing(uniqueKey, true);

      if (!savedRecordId) {
        throw new Error("Saved job record ID is missing.");
      }

      if (typeof jobService.updateSavedJob !== "function") {
        throw new Error("jobService.updateSavedJob is required.");
      }

      await jobService.updateSavedJob(savedRecordId, {
        applied: true,
        status: "applied",
      });

      // Update the counter only after the database request succeeds.
      setSavedJobs((prev) => {
        const list = Array.isArray(prev) ? prev : [];

        return list.map((item) =>
          item.savedRecordId === savedRecordId
            ? {
                ...item,
                applied: true,
                status: "applied",
                appliedAt: new Date().toISOString(),
              }
            : item
        );
      });
    } catch (error) {
      console.error("Failed to save application status:", error);
    } finally {
      toggleIdProcessing(uniqueKey, false);
    }
  };

  // Memoized metric calculations across rendering cycles
  const { filteredJobs, totalJobs, appliedJobs, avgMatchScore } = useMemo(() => {
    const list = Array.isArray(savedJobs) ? savedJobs : [];
    const searchValue = search.toLowerCase();

    // 1. Interactive filtering logic
    let jobs = list.filter((job) => {
      const title = job?.title || "";
      const company = job?.companyName || getCompanyName(job?.company);
      return title.toLowerCase().includes(searchValue) || company.toLowerCase().includes(searchValue);
    });

    // 2. Multi-tier index array sort operations
    if (sortBy === "matchScore") {
      jobs.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
    } else if (sortBy === "recent") {
      jobs.sort((a, b) => new Date(b.savedAt || 0) - new Date(a.savedAt || 0));
    }

    // 3. Document payload aggregation diagnostics
    const total = list.length;
    const applied = list.filter((j) => j.applied).length;
    const avgScore = total > 0 
      ? Math.round(list.reduce((sum, j) => sum + (j.matchScore || 0), 0) / total) 
      : 0;

    return { filteredJobs: jobs, totalJobs: total, appliedJobs: applied, avgMatchScore: avgScore };
  }, [savedJobs, search, sortBy]);

  const formatDate = (dateString) => {
    if (!dateString) return null;
    try {
      return new Date(dateString).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    } catch {
      return null;
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-3 sm:px-6 sm:py-4 animate-in fade-in duration-200">
      <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <PageHeader
          title="Saved Jobs"
          subtitle="View jobs you saved, track applications, and compare match scores."
        />
      </div>

      {/* Aggregate Statistics Overview Panels */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-5 flex items-center gap-4 bg-card shadow-sm border-muted/70 transition-all hover:shadow-md">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <Bookmark className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Saved Jobs</p>
            <h3 className="text-2xl font-bold tracking-tight mt-0.5">{totalJobs}</h3>
          </div>
        </Card>

        <Card className="p-5 flex items-center gap-4 bg-card shadow-sm border-muted/70 transition-all hover:shadow-md">
          <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Applications Sent</p>
            <h3 className="text-2xl font-bold tracking-tight mt-0.5">{appliedJobs}</h3>
          </div>
        </Card>

        <Card className="p-5 flex items-center gap-4 bg-card shadow-sm border-muted/70 transition-all hover:shadow-md sm:col-span-2 lg:col-span-1">
          <div className="rounded-xl bg-amber-500/10 p-3 text-amber-600 dark:text-amber-400">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Average Match Score</p>
            <h3 className="text-2xl font-bold tracking-tight mt-0.5">{avgMatchScore}%</h3>
          </div>
        </Card>
      </div>

      {/* Grid Controller Filter Controls Array */}
      <div
        className="flex flex-row items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />

          <input
            type="text"
            placeholder="Search saved jobs by title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 text-sm text-slate-900 outline-none
                      transition-all placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20
                     dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"/>
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="h-9 w-[190px] shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm
                  text-slate-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20
                  dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
          <option value="matchScore">Sort by: Match Score</option>
          <option value="recent">Sort by: Recently Saved</option>
        </select>
      </div>

      {/* Rendering Framework Result Grid Block */}
      {filteredJobs.length === 0 ? (
        <Card
          className="mx-auto mt-4 max-w-md border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
            <AlertCircle className="h-5 w-5" />
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            {totalJobs === 0 ? "No saved jobs yet" : "No matching saved jobs"}
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {totalJobs === 0
              ? "Jobs you save from the Job Matcher page will appear here."
              : "Try a different job title, company name, or sorting option."}
          </p>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredJobs.map((job) => {
            const currentUniqueKey = job.savedRecordId || job._id || job.id;
            const isProcessing = processingIds.has(currentUniqueKey);
            const formattedSavedDate = formatDate(job.savedAt);

            return (
              <Card
                key={currentUniqueKey}
                className={`p-5 transition-all shadow-sm border-muted/80 relative overflow-hidden group ${
                  job.applied ? "bg-muted/30 opacity-90 border-muted/40" : "bg-card hover:shadow-md"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-lg tracking-tight text-foreground group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      {job.applied && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          <CheckCircle2 className="h-3 w-3 stroke-[2.5]" /> Applied
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-medium text-muted-foreground/90">
                      {job.companyName || "Unknown Corporate Entity"}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-medium text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" /> {job.location || "Remote"}
                      </span>
                      <span className="flex items-center gap-1 text-primary font-semibold">
                        <Target className="h-3.5 w-3.5 shrink-0" /> {job.matchScore || 0}% Match Baseline
                      </span>
                      {formattedSavedDate && (
                        <span className="flex items-center gap-1 text-muted-foreground/70">
                          <Calendar className="h-3.5 w-3.5 shrink-0" /> Saved {formattedSavedDate}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Active Context Interaction Options Panels */}
                  <div className="flex flex-wrap items-center gap-2 lg:self-center shrink-0">
                    <Button
                      size="sm"
                      disabled={isProcessing || job.applied}
                      onClick={() => handleApply(job)}
                      className="h-8 text-xs font-semibold shadow-sm"
                    >
                      {isProcessing ? (
                        <Loader2 className="mr-1.5 h-3 w-3 animate-spin" />
                      ) : (
                        <CheckCircle2 className="mr-1.5 h-3 w-3" />
                      )}
                      Apply Now
                    </Button>

                    <div className="flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                      <span className="text-muted-foreground">Application Status:</span>
                      <span
                        className={
                          job.applied
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-amber-600 dark:text-amber-400"
                        }
                      >
                        {job.applied ? "Applied" : "Pending"}
                      </span>
                    </div>

                    <Button
                      variant="destructive"
                      size="sm"
                      disabled={isProcessing}
                      onClick={() => handleRemoveJob(job)}
                      className="h-8 text-xs font-semibold shadow-sm opacity-90 group-hover:opacity-100 transition-opacity"
                    >
                      {isProcessing ? (
                        <Loader2 className="h-3 w-3 animate-spin mr-1.5" />
                      ) : (
                        <Trash2 className="h-3 w-3 mr-1.5" />
                      )}
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SavedJobsPage;