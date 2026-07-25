// src/components/ai/AICoverLetterGenerator.jsx

import { useState } from "react";
import {
  Sparkles,
  Copy,
  Download,
  RefreshCcw,
  Check,
  Briefcase,
  FileText,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { generateCoverLetter } from "@/services/ai.service";

const extractCoverLetter = (response) => {
  const result =
    response?.coverLetter ||
    response?.data?.coverLetter ||
    response?.data?.data?.coverLetter ||
    response?.data?.result ||
    response?.result ||
    response?.text ||
    response ||
    "";

  return typeof result === "string" ? result : "";
};

const AICoverLetterGenerator = ({
  resumeData,
  initialJobDescription = "",
  initialTone = "professional",
}) => {
  const [jobDescription, setJobDescription] = useState(
    initialJobDescription
  );
  const [tone, setTone] = useState(initialTone);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const candidateName =
    resumeData?.personalInfo?.fullName ||
    resumeData?.personalInfo?.name ||
    resumeData?.name ||
    "candidate";

  const hasResumeData = Boolean(
    resumeData &&
      (
        resumeData?.personalInfo?.fullName ||
        resumeData?.personalInfo?.jobTitle ||
        resumeData?.skills?.length ||
        resumeData?.experience?.length ||
        resumeData?.projects?.length
      )
  );

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      setError(
        "Please paste a job description before generating a cover letter."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await generateCoverLetter({
        resumeData,
        jobDescription,
        tone,
      });

      const generatedCoverLetter = extractCoverLetter(response);

      if (!generatedCoverLetter) {
        throw new Error("AI did not return a valid cover letter.");
      }

      setCoverLetter(generatedCoverLetter);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to generate cover letter. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!coverLetter) return;

    try {
      await navigator.clipboard.writeText(coverLetter);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy cover letter:", err);
    }
  };

  const handleDownload = () => {
    if (!coverLetter) return;

    const blob = new Blob([coverLetter], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const sanitizedName = candidateName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    link.href = url;
    link.download = `${sanitizedName || "candidate"}-cover-letter.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <Card className="space-y-6 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 dark:border-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Cover Letter Generator
          </h3>

          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            Generate a tailored cover letter using your resume details and a job description.
          </p>
        </div>

        <div>
          {hasResumeData ? (
            <Badge
              variant="outline"
              className="gap-1.5 whitespace-nowrap rounded-md border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 font-semibold text-emerald-600 shadow-none dark:text-emerald-400"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Resume connected
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="gap-1.5 whitespace-nowrap rounded-md border-amber-500/20 bg-amber-500/10 px-2.5 py-1 font-semibold text-amber-600 shadow-none dark:text-amber-400"
            >
              <AlertCircle className="h-3.5 w-3.5" />
              Resume data missing
            </Badge>
          )}
        </div>
      </div>

      {/* Tone and Generate Button */}
      <div className="grid items-end gap-5 md:grid-cols-3">
        <div className="space-y-2 md:col-span-1">
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            <FileText className="h-3.5 w-3.5" />
            Writing Tone
          </label>

          <select
            value={tone}
            disabled={loading}
            onChange={(e) => setTone(e.target.value)}
            className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 bg-background px-3 text-sm font-semibold tracking-wide text-slate-700 shadow-none transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:opacity-50 dark:border-slate-800 dark:text-slate-300"
          >
            <option value="professional">Professional</option>
            <option value="formal">Formal</option>
            <option value="friendly">Friendly</option>
            <option value="executive">Executive</option>
          </select>
        </div>

        <div className="flex justify-end md:col-span-2">
          <Button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="h-10 w-full px-6 text-sm font-bold tracking-wide shadow-sm transition-all active:scale-95 md:w-auto"
          >
            {loading ? (
              <>
                <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                {coverLetter
                  ? "Regenerate Cover Letter"
                  : "Generate Cover Letter"}
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Job Description */}
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          <Briefcase className="h-3.5 w-3.5" />
          Target Job Description
        </label>

        <textarea
          rows={7}
          value={jobDescription}
          disabled={loading}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here. The AI will use it to tailor your cover letter."
          className="min-h-[140px] w-full resize-none rounded-xl border border-slate-200 bg-background p-4 text-sm font-medium text-slate-800 shadow-none transition-all placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:opacity-50 dark:border-slate-800 dark:text-slate-200"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/10 p-3.5 text-xs font-semibold text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <div>{error}</div>
        </div>
      )}

      {/* Generated Cover Letter */}
      {coverLetter && (
        <div className="mt-6 space-y-4 border-t border-slate-100 pt-6 dark:border-slate-900">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Generated Cover Letter
            </h4>
          </div>

          <textarea
            rows={16}
            readOnly
            value={coverLetter}
            className="w-full resize-none rounded-xl border border-dashed border-slate-200/80 bg-slate-50/50 p-6 font-sans text-sm font-medium leading-relaxed text-slate-800 focus-visible:outline-none dark:border-slate-800/80 dark:bg-slate-900/20 dark:text-slate-200"
          />

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCopy}
              className="h-9 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4 text-emerald-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4 text-slate-500" />
                  Copy Cover Letter
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleDownload}
              className="h-9 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
            >
              <Download className="mr-2 h-4 w-4 text-slate-500" />
              Download .txt
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleGenerate}
              disabled={loading}
              className="ml-auto h-9 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
            >
              <RefreshCcw
                className={`mr-2 h-3.5 w-3.5 text-slate-500 ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Regenerate
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

export default AICoverLetterGenerator;