import PropTypes from "prop-types";
import { Trash2, GraduationCap } from "lucide-react";

import ResumeSection from "./ResumeSection";
import InputField from "@/components/forms/InputField";
import TextareaField from "@/components/forms/TextareaField";
import { Button } from "@/components/ui/button";

const EducationSection = ({
  fields = [],
  append,
  remove,
  register,
  errors = {},
}) => {
  const addEducation = () => {
    append({
      degree: "",
      institution: "",
      fieldOfStudy: "",
      startDate: "",
      endDate: "",
      grade: "",
      description: "",
    });
  };

  return (
    <ResumeSection
      title="Education"
      description="Add your academic background and qualifications."
      showAdd={fields.length > 0}
      onAdd={addEducation}
    >
      <div className="space-y-6">
        {/* Empty State Placeholder */}
        {fields.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/30 p-8 text-center dark:border-slate-800 dark:bg-slate-900/10">
            <GraduationCap className="mx-auto mb-3 h-10 w-10 text-slate-400 dark:text-slate-500" strokeWidth={1.5} />
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              No education records added yet.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-4 rounded-xl font-bold active:scale-[0.98]"
              onClick={addEducation}
            >
              Add Education
            </Button>
          </div>
        )}

        {/* Dynamic Card Grid */}
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-5 shadow-2xs transition-all dark:border-slate-800 dark:bg-slate-950"
          >
            {/* Header / Context Row */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-900">
              <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Education #{index + 1}
              </h4>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-rose-950/30 dark:hover:text-rose-400 transition-colors cursor-pointer"
                onClick={() => remove(index)}
              >
                <Trash2 className="h-4 w-4" strokeWidth={2.2} />
              </Button>
            </div>

            {/* Core Credentials Layer */}
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="Degree"
                name={`education.${index}.degree`}
                placeholder="Bachelor of Science"
                required
                error={errors?.education?.[index]?.degree?.message}
                {...register(`education.${index}.degree`)}
              />

              <InputField
                label="Institution"
                name={`education.${index}.institution`}
                placeholder="University Name"
                required
                error={errors?.education?.[index]?.institution?.message}
                {...register(`education.${index}.institution`)}
              />

              <InputField
                label="Field of Study"
                name={`education.${index}.fieldOfStudy`}
                placeholder="Computer Science"
                error={errors?.education?.[index]?.fieldOfStudy?.message}
                {...register(`education.${index}.fieldOfStudy`)}
              />

              <InputField
                label="CGPA / Percentage"
                name={`education.${index}.grade`}
                placeholder="3.8 GPA / 85%"
                error={errors?.education?.[index]?.grade?.message}
                {...register(`education.${index}.grade`)}
              />
            </div>

            {/* Timeline Matrices */}
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="Start Date"
                type="month"
                name={`education.${index}.startDate`}
                required
                error={errors?.education?.[index]?.startDate?.message}
                {...register(`education.${index}.startDate`)}
              />

              <InputField
                label="End Date"
                type="month"
                name={`education.${index}.endDate`}
                error={errors?.education?.[index]?.endDate?.message}
                {...register(`education.${index}.endDate`)}
              />
            </div>

            {/* Activities & Context Area */}
            <TextareaField
              label="Description"
              name={`education.${index}.description`}
              placeholder="Relevant coursework, academic achievements, specialized projects, or extra-curricular activities..."
              maxLength={500}
              showCounter
              error={errors?.education?.[index]?.description?.message}
              {...register(`education.${index}.description`)}
            />

            {/* Informational Optimization Banner */}
            <div className="rounded-xl border border-blue-200/60 bg-blue-50/40 p-4 text-xs font-semibold text-blue-800 dark:border-blue-900/30 dark:bg-blue-950/20 dark:text-blue-400">
              💡 Listing rigorous technical coursework, honors, or leadership titles helps contextualize your core domain background for automatic parser indexing.
            </div>
          </div>
        ))}
      </div>
    </ResumeSection>
  );
};

/* ==========================
   PROP TYPES VALIDATION
========================== */
EducationSection.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.object),
  append: PropTypes.func.isRequired,
  remove: PropTypes.func.isRequired,
  register: PropTypes.func.isRequired,
  errors: PropTypes.object,
};

export default EducationSection;