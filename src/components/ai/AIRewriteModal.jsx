// src/components/ai/AIRewriteModal.jsx

import { useEffect, useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  RefreshCcw,
  AlertTriangle,
  Wand2,
  FileText,
  Languages,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { rewriteContent } from "@/services/ai.service";

const extractRewrittenText = (response) => {
  const result =
    response?.rewrittenText ||
    response?.data?.rewrittenText ||
    response?.data?.data?.rewrittenText ||
    response?.data?.result ||
    response?.result ||
    response?.text ||
    response ||
    "";

  return typeof result === "string" ? result : "";
};

const AIRewriteModal = ({
  open,
  onClose,
  onOpenChange,
  content = "",
  originalText = "",
  type = "summary",
  sectionType,
  onApply,
}) => {
  const [tone, setTone] = useState("professional");
  const [loading, setLoading] = useState(false);
  const [rewrittenText, setRewrittenText] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const sourceText = originalText || content || "";
  const rewriteType = sectionType || type;

  const handleModalChange = (nextOpen) => {
    if (!nextOpen) {
      onClose?.();
    }

    onOpenChange?.(nextOpen);
  };

  useEffect(() => {
    if (open) {
      setRewrittenText("");
      setCopied(false);
      setError("");
    }
  }, [open, sourceText, rewriteType]);

  const handleRewrite = async () => {
    if (!sourceText.trim()) {
      setError("Please add some text before using AI rewrite.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await rewriteContent({
        content: sourceText,
        type: rewriteType,
        tone,
      });

      const result = extractRewrittenText(response);

      if (!result) {
        throw new Error("AI did not return rewritten text.");
      }

      setRewrittenText(result);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to rewrite this text. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!rewrittenText) return;

    try {
      await navigator.clipboard.writeText(rewrittenText);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy rewritten text:", err);
    }
  };

  const handleApply = () => {
    if (!rewrittenText) return;

    onApply?.(rewrittenText);
    handleModalChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleModalChange}
    >
      <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto rounded-2xl border-slate-200/80 bg-white p-6 shadow-xl dark:border-slate-800/80 dark:bg-slate-950">
        <DialogHeader className="space-y-1 border-b border-slate-100 pb-4 dark:border-slate-900">
          <DialogTitle className="flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <Wand2 className="h-5 w-5 text-primary" />
            AI Rewrite Assistant
          </DialogTitle>

          <DialogDescription className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
            Rewrite your resume text to make it clearer, stronger, and more professional.
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/10 p-3.5 text-xs font-semibold text-destructive">
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <div>{error}</div>
          </div>
        )}

        <div className="grid items-stretch gap-5 md:grid-cols-2">
          <div className="flex flex-col space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              <FileText className="h-3.5 w-3.5" />
              Original Text
            </label>

            <div className="relative min-h-[260px] flex-1 md:min-h-[340px]">
              <textarea
                value={sourceText}
                readOnly
                placeholder="No text selected for rewriting."
                className="h-full w-full resize-none rounded-xl border border-slate-100 bg-slate-50/40 p-4 text-xs font-medium leading-relaxed text-slate-500 focus:outline-none dark:border-slate-900 dark:bg-slate-900/10 dark:text-slate-400 sm:text-sm"
              />
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Rewritten Text
            </label>

            <div className="relative min-h-[260px] flex-1 md:min-h-[340px]">
              {rewrittenText ? (
                <textarea
                  value={rewrittenText}
                  readOnly
                  className="h-full w-full resize-none rounded-xl border border-slate-200 bg-background p-4 text-xs font-medium leading-relaxed text-slate-800 focus:outline-none dark:border-slate-800 dark:text-slate-200 sm:text-sm"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center space-y-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/10 p-6 text-center dark:border-slate-800 dark:bg-slate-900/5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
                    <Wand2 className="h-4 w-4 text-slate-400" />
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      No rewritten version yet
                    </p>

                    <p className="mx-auto max-w-[220px] text-[11px] font-medium leading-normal text-slate-400 dark:text-slate-500">
                      Choose a tone and click Rewrite with AI to generate a better version.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-900 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500">
              <Languages className="h-4 w-4" />
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Rewrite Tone
              </span>

              <select
                value={tone}
                disabled={loading}
                onChange={(e) => setTone(e.target.value)}
                className="cursor-pointer bg-transparent py-0.5 pr-4 text-xs font-bold text-slate-700 focus:outline-none dark:text-slate-300"
              >
                <option
                  value="professional"
                  className="bg-white dark:bg-slate-950"
                >
                  Professional
                </option>

                <option
                  value="technical"
                  className="bg-white dark:bg-slate-950"
                >
                  Technical
                </option>

                <option
                  value="executive"
                  className="bg-white dark:bg-slate-950"
                >
                  Executive
                </option>

                <option
                  value="friendly"
                  className="bg-white dark:bg-slate-950"
                >
                  Friendly
                </option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2">
            {rewrittenText && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCopy}
                  className="h-10 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  {copied ? (
                    <>
                      <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
                      Copy Text
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleRewrite}
                  disabled={loading}
                  className="h-10 border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  <RefreshCcw
                    className={`mr-1.5 h-3.5 w-3.5 text-slate-400 ${
                      loading ? "animate-spin" : ""
                    }`}
                  />
                  Regenerate
                </Button>
              </>
            )}

            <Button
              type="button"
              onClick={rewrittenText ? handleApply : handleRewrite}
              disabled={loading}
              className="h-10 px-5 text-xs font-bold tracking-wide shadow-sm"
            >
              {loading ? (
                <>
                  <RefreshCcw className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  Rewriting...
                </>
              ) : rewrittenText ? (
                <>Use This Version</>
              ) : (
                <>
                  <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                  Rewrite with AI
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AIRewriteModal;