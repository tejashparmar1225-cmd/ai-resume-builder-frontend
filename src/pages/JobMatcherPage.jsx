// src/pages/JobMatcherPage.jsx

import { useEffect, useMemo, useState } from "react";
import { Briefcase, Info } from "lucide-react";

import JobMatcher from "@/components/jobs/JobMatcher";
import JobFilters from "@/components/jobs/JobFilters";
import JobCard from "@/components/jobs/JobCard";
import MatchScore from "@/components/jobs/MatchScore";
import MissingSkills from "@/components/jobs/MissingSkills";
import SavedJobs from "@/components/jobs/SavedJobs";

import PageLoader from "@/components/loaders/PageLoader";

import jobService from "@/services/job.service";

// Keep your core fallback helper functions clean and pure
const extractJobsArray = (response) => {
  const possibleArrays = [
    response,
    response?.jobs,
    response?.matchedJobs,
    response?.recommendedJobs,
    response?.savedJobs,
    response?.results,
    response?.data,
    response?.data?.jobs,
    response?.data?.matchedJobs,
    response?.data?.recommendedJobs,
    response?.data?.savedJobs,
    response?.data?.results,
    response?.data?.data,
    response?.data?.data?.jobs,
    response?.data?.data?.matchedJobs,
    response?.data?.data?.recommendedJobs,
    response?.data?.data?.savedJobs,
    response?.data?.data?.results,
  ];
  return possibleArrays.find(Array.isArray) || [];
};

const getCompanyName = (job) => {
  if (!job) return "";
  if (typeof job.company === "string") return job.company;
  return job.company?.name || job.companyName || "";
};

const getSavedJobId = (saved) => {
  if (!saved) return "";
  return saved.job?._id || saved.job?.id || saved.jobId || saved._id || saved.id || "";
};

const normalizeText = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

const normalizeOption = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");

const matchesLoose = (fieldValue, filterValue) => {
  if (!filterValue) return true;

  const field = normalizeOption(fieldValue);
  const filter = normalizeOption(filterValue);

  return field === filter || field.includes(filter) || filter.includes(field);
};


const normalizeFilterValue = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, "-");

const normalizeSearchValue = (value) =>
  String(value || "").trim().toLowerCase();

const matchesFilter = (fieldValue, filterValue) => {
  if (!filterValue) return true;

  const field = normalizeFilterValue(fieldValue);
  const filter = normalizeFilterValue(filterValue);

  return field === filter || field.includes(filter) || filter.includes(field);
};

const getJobType = (job) =>
  job?.jobType ||
  job?.employmentType ||
  job?.type ||
  "";

const getWorkMode = (job) =>
  job?.workMode ||
  job?.mode ||
  job?.jobMode ||
  job?.workLocationType ||
  "";

const getExperienceLevel = (job) =>
  job?.experienceLevel ||
  job?.experience ||
  job?.experienceRequired ||
  "";

const getJobDate = (job) =>
  new Date(job?.createdAt || job?.postedAt || job?.updatedAt || 0).getTime();

const getSalaryValue = (job) => {
  const salary =
    job?.salary ||
    job?.salaryRange ||
    job?.minSalary ||
    job?.package ||
    "";

  if (typeof salary === "number") return salary;

  const number = String(salary).match(/\d+/g);
  return number ? Number(number.join("")) : 0;
};


