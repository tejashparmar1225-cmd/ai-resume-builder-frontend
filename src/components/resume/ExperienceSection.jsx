import { useState } from "react";
import PropTypes from "prop-types";
import { Trash2, Briefcase, Wand2 } from "lucide-react";

import ResumeSection from "./ResumeSection";
import InputField from "@/components/forms/InputField";
import SelectField from "@/components/forms/SelectField";
import TextareaField from "@/components/forms/TextareaField";
import { Button } from "@/components/ui/button";

import AIRewriteModal from "@/components/ai/AIRewriteModal";

const employmentTypes = [
  { label: "Full Time", value: "full-time" },
  { label: "Part Time", value: "part-time" },
  { label: "Internship", value: "internship" },
  { label: "Contract", value: "contract" },
  { label: "Freelance", value: "freelance" },
  { label: "Remote", value: "remote" },
];

const ExperienceSection = ({
  fields = [],
  append,
  remove,
  register,
  watch,
  setValue,
  errors = {},
}) => {
  const [rewriteModalOpen, setRewriteModalOpen] = useState(false);
  const [selectedExperienceIndex, setSelectedExperienceIndex] =
    useState(null);

  const addExperience = () => {
    append({
      company: "",
      jobTitle: "",
      employmentType: "",
      location: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      description: "",
    });
  };

  const openRewriteModal = (index) => {
    setSelectedExperienceIndex(index);
    setRewriteModalOpen(true);
  };

  const closeRewriteModal = () => {
    setRewriteModalOpen(false);
    setSelectedExperienceIndex(null);
  };

  const handleApplyRewrite = (rewrittenText) => {
    if (selectedExperienceIndex === null) return;

    setValue(
      `experience.${selectedExperienceIndex}.description`,
      rewrittenText,
      {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      }
    );

    closeRewriteModal();
  };

  const selectedExperienceText =
    selectedExperienceIndex !== null
      ? watch?.(
          `experience.${selectedExperienceIndex}.description`
        ) || ""
      : "";

  return (
    <>
      <ResumeSection
        title="Work Experience"
        description="Showcase your professional experience and achievements."
        showAdd={fields.length > 0}
        onAdd={addExperience}
      >
        <div className="space-y-6">
          {/* Empty State Block */}
          {fields.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/30 p-8 text-center dark:border-slate-800 dark:bg-slate-900/10">
              <Briefcase
                className="mx-auto mb-3 h-10 w-10 text-slate-400 dark:text-slate-500"
                strokeWidth={1.5}
              />

              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                No work experience records added yet.
              </p>

              <Button
                type="button"
                variant="outline"
                className="mt-4 rounded-xl font-bold active:scale-[0.98]"
                onClick={addExperience}
              >
                Add Experience
              </Button>
            </div>
          )}

          {/* Dynamic Card Iteration Matrix */}
          {fields.map((field, index) => {
            const isCurrent =
              watch?.(`experience.${index}.currentlyWorking`) ||
              false;

            const descriptionValue =
              watch?.(`experience.${index}.description`) || "";

            return (
              <div
                key={field.id}
                className="space-y-5 rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all dark:border-slate-800 dark:bg-slate-950"
              >
                {/* Card Action Header Component Row */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-900">
                  <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    Experience #{index + 1}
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

                {/* Identity & Structure Layout Block */}
                <div className="grid gap-4 md:grid-cols-2">
                  <InputField
                    label="Company Name"
                    name={`experience.${index}.company`}
                    placeholder="Google"
                    required
                    error={
                      errors?.experience?.[index]?.company?.message
                    }
                    {...register(`experience.${index}.company`)}
                  />

                  <InputField
                    label="Job Title"
                    name={`experience.${index}.jobTitle`}
                    placeholder="Frontend Developer"
                    required
                    error={
                      errors?.experience?.[index]?.jobTitle?.message
                    }
                    {...register(`experience.${index}.jobTitle`)}
                  />

                  <SelectField
                    label="Employment Type"
                    placeholder="Select employment type"
                    value={
                      watch?.(
                        `experience.${index}.employmentType`
                      ) || ""
                    }
                    onValueChange={(value) =>
                      setValue(
                        `experience.${index}.employmentType`,
                        value,
                        {
                          shouldDirty: true,
                          shouldTouch: true,
                          shouldValidate: true,
                        }
                      )
                    }
                    options={employmentTypes}
                    error={
                      errors?.experience?.[index]?.employmentType
                        ?.message
                    }
                  />

                  <InputField
                    label="Location"
                    name={`experience.${index}.location`}
                    placeholder="San Francisco, CA (or Remote)"
                    error={
                      errors?.experience?.[index]?.location?.message
                    }
                    {...register(`experience.${index}.location`)}
                  />
                </div>

                {/* Dynamic Timeline Setup Range Row */}
                <div className="grid gap-4 md:grid-cols-2">
                  <InputField
                    label="Start Date"
                    type="month"
                    name={`experience.${index}.startDate`}
                    required
                    error={
                      errors?.experience?.[index]?.startDate?.message
                    }
                    {...register(`experience.${index}.startDate`)}
                  />

                  {!isCurrent && (
                    <InputField
                      label="End Date"
                      type="month"
                      name={`experience.${index}.endDate`}
                      error={
                        errors?.experience?.[index]?.endDate?.message
                      }
                      {...register(`experience.${index}.endDate`)}
                    />
                  )}
                </div>

                {/* Current Position Operational Toggle Selection Layer */}
                <div className="flex select-none items-center gap-3 py-1">
                  <input
                    type="checkbox"
                    id={`currently-working-${index}`}
                    className="h-4 w-4 cursor-pointer rounded-md border-slate-300 text-blue-600 transition-all focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900"
                    {...register(
                      `experience.${index}.currentlyWorking`,
                      {
                        onChange: (e) => {
                          if (e.target.checked) {
                            setValue(
                              `experience.${index}.endDate`,
                              "",
                              {
                                shouldDirty: true,
                                shouldTouch: true,
                                shouldValidate: true,
                              }
                            );
                          }
                        },
                      }
                    )}
                  />

                  <label
                    htmlFor={`currently-working-${index}`}
                    className="cursor-pointer text-sm font-semibold text-slate-600 dark:text-slate-400"
                  >
                    I currently work here
                  </label>
                </div>

                {/* Responsibilities & Achievements */}
                <div className="space-y-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h5 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                        Responsibilities & Achievements
                      </h5>

                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        Describe your role, achievements, tools, and measurable impact.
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
                      Rewrite Experience
                    </Button>
                  </div>

                  <TextareaField
                    label="Description"
                    name={`experience.${index}.description`}
                    placeholder="Describe your responsibilities, key achievements, tools used, and measurable impact..."
                    maxLength={1000}
                    showCounter
                    error={
                      errors?.experience?.[index]?.description
                        ?.message
                    }
                    {...register(`experience.${index}.description`)}
                  />
                </div>

                {/* System Metric Keyword Optimization Info Panel */}
                <div className="rounded-xl border border-blue-200/60 bg-blue-50/40 p-4 text-xs font-semibold text-blue-800 dark:border-blue-900/30 dark:bg-blue-950/20 dark:text-blue-400">
                  💡 Include quantifiable metrics like “boosted efficiency by 30%”, key technical skills, tools used, and business impact.
                </div>
              </div>
            );
          })}
        </div>
      </ResumeSection>

      <AIRewriteModal
        open={rewriteModalOpen}
        onClose={closeRewriteModal}
        content={selectedExperienceText}
        type="experience"
        onApply={handleApplyRewrite}
      />
    </>
  );
};

/* ==========================
   PROP TYPES VALIDATION
========================== */
ExperienceSection.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.object),
  append: PropTypes.func.isRequired,
  remove: PropTypes.func.isRequired,
  register: PropTypes.func.isRequired,
  watch: PropTypes.func.isRequired,
  setValue: PropTypes.func.isRequired,
  errors: PropTypes.object,
};

export default ExperienceSection;