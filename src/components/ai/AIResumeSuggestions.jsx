// src/components/ai/AIResumeSuggestions.jsx

import { useState } from "react";
import {
  Sparkles,
  RefreshCcw,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Lightbulb,
  Info,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { generateSuggestions } from "@/services/ai.service";

const normalizeSuggestions = (response) => {
  const possibleSuggestions =
    response?.suggestions ||
    response?.data?.suggestions ||
    response?.data?.data?.suggestions ||
    response?.data?.result ||
    response?.result ||
    response ||
    [];

  if (Array.isArray(possibleSuggestions)) {
    return possibleSuggestions;
  }

  if (typeof possibleSuggestions === "string") {
    return [possibleSuggestions];
  }

  return [];
};

const getSuggestionTitle = (suggestion, index) => {
  if (typeof suggestion === "string") {
    return `Suggestion ${index + 1}`;
  }

  return (
    suggestion?.title ||
    suggestion?.section ||
    suggestion?.type ||
    `Suggestion ${index + 1}`
  );
};

const getSuggestionDescription = (suggestion) => {
  if (typeof suggestion === "string") {
    return suggestion;
  }

  return (
    suggestion?.message ||
    suggestion?.description ||
    suggestion?.suggestion ||
    suggestion?.text ||
    "No description available."
  );
};

const AIResumeSuggestions = ({ resumeData }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError("");

     const response = await generateSuggestions({resumeData,});

      const normalizedSuggestions = normalizeSuggestions(response);

      setSuggestions(normalizedSuggestions);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to analyze resume. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="space-y-6 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 dark:border-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <FileText className="h-5 w-5 text-primary" />
            AI Resume Suggestions
          </h3>

          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            Get AI-powered suggestions to improve your resume content, structure, and ATS score.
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
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              {suggestions.length > 0
                ? "Analyze Again"
                : "Analyze Resume"}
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

      {/* Empty State */}
      {!loading && suggestions.length === 0 && (
        <div className="mx-auto my-4 max-w-xl space-y-4 rounded-xl border border-dashed border-slate-200 p-10 text-center dark:border-slate-800">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
            <Lightbulb className="h-6 w-6 text-slate-400 dark:text-slate-500" />
          </div>

          <div className="space-y-1.5">
            <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
              No suggestions yet
            </h4>

            <p className="mx-auto max-w-sm text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Click Analyze Resume to get suggestions for improving your resume summary, skills, experience, projects, and keywords.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleAnalyze}
            disabled={loading}
            className="h-9 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
          >
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            Get AI Suggestions
          </Button>
        </div>
      )}

      {/* Suggestions List */}
      {suggestions.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-900">
            <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              <Info className="h-3.5 w-3.5" />
              Suggestions ({suggestions.length})
            </h4>
          </div>

          <div className="grid gap-3.5">
            {suggestions.map((suggestion, index) => {
              const titleText = getSuggestionTitle(
                suggestion,
                index
              );

              const descriptionText =
                getSuggestionDescription(suggestion);

              const categoryType =
                typeof suggestion === "object"
                  ? suggestion?.type ||
                    suggestion?.category ||
                    suggestion?.section
                  : "";

              return (
                <div
                  key={index}
                  className="group flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/30 p-4 shadow-none transition-all hover:border-slate-200/80 hover:bg-slate-50/70 dark:border-slate-900 dark:bg-slate-900/10 dark:hover:border-slate-800/80 dark:hover:bg-slate-900/20"
                >
                  <div className="mt-0.5 flex-shrink-0 rounded-full bg-emerald-500/10 p-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-200">
                        {titleText}
                      </p>

                      {categoryType && (
                        <Badge
                          variant="secondary"
                          className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider opacity-80 shadow-none"
                        >
                          {categoryType}
                        </Badge>
                      )}
                    </div>

                    <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
                      {descriptionText}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-end pt-2">
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={handleAnalyze}
              className="h-9 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
            >
              <RefreshCcw
                className={`mr-2 h-3.5 w-3.5 text-slate-500 ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Refresh Suggestions
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

export default AIResumeSuggestions;