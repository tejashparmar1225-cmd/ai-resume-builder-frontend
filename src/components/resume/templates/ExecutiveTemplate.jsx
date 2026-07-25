// src/components/resume/templates/ExecutiveTemplate.jsx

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
const executiveDefaultConfig = {
  id: "executive",
  name: "Executive",
  description:
    "Premium executive resume template for senior, leadership, and management roles.",
  category: "executive",
  isPremium: true,
  preview: "/resume-templates/executive/preview.svg",

  colors: {
    primary: "#92400e",
    secondary: "#fffbeb",
    text: "#111827",
    muted: "#57534e",
    border: "#fde68a",
  },

  font: {
    heading: "Georgia",
    body: "Inter",
  },

  layout: {
    type: "single-column",
    spacing: "luxury",
    sectionStyle: "executive",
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

const executiveDefaultConfig = {
  id: "executive",
  templateId: "executive",
  templateKey: "executive",
  name: "Executive",
  description:
    "A premium leadership-focused resume template for senior professionals, managers, founders, and executives.",
  category: "executive",
  industry: "Business",
  isPremium: true,
  isActive: true,
  sortOrder: 5,

  preview: "/resume-templates/executive/preview.svg",
  previewImage: "/resume-templates/executive/preview.svg",
  thumbnail: "/resume-templates/executive/preview.svg",
  configPath: "/resume-templates/executive/template.json",

  atsScore: 89,
  rating: 4.9,
  usageCount: 0,
  atsFriendly: true,
  photoEnabled: false,
  accentBar: false,
  skillBadges: false,
  compactMode: false,

  colors: {
    primary: "#111827",
    secondary: "#374151",
    accent: "#b45309",
    background: "#ffffff",
    surface: "#fffbeb",
    text: "#111827",
    muted: "#6b7280",
    border: "#fde68a",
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
    spacing: "comfortable",
    headerAlignment: "center",
    sectionStyle: "executive",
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
      "Engineering Manager",
      "Product Leader",
      "Founder",
      "Director",
      "Senior Consultant",
    ],
    difficulty: "advanced",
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
    ...executiveDefaultConfig,
    ...(resumeData.templateConfig || {}),

    colors: {
      ...executiveDefaultConfig.colors,
      ...(resumeData.templateConfig?.colors || {}),
    },

    font: {
      ...executiveDefaultConfig.font,
      ...(resumeData.templateConfig?.font || {}),
    },

    layout: {
      ...executiveDefaultConfig.layout,
      ...(resumeData.templateConfig?.layout || {}),
    },

    sections:
      resumeData.templateConfig?.sections ||
      executiveDefaultConfig.sections,
  };
}; */

const getTemplateConfig = (resumeData = {}) => {
  const templateConfig = resumeData.templateConfig || {};

  const mergedFont = {
    ...executiveDefaultConfig.font,
    ...(templateConfig.font || templateConfig.fonts || {}),
  };

  return {
    ...executiveDefaultConfig,
    ...templateConfig,

    colors: {
      ...executiveDefaultConfig.colors,
      ...(templateConfig.colors || {}),
    },

    font: mergedFont,

    fonts: {
      ...executiveDefaultConfig.fonts,
      ...(templateConfig.fonts || templateConfig.font || {}),
    },

    layout: {
      ...executiveDefaultConfig.layout,
      ...(templateConfig.layout || {}),
    },

    sections:
      Array.isArray(templateConfig.sections) &&
      templateConfig.sections.length > 0
        ? templateConfig.sections
        : executiveDefaultConfig.sections,

    photoEnabled:
      templateConfig.photoEnabled ??
      executiveDefaultConfig.photoEnabled,

    skillBadges:
      templateConfig.skillBadges ??
      executiveDefaultConfig.skillBadges,

    accentBar:
      templateConfig.accentBar ??
      executiveDefaultConfig.accentBar,

    compactMode:
      templateConfig.compactMode ??
      executiveDefaultConfig.compactMode,
  };
};

const getSpacingClass = (spacing) => {
  switch (spacing) {
    case "compact":
      return "mt-5";
    case "standard":
      return "mt-6";
    case "comfortable":
      return "mt-7";
    case "luxury":
    default:
      return "mt-8";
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
  return (
    <div className="mb-4 flex items-center gap-3">
      <h2
        className="
          text-[14px]
          font-bold
          uppercase
          tracking-[0.22em]
        "
        style={{
          color: config.colors.text,
          fontFamily: config.font.heading,
        }}
      >
        {children}
      </h2>

      <div
        className="h-px flex-1"
        style={{
          backgroundColor: config.colors.accent || config.colors.primary,
        }}
      />
    </div>
  );
};

SectionHeading.propTypes = {
  children: PropTypes.node,
  config: PropTypes.object.isRequired,
};

const ExecutiveTemplate = ({ resumeData = {} }) => {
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

  // FIXED: Changed to an arrow function returning JSX to match the renderer map execution
  const renderPersonalInfo = () => (
    <header
      className="px-8 py-8"
      style={{
        backgroundColor: config.colors.text,
        color: "#ffffff",
      }}
    >
      <p
        className="
          mb-3
          text-[11px]
          font-semibold
          uppercase
          tracking-[0.35em]
        "
        style={{
          color: config.colors.border,
        }}
      >
        Executive Resume
      </p>

      <div className="flex items-start justify-between gap-6">
        <div>
          <h1
            className="
              text-4xl
              font-bold
              uppercase
              tracking-tight
            "
            style={{
              fontFamily: config.font.heading,
            }}
          >
            {personalInfo.fullName || "Your Name"}
          </h1>

          {(personalInfo.jobTitle || personalInfo.title) && (
            <p className="mt-2 text-[16px] font-medium text-white/80">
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
              borderColor: config.colors.accent || config.colors.primary,
            }}
          />
        )}
      </div>

      {contactItems.length > 0 && (
        <p className="mt-5 text-[12px] text-white/75">
          {contactItems.join("  •  ")}
        </p>
      )}

      {socialLinks.length > 0 && (
        <p
          className="mt-1 text-[12px]"
          style={{
            color: config.colors.border,
          }}
        >
          {socialLinks.map((item) => item.value).join("  •  ")}
        </p>
      )}
    </header>
  );

  const renderSummary = () => {
    if (!personalInfo.summary) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>
          Executive Profile
        </SectionHeading>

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
        <SectionHeading config={config}>
          Experience
        </SectionHeading>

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
        <SectionHeading config={config}>
          Education
        </SectionHeading>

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
                </div>

                <p
                  className="shrink-0 text-right text-[12px] font-semibold"
                  style={{
                    color: config.colors.primary,
                  }}
                >
                  {formatDateRange(item)}
                </p>
              </div>

              {item.description && (
                <div className="mt-2">
                  <TextBlock
                    text={item.description}
                    color={config.colors.muted}
                  />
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
        <SectionHeading config={config}>
          Core Competencies
        </SectionHeading>

        <div className="flex flex-wrap gap-2">
          {normalizedSkills.map((skill) => (
            <span
              key={skill}
              className="
                border
                px-3
                py-1
                text-[12px]
                font-medium
              "
              style={{
                borderColor: config.colors.accent || config.colors.primary,
                color: config.colors.text,
                backgroundColor: config.colors.surface,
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
        <SectionHeading config={config}>
          Strategic Projects
        </SectionHeading>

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
                    className="mt-1 text-[12px] font-semibold"
                    style={{
                      color: config.colors.primary,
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
    if (!hasItems(certifications)) return null;

    return (
      <section className={sectionSpacing}>
        <SectionHeading config={config}>
          Credentials
        </SectionHeading>

        <div className="grid gap-3 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <div
              key={cert.id || cert._id || index}
              className="border-l-4 px-3 py-2"
              style={{
                borderColor: config.colors.accent || config.colors.primary,
                backgroundColor: config.colors.surface,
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
      className="min-h-full"
      style={{
        color: config.colors.text,
        fontFamily: config.font.body,
        backgroundColor: config.colors.background,
      }}
    >
      {config.sections.map((section) => {
        const renderSection = sectionRenderers[section];

        if (!renderSection) return null;

        // FIXED: personalInfo should sit flush at the top without inner padding
        if (section === "personalInfo") {
          return <div key={section}>{renderSection()}</div>;
        }

        // Wrap non-header contents to ensure proper side/bottom padding 
        return (
          <div key={section} className="px-8 pb-1">
            {renderSection()}
          </div>
        );
      })}
    </div>
  );
};

ExecutiveTemplate.propTypes = {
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

export default ExecutiveTemplate;