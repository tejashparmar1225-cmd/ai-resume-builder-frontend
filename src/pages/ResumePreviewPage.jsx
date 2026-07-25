// src/pages/ResumePreviewPage.jsx

import { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, AlertCircle, FileDown, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import ResumePreview from "@/components/resume/ResumePreview";
import ResumeToolbar from "@/components/resume/ResumeToolbar";
import ATSScoreCard from "@/components/resume/ATSScoreCard";

import AIResumeSuggestions from "@/components/ai/AIResumeSuggestions";
import ResumeSkeleton from "@/components/loaders/ResumeSkeleton";
import ErrorState from "@/components/common/ErrorState";

import resumeService from "@/services/resume.service";
import { calculateATSScore } from "@/utils/atsCalculator";
import { exportResumePDF } from "@/utils/exportPDF";

const ResumePreviewPage = () => {
  const { resumeId } = useParams();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isExporting, setIsExporting] = useState(false);

  // Synchronize component data profiles on mounting lifecycle shifts
  useEffect(() => {
    let isCurrentFetch = true;

    const fetchResume = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await resumeService.getResumeById(resumeId);
        
        // Dynamic fallback capture layers for unpredictable multi-tier payloads
        const resumeData =
          response?.resume ||
          response?.data?.resume ||
          response?.data?.data?.resume ||
          response?.data ||
          response;

        if (isCurrentFetch) {
          setResume(resumeData);
        }
      } catch (err) {
        if (isCurrentFetch) {
          setError(err?.message || "Could not retrieve document values from servers.");
          console.error("Resume payload recovery exception:", err);
        }
      } finally {
        if (isCurrentFetch) {
          setLoading(false);
        }
      }
    };

    fetchResume();

    return () => {
      isCurrentFetch = false;
    };
  }, [resumeId]);

  // Derive structural ATS analytical attributes using memoization to bypass state clutter
  const atsAnalysis = useMemo(() => {
    if (!resume) return { score: 0, suggestions: [] };
    const analysis = calculateATSScore(resume);
    return {
      score: analysis?.score || 0,
      suggestions: analysis?.suggestions || [],
    };
  }, [resume]);

  // Extract template layouts safely
  const activeTemplateId = useMemo(() => {
    if (!resume) return "modern";
    return (
      resume.templateConfig?.id ||
      resume.templateConfig?.slug ||
      resume.templateId ||
      resume.templateSlug ||
      resume.template ||
      "modern"
    );
  }, [resume]);

  const handleExportPDF = async () => {
    if (!resume || isExporting) return;

    try {
      setIsExporting(true);
      await exportResumePDF("resume-preview", `${resume.title || "resume"}.pdf`);
    } catch (err) {
      console.error("Critical rendering viewport exception during PDF generation:", err);
    } finally {
      setIsExporting(false);
    }
  };

  // 1. Full Page Skeleton Fallback
  if (loading) {
    return (
      <div className="p-4 sm:p-6 max-w-7xl mx-auto">
        <ResumeSkeleton />
      </div>
    );
  }

  // 2. Explicit Database Connection Intercept
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6 max-w-md mx-auto">
        <ErrorState
          title="Network Request Error"
          description={error}
          actionLabel="Retry Connection"
          onAction={() => window.location.reload()}
        />
      </div>
    );
  }

  // 3. Document Absence Fallback Layout
  if (!resume) {
    return (
      <div className="flex justify-center items-center min-h-[65vh] p-4 text-center">
        <div className="max-w-sm space-y-4 animate-in fade-in duration-200">
          <div className="mx-auto rounded-full bg-muted w-12 h-12 flex items-center justify-center text-muted-foreground">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Resume Not Found</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The requested asset parameter index mapping doesn't exist, or has been purged from data-tables.
            </p>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link to="/dashboard/resume-builder">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to Portfolio
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 max-w-7xl mx-auto animate-in fade-in duration-300">
      
      {/* Structural Management Control Toolbar Bar */}
      <ResumeToolbar
        resume={resume}
        isExporting={isExporting}
        onExportPDF={handleExportPDF}
      />

      {/* Analytics Dashboard Matrix Blocks */}
      <div className="grid gap-6 lg:grid-cols-3 items-start">
        <div className="lg:sticky lg:top-6">
          <ATSScoreCard score={atsAnalysis.score} />
        </div>

        <div className="lg:col-span-2">
          <AIResumeSuggestions suggestions={atsAnalysis.suggestions} />
        </div>
      </div>

      {/* Target Render Blueprint Sub-Canvas Frame */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Live Preview Target Frame
          </span>
          {isExporting && (
            <span className="text-xs font-medium text-primary flex items-center gap-1.5 animate-pulse">
              <Loader2 className="h-3 w-3 animate-spin" /> Preparing layout nodes...
            </span>
          )}
        </div>

        <div
          id="resume-preview"
          className="bg-background rounded-xl border border-muted/80 p-4 sm:p-8 md:p-12 shadow-sm transition-shadow hover:shadow-md relative overflow-hidden"
        >
          <ResumePreview 
            template={activeTemplateId} 
            resumeData={resume} 
          />
        </div>
      </div>
    </div>
  );
};

export default ResumePreviewPage;