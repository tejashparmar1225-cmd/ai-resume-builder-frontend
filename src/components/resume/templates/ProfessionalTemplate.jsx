// src/components/resume/templates/ProfessionalTemplate.jsx

import PropTypes from "prop-types";

import {
  formatDateRange,
  getContactItems,
  getEducationTitle,
  getExperienceTitle,
  getProjectTechnologies,
  getProjectTitle,
  getSocialLinks,
  hasItems,
  normalizeSkills,
} from "./templateUtils";


/*
const professionalDefaultConfig = {
  id: "professional",
  name: "Professional",
  description:
    "Traditional professional resume template for corporate and business roles.",
  category: "professional",
  isPremium: false,
  preview: "/resume-templates/professional/preview.svg",

  colors: {
    primary: "#111827",
    secondary: "#f3f4f6",
    text: "#111827",
    muted: "#4b5563",
    border: "#d1d5db",
  },

  font: {
    heading: "Georgia",
    body: "Inter",
  },

  layout: {
    type: "single-column",
    spacing: "standard",
    sectionStyle: "classic",
  },

  sections: [
    "personalInfo",
    "summary",
    "experience",
    "education",
    "skills",
    "projects",
    "certifications",
  ],
};

const formatEmploymentType = (type) => {
  const types = {
    "full-time": "Full Time",
    "part-time": "Part Time",
    internship: "Internship",
    contract: "Contract",
    freelance: "Freelance",
    remote: "Remote",
  };

  return types[type] || type || "";
}; */

const professionalDefaultConfig = {
  id: "professional",
  templateId: "professional",
  templateKey: "professional",
  name: "Professional",
  description:
    "A polished corporate resume template suitable for business, finance, consulting, and management roles.",
  category: "professional",
  industry: "Finance",
  isPremium: false,
  isActive: true,
  sortOrder: 2,

  preview: "/resume-templates/professional/preview.svg",
  previewImage: "/resume-templates/professional/preview.svg",
  thumbnail: "/resume-templates/professional/preview.svg",
  configPath: "/resume-templates/professional/template.json",

  atsScore: 90,
  rating: 4.8,
  usageCount: 0,
  atsFriendly: true,
  photoEnabled: false,
  accentBar: false,
  skillBadges: false,
  compactMode: false,

  colors: {
    primary: "#1f2937",
    secondary: "#4b5563",
    accent: "#2563eb",
    background: "#ffffff",
    surface: "#f9fafb",
    text: "#111827",
    muted: "#6b7280",
    border: "#e5e7eb",
  },

  font: {
    heading: "Merriweather",
    body: "Inter",
  },

  fonts: {
    heading: "Merriweather",
    body: "Inter",
  },

  layout: {
    type: "single-column",
    spacing: "standard",
    headerAlignment: "center",
    sectionStyle: "classic",
    showIcons: false,
    showDividers: true,
  },

  sections: [
    "personalInfo",
    "summary",
    "experience",
    "skills",
    "education",
    "projects",
    "certifications",
  ],

  metadata: {
    recommendedFor: [
      "Business Analyst",
      "Project Manager",
      "Finance Analyst",
      "Consultant",
      "Operations Manager",
    ],
    difficulty: "beginner",
  },
};

/*
const getTemplateConfig = (resumeData = {}) => {
  return {
    ...professionalDefaultConfig,
    ...(resumeData.templateConfig || {}),

    colors: {
      ...professionalDefaultConfig.colors,
      ...(resumeData.templateConfig?.colors || {}),
    },

    font: {
      ...professionalDefaultConfig.font,
      ...(resumeData.templateConfig?.font || {}),
    },

    layout: {
      ...professionalDefaultConfig.layout,
      ...(resumeData.templateConfig?.layout || {}),
    },

    sections:
      resumeData.templateConfig?.sections ||
      professionalDefaultConfig.sections,
  };
}; */

const getTemplateConfig = (resumeData = {}) => {
  const templateConfig = resumeData.templateConfig || {};

  const mergedFont = {
    ...professionalDefaultConfig.font,
    ...(templateConfig.font || templateConfig.fonts || {}),
  };

  return {
    ...professionalDefaultConfig,
    ...templateConfig,

    colors: {
      ...professionalDefaultConfig.colors,
      ...(templateConfig.colors || {}),
    },

    font: mergedFont,

    fonts: {
      ...professionalDefaultConfig.fonts,
      ...(templateConfig.fonts || templateConfig.font || {}),
    },

    layout: {
      ...professionalDefaultConfig.layout,
      ...(templateConfig.layout || {}),
    },

    sections:
      Array.isArray(templateConfig.sections) &&
      templateConfig.sections.length > 0
        ? templateConfig.sections
        : professionalDefaultConfig.sections,

    photoEnabled:
      templateConfig.photoEnabled ??
      professionalDefaultConfig.photoEnabled,

    accentBar:
      templateConfig.accentBar ??
      professionalDefaultConfig.accentBar,

    skillBadges:
      templateConfig.skillBadges ??
      professionalDefaultConfig.skillBadges,

    compactMode:
      templateConfig.compactMode ??
      professionalDefaultConfig.compactMode,
  };
};

