import PropTypes from "prop-types";
import { Trash2, Award } from "lucide-react";

import ResumeSection from "./ResumeSection";
import InputField from "@/components/forms/InputField";
import TextareaField from "@/components/forms/TextareaField";
import { Button } from "@/components/ui/button";

const CertificationsSection = ({
  fields = [],
  append,
  remove,
  register,
  watch,
  setValue,
  errors = {},
}) => {
  const addCertification = () => {
    append({
      name: "",
      issuer: "",
      credentialId: "",
      issueDate: "",
      expiryDate: "",
      neverExpires: false,
      credentialUrl: "",
      description: "",
    });
  };

  return (
    <ResumeSection
      title="Certifications"
      description="Showcase professional certifications and credentials."
      showAdd={fields.length > 0}
      onAdd={addCertification}
    >
      <div className="space-y-6">
        {/* Empty State Banner */}
        {fields.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/30 p-8 text-center dark:border-slate-800 dark:bg-slate-900/10">
            <Award className="mx-auto mb-3 h-10 w-10 text-slate-400 dark:text-slate-500" strokeWidth={1.5} />
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              No certifications added yet.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-4 rounded-xl font-bold active:scale-[0.98]"
              onClick={addCertification}
            >
              Add Certification
            </Button>
          </div>
        )}

        {/* Dynamic Card Matrix */}
        {fields.map((field, index) => {
          const neverExpires = watch?.(`certifications.${index}.neverExpires`) || false;

          return (
            <div
              key={field.id}
              className="rounded-xl border border-slate-200/80 bg-white p-5 space-y-5 shadow-2xs transition-all dark:border-slate-800 dark:bg-slate-950"
            >
              {/* Header Context Action Row */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-900">
                <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  Certification #{index + 1}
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

              {/* Main Core Fields Container */}
              <div className="grid gap-4 md:grid-cols-2">
                <InputField
                  label="Certification Name"
                  name={`certifications.${index}.name`}
                  placeholder="AWS Certified Developer Associate"
                  required
                  error={errors?.certifications?.[index]?.name?.message}
                  {...register(`certifications.${index}.name`)}
                />

                <InputField
                  label="Issuing Organization"
                  name={`certifications.${index}.issuer`}
                  placeholder="Amazon Web Services"
                  required
                  error={errors?.certifications?.[index]?.issuer?.message}
                  {...register(`certifications.${index}.issuer`)}
                />

                <InputField
                  label="Credential ID"
                  name={`certifications.${index}.credentialId`}
                  placeholder="ABC123XYZ"
                  error={errors?.certifications?.[index]?.credentialId?.message}
                  {...register(`certifications.${index}.credentialId`)}
                />

                <InputField
                  label="Credential URL"
                  name={`certifications.${index}.credentialUrl`}
                  placeholder="https://credential-url.com"
                  error={errors?.certifications?.[index]?.credentialUrl?.message}
                  {...register(`certifications.${index}.credentialUrl`)}
                />
              </div>

              {/* Functional Dynamic Dates Config */}
              <div className="grid gap-4 md:grid-cols-2">
                <InputField
                  label="Issue Date"
                  type="month"
                  name={`certifications.${index}.issueDate`}
                  required
                  error={errors?.certifications?.[index]?.issueDate?.message}
                  {...register(`certifications.${index}.issueDate`)}
                />

                {!neverExpires && (
                  <InputField
                    label="Expiry Date"
                    type="month"
                    name={`certifications.${index}.expiryDate`}
                    error={errors?.certifications?.[index]?.expiryDate?.message}
                    {...register(`certifications.${index}.expiryDate`)}
                  />
                )}
              </div>

              {/* Checkbox Execution Layer */}
              <div className="flex items-center gap-3 select-none py-1">
                <input
                  type="checkbox"
                  id={`cert-never-expire-${index}`}
                  className="h-4 w-4 rounded-md border-slate-300 text-blue-600 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 transition-all cursor-pointer"
                  {...register(`certifications.${index}.neverExpires`, {
                    onChange: (e) => {
                      if (e.target.checked) {
                        setValue(`certifications.${index}.expiryDate`, "", {
                          shouldDirty: true,
                          shouldTouch: true,
                          shouldValidate: true,
                        });
                      }
                    },
                  })}
                />
                <label
                  htmlFor={`cert-never-expire-${index}`}
                  className="text-sm font-semibold text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  This certification does not expire
                </label>
              </div>

              {/* Supplementary Context Block */}
              <TextareaField
                label="Description"
                name={`certifications.${index}.description`}
                placeholder="Describe certification scope, skills acquired, achievements, and relevance..."
                maxLength={500}
                showCounter
                error={errors?.certifications?.[index]?.description?.message}
                {...register(`certifications.${index}.description`)}
              />

              {/* Informative Optimization Banner */}
              <div className="rounded-xl border border-blue-200/60 bg-blue-50/40 p-4 text-xs font-semibold text-blue-800 dark:border-blue-900/30 dark:bg-blue-950/20 dark:text-blue-400">
                💡 Certifications containing key industry terms and recognized organizational credentials improve ATS indexing visibility and validate domain capabilities.
              </div>
            </div>
          );
        })}
      </div>
    </ResumeSection>
  );
};

/* ==========================
   PROP TYPES VALIDATION
========================== */
CertificationsSection.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.object),
  append: PropTypes.func.isRequired,
  remove: PropTypes.func.isRequired,
  register: PropTypes.func.isRequired,
  watch: PropTypes.func.isRequired,
  setValue: PropTypes.func.isRequired,
  errors: PropTypes.object,
};

export default CertificationsSection;