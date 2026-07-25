
import { useCallback, useState, useEffect, useMemo, useRef } from "react";
import { useForm, useWatch, useFieldArray } from "react-hook-form";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Target } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {Dialog,DialogContent,DialogHeader,DialogTitle,} from "@/components/ui/dialog";

import ResumeToolbar from "./ResumeToolbar";
import ResumePreview from "./ResumePreview";
import ATSScoreCard from "./ATSScoreCard";

import PersonalInfoSection from "./PersonalInfoSection";
import EducationSection from "./EducationSection";
import ExperienceSection from "./ExperienceSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import CertificationsSection from "./CertificationsSection";

import AIResumeSuggestions from "@/components/ai/AIResumeSuggestions";
import AIKeywordOptimizer from "@/components/ai/AIKeywordOptimizer";




import { exportResumeToDOCX } from "@/utils/exportDOCX";
import { useResumeStore } from "@/store/resumeStore";
import { calculateATSScore } from "@/utils/atsCalculator";

const templates = [
  { label: "Modern", value: "modern" },
  { label: "Professional", value: "professional" },
  { label: "Minimal", value: "minimal" },
  { label: "Creative", value: "creative" },
  { label: "Executive", value: "executive" },
];

const emptyResume = {
  title: "Untitled Resume",

  template: "modern",
  templateId: "modern",
  templateKey: "modern",
  templateConfig: {
    id: "modern",
    templateId: "modern",
    templateKey: "modern",
  },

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

const getTemplateKeyFromResume = (resume = {}) => {
  return (
    resume?.template ||
    resume?.templateId ||
    resume?.templateKey ||
    resume?.templateConfig?.templateId ||
    resume?.templateConfig?.id ||
    "modern"
  );
};

/*
const normalizeResume = (resume = {}) => {
  return {
    _id: resume._id || resume.id || "",
    title: resume.title || "Untitled Resume",
    personalInfo: {
      ...emptyResume.personalInfo,
      ...(resume.personalInfo || {}),
    },
    education: Array.isArray(resume.education) ? resume.education : [],
    experience: Array.isArray(resume.experience) ? resume.experience : [],
    skills: Array.isArray(resume.skills) ? resume.skills : [],
    projects: Array.isArray(resume.projects) ? resume.projects : [],
    certifications: Array.isArray(resume.certifications) ? resume.certifications : [],
  };
};  */

const normalizeResume = (resume = {}) => {
  const templateKey = getTemplateKeyFromResume(resume);

  return {
    _id: resume._id || resume.id || "",
    id: resume.id || resume._id || "",

    title: resume.title || "Untitled Resume",

    template: templateKey,
    templateId: resume.templateId || templateKey,
    templateKey: resume.templateKey || templateKey,

    templateConfig: resume.templateConfig || {
      id: templateKey,
      templateId: templateKey,
      templateKey,
    },

    personalInfo: {
      ...emptyResume.personalInfo,
      ...(resume.personalInfo || {}),
    },

    education: Array.isArray(resume.education)
      ? resume.education
      : [],

    experience: Array.isArray(resume.experience)
      ? resume.experience
      : [],

    skills: Array.isArray(resume.skills)
      ? resume.skills
      : [],

    projects: Array.isArray(resume.projects)
      ? resume.projects
      : [],

    certifications: Array.isArray(resume.certifications)
      ? resume.certifications
      : [],
  };
};

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const resume = useResumeStore((state) => state.resume);
  const template = useResumeStore((state) => state.template);
  const saveResume = useResumeStore((state) => state.saveResume);
  const updateResume = useResumeStore((state) => state.updateResume);
  const setTemplate = useResumeStore((state) => state.setTemplate);
  const undo = useResumeStore((state) => state.undo);
  const redo = useResumeStore((state) => state.redo);
  const saveStatus = useResumeStore((state) => state.saveStatus);
  const isSaving = useResumeStore((state) => state.isSaving);

  const [printRoot, setPrintRoot] = useState(null);
  const [keywordDialogOpen, setKeywordDialogOpen] = useState(false);

  // Re-initialize core data map only when primary ID changes
  const initialResume = useMemo(
    () => normalizeResume(resume),
    [resume?._id, resume?.id]
  );

  const {
    control,
    register,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: initialResume,
  });

  /* ==========================
      DYNAMIC FIELD ARRAY HOOKS
      ========================== */
  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({ control, name: "education" });

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({ control, name: "experience" });

  const {
    fields: projectFields,
    append: appendProject,
    remove: removeProject,
  } = useFieldArray({ control, name: "projects" });

  const {
    fields: certificationFields,
    append: appendCertification,
    remove: removeCertification,
  } = useFieldArray({ control, name: "certifications" });

  // Stream current values out of the form instance
  const watchedResume = useWatch({ control });

  /*
  const resumeData = useMemo(() => {
    return normalizeResume(watchedResume || initialResume);
  }, [watchedResume, initialResume]); */

  const resumeData = useMemo(() => {
    return normalizeResume({
      ...(watchedResume || initialResume),
      template,
      templateId: template,
      templateKey: template,
      templateConfig:
        resume?.templateConfig ||
        watchedResume?.templateConfig ||
        initialResume?.templateConfig ||
        {
          id: template,
          templateId: template,
          templateKey: template,
        },
    });
  }, [
    watchedResume,
    initialResume,
    template,
    resume?.templateConfig,
  ]);

  /* ========================================================
      HISTORY SYNC ENGINE (ZUSTAND <-> REACT-HOOK-FORM)
     ======================================================== */

  // Tracks the serialized string representation of the last synced state
  const lastSyncedResumeStrRef = useRef("");

  // Stores debounce timer safely
  const storeSyncTimeoutRef = useRef(null);

  // Sync form values into Zustand after typing pause
  const debouncedStoreSync = useCallback(
    (data) => {
      if (storeSyncTimeoutRef.current) {
        clearTimeout(storeSyncTimeoutRef.current);
      }

      storeSyncTimeoutRef.current = setTimeout(() => {
        updateResume(data);
      }, 400);
    },
    [updateResume]
  );

  // Clear debounce timer when component unmounts
  useEffect(() => {
    return () => {
      if (storeSyncTimeoutRef.current) {
        clearTimeout(storeSyncTimeoutRef.current);
      }
    };
  }, []);

  // 1. Sync Zustand -> React Hook Form
  // Important: do not reset form when change came from current form typing
  useEffect(() => {
    const normalized = normalizeResume(resume);
    const storeResumeStr = JSON.stringify(normalized);

    if (storeResumeStr === lastSyncedResumeStrRef.current) {
      return;
    }

    lastSyncedResumeStrRef.current = storeResumeStr;
    reset(normalized);
  }, [resume, reset]);

  // 2. Sync React Hook Form -> Zustand
  useEffect(() => {
    if (!watchedResume) return;

    const normalizedFormResume = normalizeResume(resumeData);
    const formResumeStr = JSON.stringify(normalizedFormResume);

    if (formResumeStr === lastSyncedResumeStrRef.current) {
      return;
    }

    lastSyncedResumeStrRef.current = formResumeStr;
    debouncedStoreSync(normalizedFormResume);
  }, [resumeData, watchedResume, debouncedStoreSync]);


  /* ==========================
      INITIALIZATION EFFECTS
     ========================== */

  // Initialize native DOM mounting target safely for print routines
  useEffect(() => {
    const element = document.createElement("div");
    element.id = "resume-print-root";
    document.body.appendChild(element);
    setPrintRoot(element);

    return () => {
      document.body.removeChild(element);
    };
  }, []);

  // Structural visual configuration handling for engine hooks
  useEffect(() => {
    const handleAfterPrint = () => {
      document.body.classList.remove("printing-resume");
    };

    window.addEventListener("afterprint", handleAfterPrint);
    return () => {
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, []);

  const updateSection = useCallback(
    (section, value) => {
      setValue(section, value, {
        shouldDirty: true,
        shouldTouch: true,
      });
    },
    [setValue]
  );

  /* ==========================
      INTELLIGENT ATS ANALYTICS
      ========================== */
  const atsAnalysis = useMemo(() => {
  return calculateATSScore({
    resumeData,
  });
}, [resumeData]);

  /* ==========================
      CORE INTERACTION ACTIONS
      ========================== */
  const handleSave = async () => {
    try {
      let title = resumeData?.title;

      if (!title || title === "Untitled Resume") {
        title = window.prompt(
          "Enter resume file name:",
          resumeData?.personalInfo?.fullName
            ? `${resumeData.personalInfo.fullName} Resume`
            : "My Resume"
        );

        if (!title || !title.trim()) return;
      }

      /*
      const payload = {
        ...resumeData,
        title: title.trim(),
      }; */

      const payload = {
        ...resumeData,

        title: title.trim(),

        template,
        templateId: template,
        templateKey: template,

        templateConfig: {
          ...(resumeData.templateConfig || {}),
          id: template,
          templateId: template,
          templateKey: template,
        },
      };

      const savedResume = await saveResume(payload);
      const savedResumeId = savedResume?._id || savedResume?.id;

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["resumes"] }),
        queryClient.invalidateQueries({ queryKey: ["resume"] }),
      ]);

      if (savedResumeId) {
        navigate(`/dashboard/resume-builder/${savedResumeId}`, { replace: true });
      }

      const normalizedSavedResume = normalizeResume(savedResume || payload);

      lastSyncedResumeStrRef.current = JSON.stringify(normalizedSavedResume);

      reset(normalizedSavedResume);
      
    } catch (error) {
      console.error("Manual operation save execution dropped:", error);
    }
  };

  const handleATSCheck = () => {
    console.log("ATS Metadata Diagnostics:", atsAnalysis);
  };

  const handleAIOptimize = () => {
    setKeywordDialogOpen(true);
  };

  const handleExportPDF = () => {
    document.body.classList.add("printing-resume");
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleExportDOCX = async () => {
    try {
      await exportResumeToDOCX(resumeData);
    } catch (error) {
      console.error("DOCX openxml target compilation failed:", error);
    }
  };

  const handleVersionHistory = () => {
    console.log("Timeline Version State Visualizer Invoked");
  };

  return (
    <>
     {/* <div className="resume-builder-root min-h-screen bg-slate-50/50 p-4 dark:bg-slate-900/40 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-6"> */}

      <div className="resume-builder-root min-h-screen bg-slate-50/50 p-4 pt-1 dark:bg-slate-900/40 sm:px-6 sm:py-3 lg:px-8 lg:py-4">
        <div className="mx-auto max-w-7xl space-y-4">
          
          {/* Action Toolbar Component Layer */}
          <ResumeToolbar
            template={template}
            templates={templates}
            saveStatus={saveStatus}
            isSaving={isSaving}
            onSave={handleSave}
            onExportPDF={handleExportPDF}
            onExportDOCX={handleExportDOCX}
            onATSCheck={handleATSCheck}
            onAIOptimize={handleAIOptimize}
            onUndo={undo}
            onRedo={redo}
            onVersionHistory={handleVersionHistory}
            onTemplateChange={setTemplate}
          />

          {/* Master Operational Layout Splitter */}
          <div className="grid gap-6 xl:grid-cols-[1fr_450px]">
            
            {/* Input Configuration Engine Column */}
            <div className="space-y-6">
              <PersonalInfoSection
                data={resumeData.personalInfo}
                onChange={(updatedPersonalInfo) =>
                  updateSection("personalInfo", updatedPersonalInfo)
                }
                errors={errors.personalInfo}
                resumeData={resumeData}
              />

              <EducationSection
                fields={educationFields}
                append={appendEducation}
                remove={removeEducation}
                register={register}
                errors={errors}
              />

              <ExperienceSection
                fields={experienceFields}
                append={appendExperience}
                remove={removeExperience}
                register={register}
                watch={watch}
                setValue={setValue}
                errors={errors}
              />

              <SkillsSection
                skills={resumeData.skills || []}
                onChange={(skills) => updateSection("skills", skills)}
              />

              <ProjectsSection
                fields={projectFields}
                append={appendProject}
                remove={removeProject}
                register={register}
                watch={watch}
                setValue={setValue}
                errors={errors}
              />

              <CertificationsSection
                fields={certificationFields}
                append={appendCertification}
                remove={removeCertification}
                register={register}
                watch={watch}
                errors={errors}
                setValue={setValue}
              />
            </div>

            {/* Analysis & Real-Time Visualization Column */}
            <div className="space-y-6">
              <div className="sticky top-24 space-y-6 self-start">
                <ATSScoreCard
                  atsScore={atsAnalysis.atsScore}
                  keywordMatch={atsAnalysis.keywordMatch}
                  completeness={atsAnalysis.completeness}
                  missingSkills={atsAnalysis.missingSkills}
                  suggestions={atsAnalysis.suggestions}
                />

                <AIResumeSuggestions resumeData={resumeData} />

                <Card className="space-y-3 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-primary/10 p-2 text-primary">
                      <Target className="h-5 w-5" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                        Keyword Optimizer
                      </h3>

                      <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                        Compare your resume with a job description and find missing ATS keywords.
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setKeywordDialogOpen(true)}
                    className="w-full gap-2 text-xs font-bold"
                  >
                    <Target className="h-4 w-4" />
                    Optimize Keywords
                  </Button>
                </Card>

                <div className="resume-print-preview rounded-xl border border-slate-200 bg-white p-2 shadow-xs dark:border-slate-800 dark:bg-slate-950">
                  <ResumePreview
                    template={template}
                    resumeData={resumeData}
                    onPrint={handleExportPDF}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
      

      <Dialog open={keywordDialogOpen} onOpenChange={setKeywordDialogOpen} >
        <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Optimize Resume Keywords
            </DialogTitle>
          </DialogHeader>

          <AIKeywordOptimizer resumeData={resumeData} />
        </DialogContent>
      </Dialog>


      {/* Pristine Document Native Portal Layer for Raw Printing Outputs */}
      {printRoot &&
        createPortal(
          <div className="resume-print-document">
            <ResumePreview
              template={template}
              resumeData={resumeData}
              printMode
              showToolbar={false}
            />
          </div>,
          printRoot
        )}
    </>
  );
};

export default ResumeBuilder;