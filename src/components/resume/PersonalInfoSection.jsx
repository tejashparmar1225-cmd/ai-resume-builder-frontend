// src/components/resume/PersonalInfoSection.jsx

import { useState } from "react";
import PropTypes from "prop-types";
import { Sparkles, Wand2 } from "lucide-react";

import ResumeSection from "./ResumeSection";

import InputField from "@/components/forms/InputField";
import TextareaField from "@/components/forms/TextareaField";
import UploadField from "@/components/forms/UploadField";

import AISummaryGenerator from "@/components/ai/AISummaryGenerator";
import AIRewriteModal from "@/components/ai/AIRewriteModal";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const PersonalInfoSection = ({
  data = {},
  onChange,
  errors = {},
  resumeData = {},
}) => {
  const [summaryDialogOpen, setSummaryDialogOpen] = useState(false);

  const [rewriteSummaryOpen, setRewriteSummaryOpen] = useState(false);

  const handleChange = (field, value) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const handleApplySummary = (summary) => {
    handleChange("summary", summary);
    setSummaryDialogOpen(false);
  };

  const handleApplyRewriteSummary = (rewrittenSummary) => {
  handleChange("summary", rewrittenSummary);
  setRewriteSummaryOpen(false);
};

  const aiResumeData = {
    ...resumeData,
    personalInfo: {
      ...(resumeData?.personalInfo || {}),
      ...data,
    },
  };

  return (
    <>
      <ResumeSection
        title="Personal Information"
        description="Add your personal details and professional summary."
      >
        <div className="space-y-6">
          {/* Profile Photo Upload Zone */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-950">
            <UploadField
              label="Profile Photo"
              file={data.profileImage}
              onFileChange={(file) =>
                handleChange("profileImage", file)
              }
              accept="image/*"
            />
          </div>

          {/* Contact and Core Demographics Grid */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-5 shadow-2xs dark:border-slate-800 dark:bg-slate-950">
            <h4 className="text-sm font-bold tracking-tight text-slate-900 border-b border-slate-100 pb-2 dark:text-slate-50 dark:border-slate-900">
              Contact Details
            </h4>

            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="Full Name"
                name="fullName"
                placeholder="John Doe"
                required
                value={data.fullName || ""}
                onChange={(e) =>
                  handleChange("fullName", e.target.value)
                }
                error={errors.fullName?.message}
              />

              <InputField
                label="Professional Title"
                name="jobTitle"
                placeholder="Full Stack Developer"
                required
                value={data.jobTitle || ""}
                onChange={(e) =>
                  handleChange("jobTitle", e.target.value)
                }
                error={errors.jobTitle?.message}
              />

              <InputField
                label="Email Address"
                name="email"
                type="email"
                placeholder="john@example.com"
                required
                value={data.email || ""}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
                error={errors.email?.message}
              />

              <InputField
                label="Phone Number"
                name="phone"
                placeholder="+91 9876543210"
                required
                value={data.phone || ""}
                onChange={(e) =>
                  handleChange("phone", e.target.value)
                }
                error={errors.phone?.message}
              />

              <InputField
                label="Location"
                name="location"
                placeholder="Ahmedabad, Gujarat"
                value={data.location || ""}
                onChange={(e) =>
                  handleChange("location", e.target.value)
                }
                error={errors.location?.message}
              />

              <InputField
                label="Portfolio Website"
                name="website"
                placeholder="https://yourportfolio.com"
                value={data.website || ""}
                onChange={(e) =>
                  handleChange("website", e.target.value)
                }
                error={errors.website?.message}
              />
            </div>
          </div>

          {/* Professional Networking Matrix Row */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-5 shadow-2xs dark:border-slate-800 dark:bg-slate-950">
            <h4 className="text-sm font-bold tracking-tight text-slate-900 border-b border-slate-100 pb-2 dark:text-slate-50 dark:border-slate-900">
              Social Profiles
            </h4>

            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="LinkedIn URL"
                name="linkedin"
                placeholder="https://linkedin.com/in/username"
                value={data.linkedin || ""}
                onChange={(e) =>
                  handleChange("linkedin", e.target.value)
                }
                error={errors.linkedin?.message}
              />

              <InputField
                label="GitHub URL"
                name="github"
                placeholder="https://github.com/username"
                value={data.github || ""}
                onChange={(e) =>
                  handleChange("github", e.target.value)
                }
                error={errors.github?.message}
              />
            </div>
          </div>

          {/* Professional Core Intent Block */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-5 shadow-2xs dark:border-slate-800 dark:bg-slate-950">
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-3 dark:border-slate-900 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  Professional Summary
                </h4>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Write or generate a short summary for your resume.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setRewriteSummaryOpen(true)}
                  disabled={!data.summary?.trim()}
                  className="gap-2 font-bold"
                >
                  <Wand2 className="h-4 w-4" />
                  Rewrite Summary
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSummaryDialogOpen(true)}
                  className="gap-2 font-bold"
                >
                  <Sparkles className="h-4 w-4" />
                  Generate AI Summary
                </Button>
              </div>
            </div>

            <TextareaField
              label="Summary"
              name="summary"
              value={data.summary || ""}
              onChange={(e) =>
                handleChange("summary", e.target.value)
              }
              placeholder="Write a short professional summary highlighting your experience, skills, and achievements..."
              maxLength={500}
              showCounter
              required
              error={errors.summary?.message}
            />

            {/* System Metric Keyword Optimization Info Panel */}
            <div className="rounded-xl border border-blue-200/60 bg-blue-50/40 p-4 text-xs font-semibold text-blue-800 dark:border-blue-900/30 dark:bg-blue-950/20 dark:text-blue-400">
              💡 Keep your professional summary dense with action verbs and target roles. A punchy 3-to-4 sentence layout focused on explicit domain expertise yields optimal conversions from recruiter filtering engines.
            </div>
          </div>
        </div>
      </ResumeSection>

      <Dialog
        open={summaryDialogOpen}
        onOpenChange={setSummaryDialogOpen}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              Generate AI Resume Summary
            </DialogTitle>
          </DialogHeader>

          <AISummaryGenerator
            resumeData={aiResumeData}
            onApply={handleApplySummary}
          />
        </DialogContent>
      </Dialog>

      <AIRewriteModal
        open={rewriteSummaryOpen}
        onClose={() => setRewriteSummaryOpen(false)}
        content={data.summary || ""}
        type="summary"
        onApply={handleApplyRewriteSummary}
      />

    </>
  );
};

/* ==========================
   PROP TYPES VALIDATION
========================== */
PersonalInfoSection.propTypes = {
  data: PropTypes.object,
  onChange: PropTypes.func.isRequired,
  errors: PropTypes.object,
  resumeData: PropTypes.object,
};

export default PersonalInfoSection;