const getSpacingClass = (spacing) => {
  switch (spacing) {
    case "compact":
      return "mt-4";
    case "comfortable":
      return "mt-7";
    case "relaxed":
      return "mt-8";
    case "standard":
    default:
      return "mt-6";
  }
};

const TextBlock = ({ text, color }) => {
  if (!text) return null;

  return (
    <p
      className="whitespace-pre-line text-[13px] leading-6"
      style={{ color }}
    >
      {text}
    </p>
  );
};

TextBlock.propTypes = {
  text: PropTypes.string,
  color: PropTypes.string,
};

const SectionHeading = ({ children, config }) => {
  const showDivider =
    config.layout.showDividers !== false;

  const isClassic =
    config.layout.sectionStyle === "classic";

  return (
    <h2
      className={`
        mb-3
        pb-1
        text-[15px]
        font-bold
        uppercase
        tracking-wider
        ${showDivider
          ? isClassic
            ? "border-b-2"
            : "border-b"
          : ""
        }
      `}      
      style={{
        color: config.colors.primary,
        borderColor: config.colors.border,
        fontFamily: config.font.heading,
      }}
    >
      {children}
    </h2>
  );
};

SectionHeading.propTypes = {
  children: PropTypes.node,
  config: PropTypes.object.isRequired,
};

