
// src/components/ai/AIResumeSuggestions.jsx

import { useState } from "react";
import {
  Sparkles,
  RefreshCcw,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  Info,
  Target,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { generateSuggestions } from "@/services/ai.service";

/* ==========================
   NORMALIZE AI RESPONSE
========================== */

const normalizeAIResponse = (response) => {
  const data =
    response?.data ||
    response?.result ||
    response ||
    {};

  return {
    overallScore: data?.overallScore ?? 0,
    summary: data?.summary || "",
    suggestions: Array.isArray(data?.suggestions)
      ? data.suggestions
      : [],
  };
};

/* ==========================
   SUGGESTION HELPERS
========================== */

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
    suggestion?.description ||
    suggestion?.message ||
    suggestion?.suggestion ||
    suggestion?.text ||
    "No description available."
  );
};

const getSuggestionCategory = (suggestion) => {
  if (typeof suggestion !== "object") {
    return "";
  }

  return (
    suggestion?.category ||
    suggestion?.type ||
    suggestion?.section ||
    ""
  );
};

/* ==========================
   COMPONENT
========================== */

const AIResumeSuggestions = ({ resumeData }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [analysis, setAnalysis] = useState({
    overallScore: 0,
    summary: "",
    suggestions: [],
  });

  /* ==========================
     ANALYZE RESUME
  ========================== */

  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await generateSuggestions({
        resumeData,
      });

      const normalizedResponse =
        normalizeAIResponse(response);

      setAnalysis(normalizedResponse);
    } catch (err) {
      console.error(
        "AI Resume Suggestions Error:",
        err
      );

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to analyze resume. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const {
    overallScore,
    summary,
    suggestions,
  } = analysis;

  return (
    <Card className="space-y-6 p-5 sm:p-6">

      {/* ==========================
          HEADER
      ========================== */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-500" />

            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
              AI Resume Suggestions
            </h3>
          </div>

          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            Get AI-powered suggestions to improve your
            resume content, structure, and ATS score.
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

      {/* ==========================
          ERROR
      ========================== */}

      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/10 p-3.5 text-xs font-semibold text-destructive">
          <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />

          <div>{error}</div>
        </div>
      )}

      {/* ==========================
          EMPTY STATE
      ========================== */}

      {!loading &&
        suggestions.length === 0 &&
        !summary && (
          <div className="mx-auto my-4 max-w-xl space-y-4 rounded-xl border border-dashed border-slate-200 p-10 text-center dark:border-slate-800">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
              <Lightbulb className="h-6 w-6 text-slate-400 dark:text-slate-500" />
            </div>

            <div className="space-y-1.5">
              <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
                No suggestions yet
              </h4>

              <p className="mx-auto max-w-sm text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                Click Analyze Resume to get AI-powered
                suggestions for improving your resume.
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

      {/* ==========================
          AI RESULT
      ========================== */}

      {!loading &&
        (summary || suggestions.length > 0) && (
          <div className="space-y-6">

            {/* ==========================
                SCORE + SUMMARY
            ========================== */}

            <div className="grid gap-4 md:grid-cols-[180px_1fr]">

              {/* SCORE */}

              <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-slate-50/50 p-5 dark:border-slate-900 dark:bg-slate-900/20">

                <div className="mb-2 flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-purple-500" />

                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Overall Score
                  </span>
                </div>

                <div className="text-4xl font-black text-slate-900 dark:text-slate-100">
                  {overallScore}
                  <span className="text-lg text-slate-400">
                    /100
                  </span>
                </div>
              </div>

              {/* SUMMARY */}

              <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-5 dark:border-slate-900 dark:bg-slate-900/20">

                <h4 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  <Info className="h-3.5 w-3.5" />
                  AI Summary
                </h4>

                <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                  {summary || "No summary available."}
                </p>
              </div>
            </div>

            {/* ==========================
                SUGGESTIONS HEADER
            ========================== */}

            {suggestions.length > 0 && (
              <div className="space-y-4">

                <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-900">

                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    <Info className="h-3.5 w-3.5" />

                    Suggestions ({suggestions.length})
                  </h4>

                </div>

                {/* ==========================
                    SUGGESTIONS LIST
                ========================== */}

                <div className="grid gap-3.5">

                  {suggestions.map(
                    (suggestion, index) => {
                      const titleText =
                        getSuggestionTitle(
                          suggestion,
                          index
                        );

                      const descriptionText =
                        getSuggestionDescription(
                          suggestion
                        );

                      const categoryType =
                        getSuggestionCategory(
                          suggestion
                        );

                      return (
                        <div
                          key={index}
                          className="group flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/30 p-4 transition-all hover:border-slate-200/80 hover:bg-slate-50/70 dark:border-slate-900 dark:bg-slate-900/10 dark:hover:border-slate-800/80 dark:hover:bg-slate-900/20"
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
                    }
                  )}

                </div>

                {/* ==========================
                    REFRESH
                ========================== */}

                <div className="flex items-center justify-end pt-2">

                  <Button
                    type="button"
                    variant="outline"
                    disabled={loading}
                    onClick={handleAnalyze}
                    className="h-9 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  >
                    <RefreshCcw className="mr-2 h-3.5 w-3.5 text-slate-500" />

                    Refresh Suggestions
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
    </Card>
  );
};

export default AIResumeSuggestions;
