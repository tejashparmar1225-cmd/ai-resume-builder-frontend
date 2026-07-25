import { useEffect, useId, useMemo, useState } from "react";
import {
  Search,
  Sparkles,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import MatchScore from "./MatchScore";
import MissingSkills from "./MissingSkills";

import matchResumeToJob from "@/services/ai.service";
import resumeService from "@/services/resume.service";
import { useResumeStore } from "@/store/resumeStore";

const extractResumesArray = (response) => {
  const possibleArrays = [
    response,
    response?.resumes,
    response?.data,
    response?.data?.resumes,
    response?.data?.data,
    response?.data?.data?.resumes,
  ];

  return possibleArrays.find(Array.isArray) || [];
};

const getResumeId = (resume) => {
  return resume?._id || resume?.id || resume?.resumeId || "";
};

const getResumeTitle = (resume, index) => {
  return (
    resume?.title ||
    resume?.resumeTitle ||
    resume?.personalInfo?.fullName ||
    resume?.personalInfo?.name ||
    `Resume ${index + 1}`
  );
};

const normalizeAIResponse = (response) => {
  return response?.data?.data || response?.data || response;
};

const JobMatcher = () => {
  const { resume } = useResumeStore();

  const resumeSelectId = useId();
  const textareaId = useId();

  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState("");

  const [resumeLoading, setResumeLoading] = useState(false);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchUserResumes = async () => {
      try {
        setResumeLoading(true);

        const response = await resumeService.getResumes();
        const dbResumes = extractResumesArray(response);

        const fallbackResume = resume ? [resume] : [];

        const mergedResumes = [
          ...dbResumes,
          ...fallbackResume.filter((fallback) => {
            const fallbackId = getResumeId(fallback);
            return (
              fallbackId &&
              !dbResumes.some((item) => getResumeId(item) === fallbackId)
            );
          }),
        ];

        if (!active) return;

        setResumes(mergedResumes);

        setSelectedResumeId((currentId) => {
          if (currentId) return currentId;

          const currentResumeId = getResumeId(resume);
          if (currentResumeId) return currentResumeId;

          return getResumeId(mergedResumes[0]) || "";
        });
      } catch (err) {
        console.error("Failed to fetch resumes:", err);

        if (!active) return;

        if (resume) {
          setResumes([resume]);
          setSelectedResumeId(getResumeId(resume));
        }
      } finally {
        if (active) {
          setResumeLoading(false);
        }
      }
    };

    fetchUserResumes();

    return () => {
      active = false;
    };
  }, [resume]);

  const selectedResume = useMemo(() => {
    return resumes.find((item) => getResumeId(item) === selectedResumeId);
  }, [resumes, selectedResumeId]);

  const handleMatch = async () => {
    if (!selectedResume) {
      setError("Please select a resume to analyze.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please paste a job description to analyze.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const result = await matchResumeToJob({
        resumeId: getResumeId(selectedResume),
        resumeData: selectedResume,
        jobDescription: jobDescription.trim(),
      });

      setAnalysis(normalizeAIResponse(result));
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to analyze the job match. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 w-full">
      <Card className="p-5 md:p-6 bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-start gap-3.5 mb-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground">
            <Briefcase className="h-5 w-5" strokeWidth={2} />
          </div>

          <div>
            <h2 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-50 tracking-tight">
              Job Match Analysis
            </h2>

            <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
              Select one of your resumes and compare it with a job description.
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <label
            htmlFor={resumeSelectId}
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
          >
            Select Resume
          </label>

          <div className="relative w-full sm:max-w-md">
            <FileText
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none"
              strokeWidth={2}
            />

            <select
              id={resumeSelectId}
              value={selectedResumeId}
              onChange={(e) => setSelectedResumeId(e.target.value)}
              disabled={resumeLoading || loading || resumes.length === 0}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 dark:text-slate-50 shadow-2xs transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 disabled:cursor-not-allowed disabled:bg-slate-50/50 dark:disabled:bg-slate-900/10"
            >
              <option value="">
                {resumeLoading ? "Loading resumes..." : "Select a resume"}
              </option>

              {resumes.map((item, index) => {
                const resumeId = getResumeId(item);

                return (
                  <option key={resumeId || index} value={resumeId}>
                    {getResumeTitle(item, index)}
                  </option>
                );
              })}
            </select>
          </div>

          {resumes.length === 0 && !resumeLoading && (
            <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
              No saved resumes found. Please create a resume first.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor={textareaId}
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
          >
            Job Description
          </label>

          <textarea
            id={textareaId}
            rows={9}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here, including responsibilities, requirements, and skills..."
            aria-invalid={!!error}
            aria-describedby={error ? "matcher-error-tray" : undefined}
            disabled={loading}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 text-sm text-slate-900 dark:text-slate-50 placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-2xs transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 resize-none disabled:cursor-not-allowed disabled:bg-slate-50/50 dark:disabled:bg-slate-900/10"
          />
        </div>

        {error && (
          <div
            id="matcher-error-tray"
            role="alert"
            className="mt-3 flex items-center gap-2 rounded-lg bg-rose-50 dark:bg-rose-950/20 px-3 py-2 text-xs md:text-sm font-medium text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-950/50"
          >
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span>{error}</span>
          </div>
        )}

        <Button
          className="mt-4 font-semibold rounded-xl px-4 shadow-2xs transition-colors bg-primary text-white hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed"
          onClick={handleMatch}
          disabled={loading || resumeLoading}
          aria-busy={loading}
        >
          {loading ? (
            <>
              <Sparkles
                className="mr-2 h-4 w-4 animate-spin text-white"
                strokeWidth={2}
              />
              Analyzing Match...
            </>
          ) : (
            <>
              <Search className="mr-2 h-4 w-4" strokeWidth={2.5} />
              Analyze Job Match
            </>
          )}
        </Button>
      </Card>

      {analysis && (
        <div className="grid gap-5 sm:grid-cols-1 lg:grid-cols-2 animate-fade-in">
          <MatchScore score={analysis.matchScore || analysis.score || 0} />

          <MissingSkills skills={analysis.missingSkills || []} />

          <Card className="p-5 md:p-6 bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 shadow-xs">
            <h3 className="text-sm md:text-base font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-3.5 flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 text-emerald-500 shrink-0"
                strokeWidth={2.5}
              />
              Matching Strengths
            </h3>

            <ul className="space-y-2.5">
              {(analysis.strengths || []).length > 0 ? (
                (analysis.strengths || []).map((strength, index) => (
                  <li
                    key={`strength-${index}`}
                    className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed list-none pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-emerald-500"
                  >
                    {strength}
                  </li>
                ))
              ) : (
                <p className="text-xs text-slate-400 font-medium italic">
                  No matching strengths found yet.
                </p>
              )}
            </ul>
          </Card>

          <Card className="p-5 md:p-6 bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 shadow-xs">
            <h3 className="text-sm md:text-base font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-3.5 flex items-center gap-2">
              <AlertCircle
                className="h-4 w-4 text-amber-500 shrink-0"
                strokeWidth={2.5}
              />
              Suggested Improvements
            </h3>

            <ul className="space-y-2.5">
              {(analysis.improvements || []).length > 0 ? (
                (analysis.improvements || []).map((item, index) => (
                  <li
                    key={`improvement-${index}`}
                    className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed list-none pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-amber-500"
                  >
                    {item}
                  </li>
                ))
              ) : (
                <p className="text-xs text-slate-400 font-medium italic">
                  No improvement suggestions found yet.
                </p>
              )}
            </ul>
          </Card>

          <Card className="p-5 md:p-6 bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 shadow-xs lg:col-span-2">
            <h3 className="text-sm md:text-base font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-4 pb-2 border-b border-slate-100 dark:border-slate-900">
              ATS Compatibility
            </h3>

            <div className="grid gap-4 sm:grid-cols-2 text-xs md:text-sm">
              <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/20">
                <span className="block font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                  ATS Result
                </span>

                <span className="block font-semibold text-slate-800 dark:text-slate-200 mt-1">
                  {analysis.atsCompatibility || "Not evaluated"}
                </span>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/20">
                <span className="block font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                  Keyword Coverage
                </span>

                <span className="block font-semibold text-slate-800 dark:text-slate-200 tabular-nums mt-1">
                  {analysis.keywordCoverage !== undefined
                    ? `${analysis.keywordCoverage}%`
                    : "Not evaluated"}
                </span>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/20 sm:col-span-2">
                <span className="block font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] mb-1">
                  Recommendation
                </span>

                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  {analysis.recommendation ||
                    "No recommendation available yet."}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default JobMatcher;