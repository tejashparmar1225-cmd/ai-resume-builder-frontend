import { forwardRef, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { ZoomIn, ZoomOut, Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import ModernTemplate from "./templates/ModernTemplate";
import ProfessionalTemplate from "./templates/ProfessionalTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";
import CreativeTemplate from "./templates/CreativeTemplate";
import ExecutiveTemplate from "./templates/ExecutiveTemplate";

const templateComponents = {
  modern: ModernTemplate,
  professional: ProfessionalTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
};

/*
const normalizeTemplateKey = (template) => {
  if (!template) return "modern";

  if (typeof template === "string") {
    return template.toLowerCase();
  }

  return (
    template.slug ||
    template.id ||
    template.name ||
    "modern"
  ).toLowerCase();
}; */

const normalizeTemplateKey = (template) => {
  if (!template) return "";

  if (typeof template === "string") {
    return template.toLowerCase().trim();
  }

  return (
    template.templateKey ||
    template.templateId ||
    template.slug ||
    template.id ||
    template.name ||
    ""
  )
    .toString()
    .toLowerCase()
    .trim();
};

const ResumePreview = forwardRef(
  (
    {
      resumeData,
      resume,
      template,
      showToolbar = true,
      printMode = false,
      onPrint,
    },
    ref
  ) => {
    const [zoom, setZoom] = useState(100);

    const finalResumeData = resumeData || resume || {};

    /*
    const templateKey = normalizeTemplateKey(
      finalResumeData.template ||
      finalResumeData.templateId ||
      finalResumeData.templateSlug ||
      finalResumeData.templateConfig?.id ||
      finalResumeData.templateConfig?.slug ||
      finalResumeData.templateConfig?.name ||
      template
    ); */

    const templateKey =
      normalizeTemplateKey(template) ||
      normalizeTemplateKey(finalResumeData.template) ||
      normalizeTemplateKey(finalResumeData.templateId) ||
      normalizeTemplateKey(finalResumeData.templateKey) ||
      normalizeTemplateKey(finalResumeData.templateSlug) ||
      normalizeTemplateKey(finalResumeData.templateConfig?.templateKey) ||
      normalizeTemplateKey(finalResumeData.templateConfig?.templateId) ||
      normalizeTemplateKey(finalResumeData.templateConfig?.id) ||
      normalizeTemplateKey(finalResumeData.templateConfig?.slug) ||
      normalizeTemplateKey(finalResumeData.templateConfig?.name) ||
      "modern";
    
    const previewResumeData = {
      ...finalResumeData,
      template: templateKey,
      templateId: templateKey,
      templateKey,
      templateConfig: {
        ...(finalResumeData.templateConfig || {}),
        id: templateKey,
        templateId: templateKey,
        templateKey,
      },
    };

    const SelectedTemplate = useMemo(() => {
      return templateComponents[templateKey] || ModernTemplate;
    }, [templateKey]);

    const zoomIn = () => {
      setZoom((prev) => Math.min(prev + 10, 200));
    };

    const zoomOut = () => {
      setZoom((prev) => Math.max(prev - 10, 60));
    };

    const handlePrint = () => {
      if (typeof onPrint === "function") {
        onPrint();
        return;
      }
      window.print();
    };

    const effectiveShowToolbar = showToolbar && !printMode;
    const effectiveZoom = printMode ? 100 : zoom;

    return (
      <div className={printMode ? "resume-preview-print" : "space-y-4"}>
        
        {/* Controls Toolbar Layer */}
        {effectiveShowToolbar && (
          <Card className="p-4 no-print border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-50">
                  Resume Preview
                </h3>
                <p className="text-sm text-muted-foreground">
                  Template:{" "}
                  <span className="font-medium capitalize text-slate-700 dark:text-slate-300">
                    {templateKey}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= 60}
                  aria-label="Zoom Out"
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>

                <span className="min-w-12 text-center text-sm font-medium text-slate-700 dark:text-slate-300">
                  {zoom}%
                </span>

                <Button
                  size="icon"
                  variant="outline"
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= 200}
                  aria-label="Zoom In"
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  type="button"
                  onClick={handlePrint}
                  className="ml-2"
                >
                  <Printer className="mr-2 h-4 w-4" />
                  Print
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Dynamic Interactive Sheet Viewport */}
        <div
          className={
            printMode
              ? "resume-print-sheet-wrapper"
              : "overflow-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 p-6 dark:bg-slate-900/50"
          }
        >
          <div
            ref={ref}
            style={{
              transform: printMode ? "none" : `scale(${effectiveZoom / 100})`,
              transformOrigin: "top center",
            }}
            className={
              printMode
                ? "resume-print-sheet bg-white text-black"
                : `
                  mx-auto
                  min-h-[280.75mm]
                  w-[198.5mm]
                  bg-white
                  p-10
                  text-black
                  shadow-xl
                  transition-all
                  duration-200
                `
            }
          >
           {/* <SelectedTemplate resumeData={finalResumeData} /> */}
            <SelectedTemplate resumeData={previewResumeData} />
          </div>
        </div>
      </div>
    );
  }
);

ResumePreview.displayName = "ResumePreview";

ResumePreview.propTypes = {
  template: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.object,
  ]),
  resumeData: PropTypes.shape({
    template: PropTypes.string,
    templateId: PropTypes.string,
    templateSlug: PropTypes.string,
    templateConfig: PropTypes.object,
    personalInfo: PropTypes.object,
    experience: PropTypes.array,
    education: PropTypes.array,
    skills: PropTypes.array,
    projects: PropTypes.array,
    certifications: PropTypes.array,
  }),
  resume: PropTypes.shape({
    template: PropTypes.string,
    templateId: PropTypes.string,
    templateSlug: PropTypes.string,
    templateConfig: PropTypes.object,
    personalInfo: PropTypes.object,
    experience: PropTypes.array,
    education: PropTypes.array,
    skills: PropTypes.array,
    projects: PropTypes.array,
    certifications: PropTypes.array,
  }),
  showToolbar: PropTypes.bool,
  printMode: PropTypes.bool,
  onPrint: PropTypes.func,
};

export default ResumePreview;