// src/components/resume/templates/ModernTemplate.jsx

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
const modernDefaultConfig = {
  id: "modern",
  name: "Modern",
  description:
    "Clean modern resume template with bold headings and balanced spacing.",
  category: "modern",
  isPremium: false,
  preview: "/resume-templates/modern/preview.svg",

  colors: {
    primary: "#2563eb",
    secondary: "#eff6ff",
    text: "#111827",
    muted: "#6b7280",
    border: "#dbeafe",
  },

  font: {
    heading: "Inter",
    body: "Inter",
  },

  layout: {
    type: "single-column",
    spacing: "comfortable",
    sectionStyle: "bordered",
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
}; */

const modernDefaultConfig = {
  id: "modern",
  templateId: "modern",
  templateKey: "modern",
  name: "Modern",
  description:
    "A clean modern resume template with strong visual hierarchy for tech, product, and fresh graduate profiles.",
  category: "modern",
  industry: "Software",
  isPremium: false,
  isActive: true,
  sortOrder: 1,

  preview: "/resume-templates/modern/preview.svg",
  previewImage: "/resume-templates/modern/preview.svg",
  thumbnail: "/resume-templates/modern/preview.svg",
  configPath: "/resume-templates/modern/template.json",

  atsScore: 92,
  rating: 4.8,
  usageCount: 0,
  atsFriendly: true,
  photoEnabled: false,
  accentBar: true,
  skillBadges: true,
  compactMode: false,

  colors: {
    primary: "#2563eb",
    secondary: "#64748b",
    accent: "#0f172a",
    background: "#ffffff",
    surface: "#eff6ff",
    text: "#111827",
    muted: "#6b7280",
    border: "#dbeafe",
  },

  font: {
    heading: "Inter",
    body: "Inter",
  },

  fonts: {
    heading: "Inter",
    body: "Inter",
  },

  layout: {
    type: "single-column",
    spacing: "comfortable",
    headerAlignment: "left",
    sectionStyle: "bordered",
    showIcons: true,
    showDividers: true,
  },

  sections: [
    "personalInfo",
    "summary",
    "skills",
    "experience",
    "projects",
    "education",
    "certifications",
  ],

  metadata: {
    recommendedFor: [
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "UI/UX Designer",
      "Product Manager",
    ],
    difficulty: "beginner",
  },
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
};

/*
const getTemplateConfig = (resumeData = {}) => {
  return {
    ...modernDefaultConfig,
    ...(resumeData.templateConfig || {}),
    colors: {
      ...modernDefaultConfig.colors,
      ...(resumeData.templateConfig?.colors || {}),
    },
    font: {
      ...modernDefaultConfig.font,
      ...(resumeData.templateConfig?.font || {}),
    },
    layout: {
      ...modernDefaultConfig.layout,
      ...(resumeData.templateConfig?.layout || {}),
    },
    sections:
      resumeData.templateConfig?.sections || modernDefaultConfig.sections,
  };
}; */

const getTemplateConfig = (resumeData = {}) => {
  const templateConfig = resumeData.templateConfig || {};

  const mergedFont = {
    ...modernDefaultConfig.font,
    ...(templateConfig.font || templateConfig.fonts || {}),
  };

  return {
    ...modernDefaultConfig,
    ...templateConfig,

    colors: {
      ...modernDefaultConfig.colors,
      ...(templateConfig.colors || {}),
    },

    font: mergedFont,

    fonts: {
      ...modernDefaultConfig.fonts,
      ...(templateConfig.fonts || templateConfig.font || {}),
    },

    layout: {
      ...modernDefaultConfig.layout,
      ...(templateConfig.layout || {}),
    },

    sections:
      Array.isArray(templateConfig.sections) &&
      templateConfig.sections.length > 0
        ? templateConfig.sections
        : modernDefaultConfig.sections,

    photoEnabled:
      templateConfig.photoEnabled ??
      modernDefaultConfig.photoEnabled,

    accentBar:
      templateConfig.accentBar ??
      modernDefaultConfig.accentBar,

    skillBadges:
      templateConfig.skillBadges ??
      modernDefaultConfig.skillBadges,

    compactMode:
      templateConfig.compactMode ??
      modernDefaultConfig.compactMode,
  };
};

const getSpacingClass = (spacing) => {
  switch (spacing) {
    case "compact":
      return "mt-4";
    case "relaxed":
      return "mt-8";
    case "comfortable":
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

  const isBordered = config.layout.sectionStyle === "bordered" && config.layout.showDividers;

  return (
    <h2
      className={`
        mb-3
        pb-1
        text-sm
        font-bold
        uppercase
        tracking-wider
        ${isBordered ? "border-b" : ""}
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

const ModernTemplate = ({ resumeData = {} }) => {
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
    <header
      className={`pb-6 ${config.accentBar ? "border-b-4" : ""}`}
      style={{
        borderColor: config.colors.primary,
      }}
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1
            className="text-4xl font-extrabold uppercase tracking-tight"
            style={{
              color: config.colors.text,
              fontFamily: config.font.heading,
            }}
          >
            {personalInfo.fullName || "Your Name"}
          </h1>

          {(personalInfo.jobTitle || personalInfo.title) && (
            <p
              className="mt-2 text-lg font-medium"
              style={{
                color: config.colors.primary,
              }}
            >
              {personalInfo.jobTitle || personalInfo.title}
            </p>
          )}
        </div>

        {config.photoEnabled && personalInfo.profileImage && (
          <img
            src={personalInfo.profileImage}
            alt={personalInfo.fullName || "Profile"}
            className="h-24 w-24 rounded-full border-4 object-cover"
            style={{
              borderColor: config.colors.surface,
            }}
          />
        )}
      </div>

      {contactItems.length > 0 && (
        <div
          className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px]"
          style={{
            color: config.colors.muted,
          }}
        >
          {contactItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}

      {socialLinks.length > 0 && (
        <div
          className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px]"
          style={{
            color: config.colors.primary,
          }}
        >
          {socialLinks.map((item) => (
            <span key={item.label}>
              <span className="font-semibold">{item.label}: </span>
              {item.value}
            </span>
          ))}
        </div>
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

  const renderSkills = () => {
    if (!normalizedSkills.length) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Skills</SectionHeading>
        <div className="flex flex-wrap gap-2">
          {normalizedSkills.map((skill) => (
            <span
              key={skill}
              className={
                config.skillBadges
                  ? "rounded-full border px-3 py-1 text-[12px] font-medium"
                  : "text-[13px] font-medium"
              }
              style={
                config.skillBadges
                  ? {
                    backgroundColor: config.colors.surface,
                    borderColor: config.colors.border,
                    color: config.colors.primary,
                  }
                  : {
                    color: config.colors.muted,
                  }
              }
            >
              {skill}
            </span>
          ))}
        </div>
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
              <div className="flex items-start justify-between gap-4">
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
                    className="text-[13px] font-medium"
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
                  className="shrink-0 text-right text-[12px] font-medium"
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

  const renderProjects = () => {
    if (!hasItems(projects)) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Projects</SectionHeading>

        <div className="space-y-5">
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
                    className="mt-1 text-[12px] font-medium"
                    style={{
                      color: config.colors.primary,
                    }}
                  >
                    {technologies}
                  </p>
                )}

                <div className="mt-2">
                  <TextBlock text={project.description} color={config.colors.muted} />
                </div>

                {(project.projectUrl || project.githubUrl) && (
                  <div
                    className="mt-1 flex flex-wrap gap-x-4 text-[12px]"
                    style={{
                      color: config.colors.muted,
                    }}
                  >
                    {project.projectUrl && (
                      <span>Live: {project.projectUrl}</span>
                    )}

                    {project.githubUrl && (
                      <span>GitHub: {project.githubUrl}</span>
                    )}
                  </div>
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

        <div className="grid gap-3 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <div
              key={cert.id || cert._id || index}
              className="rounded-lg border p-3"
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
                </p>
              )}

              {(cert.issueDate || cert.credentialId) && (
                <p
                  className="mt-1 text-[12px]"
                  style={{
                    color: config.colors.muted,
                  }}
                >
                  {cert.issueDate}
                  {cert.issueDate && cert.credentialId ? " • " : ""}
                  {cert.credentialId}
                </p>
              )}

              {cert.credentialUrl && (
                <p
                  className="mt-1 text-[12px]"
                  style={{
                    color: config.colors.primary,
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

ModernTemplate.propTypes = {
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

export default ModernTemplate;