const ProfessionalTemplate = ({ resumeData = {} }) => {
  const config = getTemplateConfig(resumeData);
  const sectionSpacing = getSpacingClass(config.layout.spacing);

  const {
    personalInfo = {},
    experience = [],
    education = [],
    skills = [],
    projects = [],
    certifications = [],
  } = resumeData;

  const contactItems = getContactItems(personalInfo);
  const socialLinks = getSocialLinks(personalInfo);
  const normalizedSkills = normalizeSkills(skills);

  const renderPersonalInfo = () => (
    <header className="text-center">
      <h1
        className="text-4xl font-bold uppercase tracking-wide"
        style={{
          color: config.colors.text,
          fontFamily: config.font.heading,
        }}
      >
        {personalInfo.fullName || "Your Name"}
      </h1>

      {(personalInfo.jobTitle || personalInfo.title) && (
        <p
          className="mt-2 text-[15px] font-semibold uppercase tracking-widest"
          style={{
            color: config.colors.muted,
          }}
        >
          {personalInfo.jobTitle || personalInfo.title}
        </p>
      )}

      {contactItems.length > 0 && (
        <p
          className="mt-4 text-[13px]"
          style={{
            color: config.colors.muted,
          }}
        >
          {contactItems.join("  |  ")}
        </p>
      )}

      {socialLinks.length > 0 && (
        <p
          className="mt-1 text-[12px]"
          style={{
            color: config.colors.muted,
          }}
        >
          {socialLinks
            .map((item) => `${item.label}: ${item.value}`)
            .join("  |  ")}
        </p>
      )}

      {config.accentBar && (
        <div
          className="mt-6 border-t-2"
          style={{
            borderColor: config.colors.accent || config.colors.primary,
          }}
        />
      )}
    </header>
  );

  const renderSummary = () => {
    if (!personalInfo.summary) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Professional Summary</SectionHeading>
        <TextBlock text={personalInfo.summary} color={config.colors.muted} />
      </section>
    );
  };

  const renderExperience = () => {
    if (!hasItems(experience)) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Experience</SectionHeading>

        <div className="space-y-5">
          {experience.map((item, index) => {
            const employmentType = formatEmploymentType(item.employmentType);

            return (
              <div key={item.id || item._id || index}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      className="text-[15px] font-bold"
                      style={{
                        color: config.colors.text,
                        fontFamily: config.font.heading,
                      }}
                    >
                      {getExperienceTitle(item)}
                    </h3>

                    <p
                      className="text-[13px] font-medium"
                      style={{
                        color: config.colors.muted,
                      }}
                    >
                      {item.company}
                      {item.location ? ` • ${item.location}` : ""}
                      {employmentType ? ` • ${employmentType}` : ""}
                    </p>
                  </div>

                  <p
                    className="shrink-0 text-right text-[12px] font-medium"
                    style={{
                      color: config.colors.muted,
                    }}
                  >
                    {formatDateRange(item)}
                  </p>
                </div>

                <div className="mt-2">
                  <TextBlock text={item.description} color={config.colors.muted} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderEducation = () => {
    if (!hasItems(education)) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Education</SectionHeading>

        <div className="space-y-4">
          {education.map((item, index) => (
            <div key={item.id || item._id || index}>
              <div className="flex justify-between gap-4">
                <div>
                  <h3
                    className="text-[15px] font-bold"
                    style={{
                      color: config.colors.text,
                      fontFamily: config.font.heading,
                    }}
                  >
                    {getEducationTitle(item)}
                  </h3>

                  <p
                    className="text-[13px] italic"
                    style={{
                      color: config.colors.muted,
                    }}
                  >
                    {item.institution}
                  </p>

                  {item.grade && (
                    <p
                      className="mt-1 text-[12px]"
                      style={{
                        color: config.colors.muted,
                      }}
                    >
                      Grade: {item.grade}
                    </p>
                  )}
                </div>

                <p
                  className="shrink-0 text-right text-[12px]"
                  style={{
                    color: config.colors.muted,
                  }}
                >
                  {formatDateRange(item)}
                </p>
              </div>

              {item.description && (
                <div className="mt-2">
                  <TextBlock text={item.description} color={config.colors.muted} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderSkills = () => {
    if (!normalizedSkills.length) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Core Skills</SectionHeading>
        <p
          className="text-[13px] leading-6"
          style={{
            color: config.colors.muted,
          }}
        >
          {normalizedSkills.join(" • ")}
        </p>
      </section>
    );
  };

  const renderProjects = () => {
    if (!hasItems(projects)) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Projects</SectionHeading>

        <div className="space-y-4">
          {projects.map((project, index) => {
            const technologies = getProjectTechnologies(project);

            return (
              <div key={project.id || project._id || index}>
                <h3
                  className="text-[15px] font-bold"
                  style={{
                    color: config.colors.text,
                    fontFamily: config.font.heading,
                  }}
                >
                  {getProjectTitle(project)}
                </h3>

                {technologies && (
                  <p
                    className="text-[12px] italic"
                    style={{
                      color: config.colors.muted,
                    }}
                  >
                    {technologies}
                  </p>
                )}

                <div className="mt-2">
                  <TextBlock text={project.description} color={config.colors.muted} />
                </div>

                {(project.projectUrl || project.githubUrl) && (
                  <p
                    className="mt-1 text-[12px]"
                    style={{
                      color: config.colors.muted,
                    }}
                  >
                    {project.projectUrl && <>Live: {project.projectUrl}</>}
                    {project.projectUrl && project.githubUrl && " | "}
                    {project.githubUrl && <>GitHub: {project.githubUrl}</>}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderCertifications = () => {
    if (!hasItems(certifications)) {
      return null;
    }

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Certifications</SectionHeading>

        <div className="space-y-3">
          {certifications.map((cert, index) => (
            <div
              key={cert.id || cert._id || index}
              className="border-l-4 pl-3"
              style={{
                borderColor: config.colors.border,
              }}
            >
              <h3
                className="text-[14px] font-bold"
                style={{
                  color: config.colors.text,
                  fontFamily: config.font.heading,
                }}
              >
                {cert.name}
              </h3>

              {cert.issuer && (
                <p
                  className="text-[12px]"
                  style={{
                    color: config.colors.muted,
                  }}
                >
                  {cert.issuer}
                  {cert.issueDate ? ` • ${cert.issueDate}` : ""}
                </p>
              )}

              {cert.credentialId && (
                <p
                  className="text-[12px]"
                  style={{
                    color: config.colors.muted,
                  }}
                >
                  Credential ID: {cert.credentialId}
                </p>
              )}

              {cert.credentialUrl && (
                <p
                  className="text-[12px]"
                  style={{
                    color: config.colors.accent || config.colors.primary,
                  }}
                >
                  {cert.credentialUrl}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  };

  const sectionRenderers = {
    personalInfo: renderPersonalInfo,
    summary: renderSummary,
    experience: renderExperience,
    education: renderEducation,
    skills: renderSkills,
    projects: renderProjects,
    certifications: renderCertifications,
  };

  return (
    <div
      className="min-h-full px-8 py-8"
      style={{
        color: config.colors.text,
        backgroundColor: config.colors.background,
        fontFamily: config.font.body,
      }}
    >
      {config.sections.map((section) => {
        const renderSection = sectionRenderers[section];

        if (!renderSection) {
          return null;
        }

        return <div key={section}>{renderSection()}</div>;
      })}
    </div>
  );
};

ProfessionalTemplate.propTypes = {
  resumeData: PropTypes.shape({
    templateConfig: PropTypes.object,
    personalInfo: PropTypes.object,
    experience: PropTypes.array,
    education: PropTypes.array,
    skills: PropTypes.array,
    projects: PropTypes.array,
    certifications: PropTypes.array,
  }),
};

export default ProfessionalTemplate;