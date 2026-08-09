// src/components/ai/AISummaryGenerator.jsx

import { useState } from "react";
import {
  Sparkles,
  Copy,
  RefreshCcw,
  Check,
  FileText,
  AlertTriangle,
  FileEdit,
  Quote,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { generateSummary } from "@/services/ai.service";

const AISummaryGenerator = ({ resumeData, onApply }) => {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setError("");

      const normalizedSkills = (resumeData?.skills || [])
        .map((skill) => {
          if (typeof skill === "string") {
            return skill;
          }

          return (skill?.name || skill?.title || skill?.skill || skill?.label || "");
        }).filter(Boolean);

      const response = await generateSummary({
        resumeId: resumeData?._id || resumeData?.id,
        resume: resumeData,
        name: resumeData?.personalInfo?.fullName || "",
        targetRole:
          resumeData?.personalInfo?.jobTitle ||
          resumeData?.targetRole ||
          "",
        skills: normalizedSkills,
        experience: resumeData?.experience || [],
        education: resumeData?.education || [],
        projects: resumeData?.projects || [],
        certifications: resumeData?.certifications || [],
        currentSummary:
          resumeData?.personalInfo?.summary || "",
      });

    //console.log("===== FRONTEND SUMMARY RESPONSE =====");
    //console.log(response);

      const generatedSummary =
        response?.data ||
        response?.output ||
        response?.summary ||
        "";

          //console.log("===== EXTRACTED SUMMARY ====="); 
          //console.log(generatedSummary); 
          //console.log("======================================");

      if (!generatedSummary) {
        throw new Error(
          "AI generated a response, but no summary was returned."
        );
      }

      setSummary( typeof generatedSummary === "string" ? generatedSummary.trim() : "" );
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to generate summary. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!summary) return;

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy summary:", err);
    }
  };

  return (
    <Card className="space-y-6 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 dark:border-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <FileText className="h-5 w-5 text-primary" />
            AI Summary Generator
          </h3>

          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            Generate a professional resume summary based on your current resume details.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="h-10 w-full px-5 text-sm font-bold tracking-wide shadow-sm transition-all active:scale-95 sm:w-auto"
        >
          {loading ? (
            <>
              <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              {summary ? "Regenerate Summary" : "Generate Summary"}
            </>
          )}
        </Button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/10 p-3.5 text-xs font-semibold text-destructive">
          <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <div>{error}</div>
        </div>
      )}

      {/* Generated Summary Output */}
      <div className="relative min-h-[180px]">
        {summary || loading ? (
          <div className="relative">
            <div className="pointer-events-none absolute left-3 top-3 text-slate-300 dark:text-slate-700">
              <Quote className="h-4 w-4 rotate-180" />
            </div>

            <textarea
              value={summary}
              readOnly
              rows={7}
              placeholder={
                loading
                  ? "Generating your professional summary..."
                  : ""
              }
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/10 p-5 pl-10 text-xs font-medium leading-relaxed text-slate-800 transition-all focus:outline-none dark:border-slate-800 dark:bg-slate-900/5 dark:text-slate-200 sm:text-sm"
            />
          </div>
        ) : (
          <div className="mx-auto max-w-xl space-y-4 rounded-xl border border-dashed border-slate-200 p-10 text-center dark:border-slate-800">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
              <FileEdit className="h-5 w-5 text-slate-400 dark:text-slate-500" />
            </div>

            <div className="space-y-1.5">
              <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
                No summary generated yet
              </h4>

              <p className="mx-auto max-w-xs text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                Click Generate Summary to create a short professional summary from your resume details.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      {summary && !loading && (
        <div className="flex flex-col justify-end gap-2.5 border-t border-slate-100 pt-2 dark:border-slate-900 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="outline"
            onClick={handleCopy}
            className="order-3 h-10 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 sm:order-1"
          >
            {copied ? (
              <>
                <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" />
                Copied
              </>
            ) : (
              <>
                <Copy className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
                Copy Summary
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleGenerate}
            disabled={loading}
            className="order-2 h-10 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
          >
            <RefreshCcw className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
            Regenerate
          </Button>

          <Button
            type="button"
            onClick={() => onApply?.(summary)}
            className="order-1 h-10 px-5 text-xs font-bold tracking-wide shadow-sm sm:order-3"
          >
            Use in Resume
          </Button>
        </div>
      )}
    </Card>
  );
};

export default AISummaryGenerator;