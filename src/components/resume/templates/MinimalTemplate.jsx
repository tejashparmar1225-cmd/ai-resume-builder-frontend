// src/components/resume/templates/MinimalTemplate.jsx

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
const minimalDefaultConfig = {
  id: "minimal",
  name: "Minimal",
  description:
    "Simple minimal resume template focused on readability and clean structure.",
  category: "minimal",
  isPremium: false,
  preview: "/resume-templates/minimal/preview.svg",

  colors: {
    primary: "#374151",
    secondary: "#ffffff",
    text: "#111827",
    muted: "#6b7280",
    border: "#e5e7eb",
  },

  font: {
    heading: "Inter",
    body: "Inter",
  },

  layout: {
    type: "single-column",
    spacing: "compact",
    sectionStyle: "minimal",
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

const minimalDefaultConfig = {
  id: "minimal",
  templateId: "minimal",
  templateKey: "minimal",
  name: "Minimal",
  description:
    "A simple, distraction-free resume template focused on readability and ATS compatibility.",
  category: "minimal",
  industry: "Software",
  isPremium: false,
  isActive: true,
  sortOrder: 3,

  preview: "/resume-templates/minimal/preview.svg",
  previewImage: "/resume-templates/minimal/preview.svg",
  thumbnail: "/resume-templates/minimal/preview.svg",
  configPath: "/resume-templates/minimal/template.json",

  atsScore: 95,
  rating: 4.7,
  usageCount: 0,
  atsFriendly: true,
  photoEnabled: false,
  accentBar: false,
  skillBadges: false,
  compactMode: true,

  colors: {
    primary: "#111827",
    secondary: "#374151",
    accent: "#6b7280",
    background: "#ffffff",
    surface: "#ffffff",
    text: "#111827",
    muted: "#6b7280",
    border: "#e5e7eb",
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
    spacing: "compact",
    headerAlignment: "left",
    sectionStyle: "minimal",
    showIcons: false,
    showDividers: false,
  },

  sections: [
    "personalInfo",
    "summary",
    "skills",
    "experience",
    "education",
    "projects",
    "certifications",
  ],

  metadata: {
    recommendedFor: [
      "Entry Level Resume",
      "Internship Resume",
      "Academic Resume",
      "Simple Job Application Resume",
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
    ...minimalDefaultConfig,
    ...(resumeData.templateConfig || {}),

    colors: {
      ...minimalDefaultConfig.colors,
      ...(resumeData.templateConfig?.colors || {}),
    },

    font: {
      ...minimalDefaultConfig.font,
      ...(resumeData.templateConfig?.font || {}),
    },

    layout: {
      ...minimalDefaultConfig.layout,
      ...(resumeData.templateConfig?.layout || {}),
    },

    sections:
      resumeData.templateConfig?.sections ||
      minimalDefaultConfig.sections,
  };
}; */

const getTemplateConfig = (resumeData = {}) => {
  const templateConfig = resumeData.templateConfig || {};

  const mergedFont = {
    ...minimalDefaultConfig.font,
    ...(templateConfig.font || templateConfig.fonts || {}),
  };

  return {
    ...minimalDefaultConfig,
    ...templateConfig,

    colors: {
      ...minimalDefaultConfig.colors,
      ...(templateConfig.colors || {}),
    },

    font: mergedFont,

    fonts: {
      ...minimalDefaultConfig.fonts,
      ...(templateConfig.fonts || templateConfig.font || {}),
    },

    layout: {
      ...minimalDefaultConfig.layout,
      ...(templateConfig.layout || {}),
    },

    sections:
      Array.isArray(templateConfig.sections) &&
      templateConfig.sections.length > 0
        ? templateConfig.sections
        : minimalDefaultConfig.sections,

    photoEnabled:
      templateConfig.photoEnabled ??
      minimalDefaultConfig.photoEnabled,

    skillBadges:
      templateConfig.skillBadges ??
      minimalDefaultConfig.skillBadges,

    accentBar:
      templateConfig.accentBar ??
      minimalDefaultConfig.accentBar,

    compactMode:
      templateConfig.compactMode ??
      minimalDefaultConfig.compactMode,
  };
};

const getSpacingClass = (spacing) => {
  switch (spacing) {
    case "compact":
      return "mt-5";

    case "comfortable":
      return "mt-7";

    case "relaxed":
      return "mt-8";

    default:
      return "mt-6";
  }
};

const TextBlock = ({ text, color }) => {
  if (!text) return null;

  return (
    <p
      className="whitespace-pre-line text-[12.5px] leading-6"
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
  return (
    <h2
      className="
        mb-3
        text-[12px]
        font-bold
        uppercase
        tracking-[0.25em]
      "
      style={{
        color: config.colors.primary,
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

const MinimalTemplate = ({ resumeData = {} }) => {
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
    <header>
      <h1
        className="text-4xl font-light tracking-tight"
        style={{
          color: config.colors.text,
          fontFamily: config.font.heading,
        }}
      >
        {personalInfo.fullName || "Your Name"}
      </h1>

      {(personalInfo.jobTitle || personalInfo.title) && (
        <p
          className="mt-2 text-[15px]"
          style={{
            color: config.colors.muted,
          }}
        >
          {personalInfo.jobTitle || personalInfo.title}
        </p>
      )}

      {config.layout.showDividers && (
        <div
          className="mt-5 h-px"
          style={{
            backgroundColor: config.colors.border,
          }}
        />
      )}

      {contactItems.length > 0 && (
        <p
          className="mt-4 text-[12px]"
          style={{
            color: config.colors.muted,
          }}
        >
          {contactItems.join(" / ")}
        </p>
      )}

      {socialLinks.length > 0 && (
        <p
          className="mt-1 text-[12px]"
          style={{
            color: config.colors.muted,
          }}
        >
          {socialLinks.map((item) => item.value).join(" / ")}
        </p>
      )}
    </header>
  );

  const renderSummary = () => {
    if (!personalInfo.summary) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Summary</SectionHeading>

        <TextBlock
          text={personalInfo.summary}
          color={config.colors.muted}
        />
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
                  <TextBlock
                    text={item.description}
                    color={config.colors.muted}
                  />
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

        <div className="space-y-5">
          {education.map((item, index) => (
            <div
              key={item.id || item._id || index}
              className="grid gap-2 md:grid-cols-[140px_1fr]"
            >
              <p
                className="text-[12px]"
                style={{
                  color: config.colors.muted,
                }}
              >
                {formatDateRange(item)}
              </p>

              <div>
                <h3
                  className="text-[15px] font-semibold"
                  style={{
                    color: config.colors.text,
                    fontFamily: config.font.heading,
                  }}
                >
                  {getEducationTitle(item)}
                </h3>

                <p
                  className="text-[13px]"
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
                    {item.grade}
                  </p>
                )}

                {item.description && (
                  <div className="mt-2">
                    <TextBlock
                      text={item.description}
                      color={config.colors.muted}
                    />
                  </div>
                )}
              </div>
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
        <SectionHeading config={config}>Skills</SectionHeading>

        <div className="flex flex-wrap gap-x-3 gap-y-2">
          {normalizedSkills.map((skill) => (
            <span
              key={skill}
              className="text-[13px]"
              style={{
                color: config.colors.muted,
              }}
            >
              {skill}
            </span>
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
                  className="text-[15px] font-semibold"
                  style={{
                    color: config.colors.text,
                    fontFamily: config.font.heading,
                  }}
                >
                  {getProjectTitle(project)}
                </h3>

                {technologies && (
                  <p
                    className="mt-1 text-[12px]"
                    style={{
                      color: config.colors.muted,
                    }}
                  >
                    {technologies}
                  </p>
                )}

                <div className="mt-2">
                  <TextBlock
                    text={project.description}
                    color={config.colors.muted}
                  />
                </div>

                {(project.projectUrl || project.githubUrl) && (
                  <p
                    className="mt-1 text-[12px]"
                    style={{
                      color: config.colors.muted,
                    }}
                  >
                    {project.projectUrl && <>Live: {project.projectUrl}</>}
                    {project.projectUrl && project.githubUrl && " / "}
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
    if (!hasItems(certifications)) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>Certifications</SectionHeading>

        <div className="space-y-3">
          {certifications.map((cert, index) => (
            <div key={cert.id || cert._id || index}>
              <h3
                className="text-[14px] font-semibold"
                style={{
                  color: config.colors.text,
                  fontFamily: config.font.heading,
                }}
              >
                {cert.name}
              </h3>

              <p
                className="text-[12px]"
                style={{
                  color: config.colors.muted,
                }}
              >
                {cert.issuer}
                {cert.issueDate ? ` / ${cert.issueDate}` : ""}
              </p>

              {cert.credentialId && (
                <p
                  className="text-[12px]"
                  style={{
                    color: config.colors.muted,
                  }}
                >
                  {cert.credentialId}
                </p>
              )}

              {cert.credentialUrl && (
                <p
                  className="text-[12px]"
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

MinimalTemplate.propTypes = {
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

export default MinimalTemplate;