// src/components/ai/AIKeywordOptimizer.jsx

import { useState, useMemo } from "react";
import {
  Sparkles,
  Target,
  AlertTriangle,
  CheckCircle2,
  Briefcase,
  Layers,
  HelpCircle,
  RefreshCcw,
  PlusCircle,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { optimizeKeywords } from "@/services/ai.service";

const normalizeKeywordResult = (response) => {
  return (
    response?.data?.data ||
    response?.data ||
    response?.result ||
    response ||
    {}
  );
};

const normalizeArray = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.trim()) return [value];
  return [];
};

const AIKeywordOptimizer = ({
  resumeData,
  jobDescription,
  initialJobDescription = "",
  onJobDescriptionChange,
  onApplyKeywords,
}) => {
  const isControlledJobDescription =
    typeof jobDescription === "string";

  const [localJobDescription, setLocalJobDescription] =
    useState(initialJobDescription);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const currentJobDescription = isControlledJobDescription
    ? jobDescription
    : localJobDescription;

  const handleJobDescriptionChange = (value) => {
    if (!isControlledJobDescription) {
      setLocalJobDescription(value);
    }

    onJobDescriptionChange?.(value);
  };

  const handleAnalyze = async () => {
    if (!currentJobDescription.trim()) {
      setError(
        "Please paste a job description before optimizing keywords."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await optimizeKeywords({
        resumeData,
        jobDescription: currentJobDescription,
      });

      const normalizedResult =
        normalizeKeywordResult(response);

      setResult(normalizedResult);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to optimize keywords. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const coverage = Number(result?.coverage || 0);

  const missingKeywords = normalizeArray(
    result?.missingKeywords ||
      result?.missing ||
      result?.missing_keywords
  );

  const recommendedKeywords = normalizeArray(
    result?.recommendedKeywords ||
      result?.recommended ||
      result?.recommended_keywords ||
      result?.keywords
  );

  const suggestions = normalizeArray(
    result?.suggestions ||
      result?.recommendations ||
      result?.tips
  );

  const coverageTheme = useMemo(() => {
    if (coverage < 45) {
      return {
        bar: "bg-red-500",
        bg: "bg-red-500/10 dark:bg-red-500/5",
        text: "text-red-600 dark:text-red-400",
        border: "border-red-500/20",
        label: "Needs improvement",
      };
    }

    if (coverage < 75) {
      return {
        bar: "bg-amber-500",
        bg: "bg-amber-500/10 dark:bg-amber-500/5",
        text: "text-amber-600 dark:text-amber-400",
        border: "border-amber-500/20",
        label: "Good match",
      };
    }

    return {
      bar: "bg-emerald-500",
      bg: "bg-emerald-500/10 dark:bg-emerald-500/5",
      text: "text-emerald-600 dark:text-emerald-400",
      border: "border-emerald-500/20",
      label: "Strong match",
    };
  }, [coverage]);

  const handleApplyKeywords = () => {
    onApplyKeywords?.({
      missingKeywords,
      recommendedKeywords,
      suggestions,
      result,
    });
  };

  return (
    <Card className="space-y-6 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 dark:border-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <Target className="h-5 w-5 text-primary" />
            AI Keyword Optimizer
          </h3>

          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            Compare your resume with a job description and find missing ATS keywords.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleAnalyze}
          disabled={loading}
          className="h-10 w-full px-5 text-sm font-bold tracking-wide shadow-sm transition-all active:scale-95 sm:w-auto"
        >
          {loading ? (
            <>
              <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
              Optimizing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Optimize Keywords
            </>
          )}
        </Button>
      </div>

      {/* Job Description Input */}
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          <Briefcase className="h-3.5 w-3.5" />
          Target Job Description
        </label>

        <textarea
          rows={7}
          value={currentJobDescription}
          disabled={loading}
          onChange={(e) =>
            handleJobDescriptionChange(e.target.value)
          }
          placeholder="Paste the job description here. The AI will compare it with your resume and suggest missing keywords."
          className="min-h-[140px] w-full resize-none rounded-xl border border-slate-200 bg-background p-4 text-sm font-medium text-slate-800 shadow-none transition-all placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:opacity-50 dark:border-slate-800 dark:text-slate-200"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/10 p-3.5 text-xs font-semibold text-destructive">
          <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <div>{error}</div>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="mt-6 space-y-6 border-t border-slate-100 pt-6 dark:border-slate-900">
          {/* Match Score */}
          <Card
            className={`flex flex-col justify-between gap-4 rounded-xl border p-5 shadow-none md:flex-row md:items-center ${coverageTheme.border} ${coverageTheme.bg}`}
          >
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-slate-500" />
                  Keyword Match Score
                </span>

                <span
                  className={`font-mono text-sm font-bold ${coverageTheme.text}`}
                >
                  {coverageTheme.label} ({coverage}%)
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${coverageTheme.bar}`}
                  style={{
                    width: `${Math.min(
                      Math.max(coverage, 0),
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          </Card>

          {/* Keywords */}
          <div className="grid gap-5 md:grid-cols-2">
            <Card className="space-y-3 rounded-xl border-slate-200/60 bg-slate-50/30 p-4 shadow-none dark:border-slate-800/60 dark:bg-slate-900/10">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2 dark:border-slate-900">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Missing Keywords
                </h4>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {missingKeywords.length > 0 ? (
                  missingKeywords.map((keyword, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="rounded-md border-red-500/20 bg-red-500/5 px-2 py-0.5 text-[11px] font-semibold text-red-600 shadow-none dark:bg-red-500/10 dark:text-red-400"
                    >
                      {keyword}
                    </Badge>
                  ))
                ) : (
                  <p className="py-1 text-xs font-medium italic text-slate-400 dark:text-slate-500">
                    No important missing keywords found.
                  </p>
                )}
              </div>
            </Card>

            <Card className="space-y-3 rounded-xl border-slate-200/60 bg-slate-50/30 p-4 shadow-none dark:border-slate-800/60 dark:bg-slate-900/10">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2 dark:border-slate-900">
                <Sparkles className="h-4 w-4 text-blue-500" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Recommended Keywords
                </h4>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {recommendedKeywords.length > 0 ? (
                  recommendedKeywords.map((keyword, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="rounded-md border-blue-500/20 bg-blue-500/5 px-2 py-0.5 text-[11px] font-semibold text-blue-600 shadow-none dark:bg-blue-500/10 dark:text-blue-400"
                    >
                      {keyword}
                    </Badge>
                  ))
                ) : (
                  <p className="py-1 text-xs font-medium italic text-slate-400 dark:text-slate-500">
                    No additional keyword recommendations found.
                  </p>
                )}
              </div>
            </Card>
          </div>

          {/* Suggestions */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Improvement Suggestions
              </h4>
            </div>

            <ul className="grid gap-2.5">
              {suggestions.length > 0 ? (
                suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/40 p-3 text-xs font-medium leading-relaxed text-slate-600 dark:border-slate-900 dark:bg-slate-900/10 dark:text-slate-400"
                  >
                    <HelpCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400 dark:text-slate-600" />
                    <span>{suggestion}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs font-medium italic text-slate-400 dark:text-slate-500">
                  Your resume already matches the job description well.
                </li>
              )}
            </ul>
          </div>

          {/* Optional Apply Button */}
          {onApplyKeywords && recommendedKeywords.length > 0 && (
            <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-900">
              <Button
                type="button"
                onClick={handleApplyKeywords}
                className="gap-2 text-xs font-bold"
              >
                <PlusCircle className="h-4 w-4" />
                Add Recommended Keywords
              </Button>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};

export default AIKeywordOptimizer;