// src/pages/AIToolsPage.jsx

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import {
  Sparkles,
  BarChart3,
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  ChevronDown
} from "lucide-react";

import PageHeader from "@/components/common/PageHeader";

import AISummaryGenerator from "@/components/ai/AISummaryGenerator";
import AIResumeSuggestions from "@/components/ai/AIResumeSuggestions";
import AIKeywordOptimizer from "@/components/ai/AIKeywordOptimizer";
import AICoverLetterGenerator from "@/components/ai/AICoverLetterGenerator";
import AIUsageStats from "@/components/ai/AIUsageStats";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import resumeService from "@/services/resume.service";
import { useResumeStore } from "@/store/resumeStore";

const emptyResume = {
  title: "Untitled Resume",

  template: "modern",
  templateId: "modern",
  templateKey: "modern",

  personalInfo: {
    profileImage: null,
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    summary: "",
  },

  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
};

const getResumeId = (resume = {}) => {
  return resume?._id || resume?.id || "";
};

const extractResumes = (response) => {
  const possibleArrays = [
    response,
    response?.resumes,
    response?.data,
    response?.data?.resumes,
    response?.data?.data,
    response?.data?.data?.resumes,
    response?.results,
    response?.data?.results,
  ];

  const resumesArray = possibleArrays.find(Array.isArray);

  return resumesArray || [];
};

const normalizeResume = (resume = {}, template = "modern") => {
  const selectedTemplate =
    resume?.template ||
    resume?.templateId ||
    resume?.templateKey ||
    template ||
    "modern";

  return {
    ...emptyResume,
    ...(resume || {}),

    _id: resume?._id || resume?.id || "",
    id: resume?.id || resume?._id || "",

    title: resume?.title || "Untitled Resume",

    template: selectedTemplate,
    templateId: resume?.templateId || selectedTemplate,
    templateKey: resume?.templateKey || selectedTemplate,

    personalInfo: {
      ...emptyResume.personalInfo,
      ...(resume?.personalInfo || {}),
    },

    education: Array.isArray(resume?.education)
      ? resume.education
      : [],

    experience: Array.isArray(resume?.experience)
      ? resume.experience
      : [],

    skills: Array.isArray(resume?.skills)
      ? resume.skills
      : [],

    projects: Array.isArray(resume?.projects)
      ? resume.projects
      : [],

    certifications: Array.isArray(resume?.certifications)
      ? resume.certifications
      : [],
  };
};

const AIToolsPage = () => {
  const activeResume = useResumeStore((state) => state.resume);
  const activeTemplate = useResumeStore((state) => state.template);

  const [selectedResumeId, setSelectedResumeId] = useState("");

  const {
    data: resumes = [],
    isLoading: resumesLoading,
    isError: resumesError,
  } = useQuery({
    queryKey: ["resumes", "ai-tools"],
    queryFn: async () => {
      const response = await resumeService.getResumes();
      return extractResumes(response);
    },
  });

  useEffect(() => {
    if (selectedResumeId || resumes.length === 0) return;

    const activeResumeId = getResumeId(activeResume);

    const activeResumeExists = resumes.some(
      (resume) => getResumeId(resume) === activeResumeId
    );

    if (activeResumeId && activeResumeExists) {
      setSelectedResumeId(activeResumeId);
      return;
    }

    setSelectedResumeId(getResumeId(resumes[0]));
  }, [activeResume, resumes, selectedResumeId]);

  const selectedResume = useMemo(() => {
    if (!resumes.length) {
      return activeResume || emptyResume;
    }

    return (
      resumes.find(
        (resume) => getResumeId(resume) === selectedResumeId
      ) ||
      activeResume ||
      resumes[0] ||
      emptyResume
    );
  }, [activeResume, resumes, selectedResumeId]);

  const resumeData = useMemo(() => {
    return normalizeResume(selectedResume, activeTemplate);
  }, [selectedResume, activeTemplate]);

  const hasResumeData = Boolean(
    resumeData?.personalInfo?.fullName ||
      resumeData?.personalInfo?.jobTitle ||
      resumeData?.personalInfo?.summary ||
      resumeData?.skills?.length ||
      resumeData?.experience?.length ||
      resumeData?.projects?.length
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title="AI Tools"
        description="Generate resume summaries, improve your resume, optimize keywords, and create cover letters using AI."
        icon={Sparkles}
      />

      <Card className="space-y-5 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              Resume Context
            </h2>

            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Select which resume should be used by the AI tools below.
            </p>
          </div>

          {hasResumeData ? (
            <Badge
              variant="outline"
              className="w-fit gap-1.5 border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Resume data connected
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="w-fit gap-1.5 border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
            >
              <AlertCircle className="h-3.5 w-3.5" />
              Resume data missing
            </Badge>
          )}
        </div>

        <div className="max-w-xl space-y-2">
          <label
            htmlFor="ai-tools-resume-select"
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400"
          >
            <FileText className="h-3.5 w-3.5" />
            Select Resume
          </label>

          <div className="relative">
            <select
              id="ai-tools-resume-select"
              value={selectedResumeId}
              onChange={(event) =>
                setSelectedResumeId(event.target.value)
              }
              disabled={resumesLoading || resumes.length === 0}
              className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-12 text-sm font-semibold
                    text-slate-800 shadow-sm outline-none transition-all duration-200 hover:border-slate-300 focus:border-primary/60
                    focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400
                    disabled:opacity-70 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-slate-700
                   dark:disabled:bg-slate-900 dark:disabled:text-slate-500">
                    
              {resumes.length === 0 ? (
                <option value="" className="bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-200">
                  No saved resumes found
                </option>
              ) : (
                resumes.map((resume) => {
                  const resumeId = getResumeId(resume);

                  return (
                    <option
                      key={resumeId}
                      value={resumeId}
                      className="bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100"
                    >
                      {resume?.title ||
                        resume?.personalInfo?.fullName ||
                        "Untitled Resume"}
                    </option>
                  );
                })
              )}
            </select>

            {resumesLoading ? (
              <Loader2 className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-slate-400" />
            ) : (
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            )}
          </div>

          {resumesError && (
            <p className="text-xs font-semibold text-destructive">
              Failed to load resumes. The AI tools will use your current resume data if available.
            </p>
          )}
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <AISummaryGenerator resumeData={resumeData} />

        <AIResumeSuggestions resumeData={resumeData} />

        <AIKeywordOptimizer resumeData={resumeData} />

        <AICoverLetterGenerator resumeData={resumeData} />
      </div>

      <Card className="p-6">
        <div className="mb-4 flex items-center gap-3">
          <BarChart3 className="h-5 w-5 text-primary" />

          <h2 className="text-lg font-semibold">
            AI Usage
          </h2>
        </div>

        <AIUsageStats />
      </Card>
    </div>
  );
};

export default AIToolsPage;