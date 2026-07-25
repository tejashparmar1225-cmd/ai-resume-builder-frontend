import { useState } from "react";
import PropTypes from "prop-types";
import {
  Trash2,
  Sparkles,
  FolderGit2,
  Wand2,
} from "lucide-react";

import ResumeSection from "./ResumeSection";
import InputField from "@/components/forms/InputField";
import TextareaField from "@/components/forms/TextareaField";
import { Button } from "@/components/ui/button";

import AIRewriteModal from "@/components/ai/AIRewriteModal";

const atsKeywords = [
  "React.js",
  "Node.js",
  "MongoDB",
  "Express.js",
  "TypeScript",
  "AWS",
  "Docker",
  "Redis",
  "REST API",
  "GraphQL",
  "Next.js",
  "CI/CD",
];

const ProjectsSection = ({
  fields = [],
  append,
  remove,
  register,
  watch,
  setValue,
  errors = {},
}) => {
  const [rewriteModalOpen, setRewriteModalOpen] =
    useState(false);

  const [selectedProjectIndex, setSelectedProjectIndex] =
    useState(null);

  const addProject = () => {
    append({
      name: "",
      technologies: "",
      githubUrl: "",
      liveUrl: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };

  const openRewriteModal = (index) => {
    setSelectedProjectIndex(index);
    setRewriteModalOpen(true);
  };

  const closeRewriteModal = () => {
    setRewriteModalOpen(false);
    setSelectedProjectIndex(null);
  };

  const handleApplyRewrite = (rewrittenText) => {
    if (selectedProjectIndex === null) return;

    setValue(
      `projects.${selectedProjectIndex}.description`,
      rewrittenText,
      {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      }
    );

    closeRewriteModal();
  };

  const selectedProjectText =
    selectedProjectIndex !== null
      ? watch?.(
          `projects.${selectedProjectIndex}.description`
        ) || ""
      : "";

  return (
    <>
      <ResumeSection
        title="Projects"
        description="Highlight your best projects and technical achievements."
        showAdd={fields.length > 0}
        onAdd={addProject}
      >
        <div className="space-y-6">
          {/* Empty State Block */}
          {fields.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/30 p-8 text-center dark:border-slate-800 dark:bg-slate-900/10">
              <FolderGit2
                className="mx-auto mb-3 h-10 w-10 text-slate-400 dark:text-slate-500"
                strokeWidth={1.5}
              />

              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                No projects added yet.
              </p>

              <Button
                type="button"
                variant="outline"
                className="mt-4 rounded-xl font-bold active:scale-[0.98]"
                onClick={addProject}
              >
                Add Project
              </Button>
            </div>
          )}

          {/* Dynamic Project Card Iteration Matrix */}
          {fields.map((field, index) => {
            const descriptionValue =
              watch?.(`projects.${index}.description`) ||
              "";

            return (
              <div
                key={field.id}
                className="space-y-5 rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all dark:border-slate-800 dark:bg-slate-950"
              >
                {/* Card Action Header Component Row */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-900">
                  <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    Project #{index + 1}
                  </h4>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 cursor-pointer rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-rose-950/30 dark:hover:text-rose-400"
                    onClick={() => remove(index)}
                  >
                    <Trash2
                      className="h-4 w-4"
                      strokeWidth={2.2}
                    />
                  </Button>
                </div>

                {/* Core Identity Parameters Grid */}
                <div className="grid gap-4 md:grid-cols-2">
                  <InputField
                    label="Project Name"
                    name={`projects.${index}.name`}
                    placeholder="AI Resume Builder"
                    required
                    error={
                      errors?.projects?.[index]?.name?.message
                    }
                    {...register(`projects.${index}.name`)}
                  />

                  <InputField
                    label="Technologies Used"
                    name={`projects.${index}.technologies`}
                    placeholder="React, Node.js, MongoDB"
                    required
                    error={
                      errors?.projects?.[index]?.technologies
                        ?.message
                    }
                    {...register(
                      `projects.${index}.technologies`
                    )}
                  />

                  <InputField
                    label="GitHub Repository"
                    name={`projects.${index}.githubUrl`}
                    placeholder="https://github.com/username/project"
                    error={
                      errors?.projects?.[index]?.githubUrl?.message
                    }
                    {...register(`projects.${index}.githubUrl`)}
                  />

                  <InputField
                    label="Live Demo URL"
                    name={`projects.${index}.liveUrl`}
                    placeholder="https://project-demo.com"
                    error={
                      errors?.projects?.[index]?.liveUrl?.message
                    }
                    {...register(`projects.${index}.liveUrl`)}
                  />
                </div>

                {/* Timeline Configurations */}
                <div className="grid gap-4 md:grid-cols-2">
                  <InputField
                    label="Start Date"
                    type="month"
                    name={`projects.${index}.startDate`}
                    error={
                      errors?.projects?.[index]?.startDate
                        ?.message
                    }
                    {...register(`projects.${index}.startDate`)}
                  />

                  <InputField
                    label="End Date"
                    type="month"
                    name={`projects.${index}.endDate`}
                    error={
                      errors?.projects?.[index]?.endDate?.message
                    }
                    {...register(`projects.${index}.endDate`)}
                  />
                </div>

                {/* Project Description */}
                <div className="space-y-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h5 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                        Project Description
                      </h5>

                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        Explain the purpose, features, technologies, and impact of this project.
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => openRewriteModal(index)}
                      disabled={!descriptionValue.trim()}
                      className="gap-2 font-bold"
                    >
                      <Wand2 className="h-4 w-4" />
                      Rewrite Project Description
                    </Button>
                  </div>

                  <TextareaField
                    label="Description"
                    name={`projects.${index}.description`}
                    placeholder="Describe the project purpose, key features, technologies used, challenges solved, and final outcome..."
                    maxLength={1000}
                    showCounter
                    required
                    error={
                      errors?.projects?.[index]?.description
                        ?.message
                    }
                    {...register(`projects.${index}.description`)}
                  />
                </div>

                {/* Optimization Keyword Insertion Panel */}
                <div className="space-y-3 rounded-xl border border-blue-200/60 bg-blue-50/40 p-4 dark:border-blue-900/30 dark:bg-blue-950/20">
                  <div className="flex items-center gap-2 text-blue-900 dark:text-blue-400">
                    <Sparkles
                      className="h-4 w-4"
                      strokeWidth={2.2}
                    />

                    <h5 className="text-xs font-bold uppercase tracking-wider">
                      Recommended ATS Keywords
                    </h5>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {atsKeywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-lg border border-blue-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-blue-800 shadow-3xs dark:border-blue-900/40 dark:bg-slate-900 dark:text-blue-300"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs font-medium text-blue-700/80 dark:text-blue-400/70">
                    💡 Add relevant technologies, measurable results, and project impact. This helps recruiters and ATS systems understand your technical strength.
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </ResumeSection>

      <AIRewriteModal
        open={rewriteModalOpen}
        onClose={closeRewriteModal}
        content={selectedProjectText}
        type="project"
        onApply={handleApplyRewrite}
      />
    </>
  );
};

/* ==========================
   PROP TYPES VALIDATION
========================== */
ProjectsSection.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.object),
  append: PropTypes.func.isRequired,
  remove: PropTypes.func.isRequired,
  register: PropTypes.func.isRequired,
  watch: PropTypes.func.isRequired,
  setValue: PropTypes.func.isRequired,
  errors: PropTypes.object,
};

export default ProjectsSection;