const JobMatcherPage = () => {
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    jobType: "",
    workMode: "",
    experienceLevel: "",
    sortBy: "",
  });
  const handleClearFilters = () => {
  setFilters({
    search: "",
    location: "",
    jobType: "",
    workMode: "",
    experienceLevel: "",
    sortBy: "",
  });
};

  // Coordinated initialization hook
  useEffect(() => {
    let active = true;

    const initializePageData = async () => {
      try {
        setLoading(true);
        // Fetch both datasets concurrently so the UI renders fully formed
        const [jobsResponse, savedResponse] = await Promise.all([
          jobService.getMatchedJobs(),
          jobService.getSavedJobs(),
        ]);

        if (active) {
          const processedJobs = extractJobsArray(jobsResponse);
          setJobs(processedJobs);
          setSavedJobs(extractJobsArray(savedResponse));

          // UX Polish: Auto-select the first job in the array if available
          if (processedJobs.length > 0) {
            setSelectedJob(processedJobs[0]);
          }
        }
      } catch (error) {
        console.error("Failed to initialize Job Matcher data:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    initializePageData();

    return () => {
      active = false;
    };
  }, []);

  const handleFilterChange = (nextOrKey, value) => {
    // Supports: onChange("search", value)
    if (typeof nextOrKey === "string") {
      setFilters((prev) => ({
        ...prev,
        [nextOrKey]: value,
      }));
      return;
    }

    // Supports: onChange(event)
    if (nextOrKey?.target) {
      const { name, value: inputValue } = nextOrKey.target;

      setFilters((prev) => ({
        ...prev,
        [name]: inputValue,
      }));
      return;
    }

    // Supports: onChange({ search: "...", location: "..." })
    if (typeof nextOrKey === "object" && nextOrKey !== null) {
      setFilters((prev) => ({
        ...prev,
        ...nextOrKey,
      }));
    }
  };

  // Isolated background updater for safe mutations
  const refreshSavedJobsList = async (isActiveContext) => {
    try {
      const response = await jobService.getSavedJobs();
      if (isActiveContext) {
        setSavedJobs(extractJobsArray(response));
      }
    } catch (error) {
      console.error("Failed background refresh of saved jobs:", error);
    }
  };

  const handleSaveJob = async (job, shouldSave = true) => {
    try {
      const jobId = job?._id || job?.id;
      if (!jobId) return;

      if (shouldSave) {
        await jobService.saveJob(jobId);
      }
      await refreshSavedJobsList(true);
    } catch (error) {
      console.error("Failed to update saved status:", error);
    }
  };

  const handleRemoveSavedJob = async (savedJobId) => {
    try {
      if (!savedJobId) return;

      if (jobService.removeSavedJob) await jobService.removeSavedJob(savedJobId);
      else if (jobService.unsaveJob) await jobService.unsaveJob(savedJobId);
      else if (jobService.deleteSavedJob) await jobService.deleteSavedJob(savedJobId);

      await refreshSavedJobsList(true);
    } catch (error) {
      console.error("Failed to remove saved job:", error);
    }
  };

  const handleApplyJob = (job) => {
    //if (job?.applicationUrl) {
      //window.open(job.applicationUrl, "_blank", "noopener,noreferrer");
     // return;
    //}
    setSelectedJob(job);
  };

  // Keep filtering computation light with useMemo
  const filteredJobs = useMemo(() => {
    const jobsList = Array.isArray(jobs) ? jobs : [];

    const filtered = jobsList.filter((job) => {
      const title = job?.title || job?.jobTitle || "";
      const company = getCompanyName(job);
      const location = job?.location || job?.city || job?.jobLocation || "";
      const jobType = getJobType(job);
      const workMode = getWorkMode(job);
      const experienceLevel = getExperienceLevel(job);

      const searchKeyword = normalizeSearchValue(filters.search);

      const searchableText = normalizeSearchValue(
        `${title} ${company} ${location} ${jobType} ${workMode} ${experienceLevel}`
      );

      const matchesSearch =
        !searchKeyword || searchableText.includes(searchKeyword);

      const matchesLocation =
        !filters.location ||
        normalizeSearchValue(location).includes(
          normalizeSearchValue(filters.location)
        );

      const matchesJobType = matchesFilter(jobType, filters.jobType);

      const matchesWorkMode = matchesFilter(workMode, filters.workMode);

      const matchesExperience = matchesFilter(
        experienceLevel,
        filters.experienceLevel
      );

      return (
        matchesSearch &&
        matchesLocation &&
        matchesJobType &&
        matchesWorkMode &&
        matchesExperience
      );
    });

    if (filters.sortBy === "match") {
      return filtered.sort(
        (a, b) => Number(b?.matchScore || 0) - Number(a?.matchScore || 0)
      );
    }

    if (filters.sortBy === "latest") {
      return filtered.sort((a, b) => getJobDate(b) - getJobDate(a));
    }

    if (filters.sortBy === "salary") {
      return filtered.sort((a, b) => getSalaryValue(b) - getSalaryValue(a));
    }

    return filtered;
  }, [jobs, filters]);  

  const isJobSaved = (jobId) => {
    return savedJobs.some((saved) => getSavedJobId(saved) === jobId);
  };

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI Job Matcher</h1>
        <p className="text-muted-foreground mt-2">
          Compare job listings with your resume skills and review your match score
        </p>
      </div>

      <JobMatcher />

      <JobFilters filters={filters} onChange={setFilters} onClear={handleClearFilters}/>

      <div className="grid gap-6 lg:grid-cols-3 items-start">
        {/* Main Job Listing Cards Column */}
        <div className="lg:col-span-2">
          {filteredJobs.length === 0 ? (
            <div className="border border-dashed rounded-xl p-12 text-center bg-muted/10">
              <Briefcase className="mx-auto h-10 w-10 text-muted-foreground/60 mb-3" />
              <h3 className="font-semibold text-lg">No Matching Jobs Found.</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Try changing your filters or search keyword.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job) => {
                const jobId = job._id || job.id;
                const activeSelectionStyle = selectedJob?._id === jobId || selectedJob?.id === jobId
                  ? "ring-2 ring-primary rounded-xl block transition-all"
                  : "block";

                return (
                  <div
                    key={jobId}
                    className={activeSelectionStyle}
                    onClick={() => setSelectedJob(job)}
                  >
                    <JobCard
                      job={{
                        ...job,
                        saved: isJobSaved(jobId),
                      }}
                      onSave={handleSaveJob}
                      onApply={handleApplyJob}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Metric and Management Control Sidebar Sidebar */}
        <div className="space-y-6 lg:sticky lg:top-6">
          {selectedJob ? (
            <>
              <MatchScore score={selectedJob.matchScore || 0} />
              <MissingSkills skills={selectedJob.missingSkills || []} />
            </>
          ) : (
            <div className="border rounded-xl p-6 text-center bg-muted/20 space-y-2">
              <Info className="h-5 w-5 mx-auto text-muted-foreground" />
              <h4 className="font-medium text-sm">No Job Selected</h4>
              <p className="text-xs text-muted-foreground">
                Select a job to view its match score and missing skills.
              </p>
            </div>
          )}

          <SavedJobs
            jobs={Array.isArray(savedJobs) ? savedJobs : []}
            onRemove={handleRemoveSavedJob}
            onApply={handleApplyJob}
          />
        </div>
      </div>
    </div>
  );
};

export default JobMatcherPage;