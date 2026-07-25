// src/components/resume/templates/CreativeTemplate.jsx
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
const creativeDefaultConfig = {
  id: "creative",
  name: "Creative",
  description: "Stylish resume template for designers, developers, and creative professionals.",
  category: "creative",
  isPremium: true,
  preview: "/resume-templates/creative/preview.svg",

  colors: {
    primary: "#7c3aed",
    secondary: "#f5f3ff",
    text: "#111827",
    muted: "#6b7280",
    border: "#ddd6fe",
  },

  font: {
    heading: "Inter",
    body: "Inter",
  },

  layout: {
    type: "two-column",
    spacing: "comfortable",
    sectionStyle: "accented",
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

const creativeDefaultConfig = {
  id: "creative",
  templateId: "creative",
  templateKey: "creative",
  name: "Creative",
  description:
    "A visually rich resume template for creative professionals while keeping the content organized and readable.",
  category: "creative",
  industry: "Design",
  isPremium: true,
  isActive: true,
  sortOrder: 4,

  preview: "/resume-templates/creative/preview.svg",
  previewImage: "/resume-templates/creative/preview.svg",
  thumbnail: "/resume-templates/creative/preview.svg",
  configPath: "/resume-templates/creative/template.json",

  atsScore: 88,
  rating: 4.9,
  usageCount: 0,
  atsFriendly: true,
  photoEnabled: true,
  accentBar: true,
  skillBadges: true,
  compactMode: false,

  colors: {
    primary: "#7c3aed",
    secondary: "#f5f3ff",
    accent: "#f59e0b",
    background: "#ffffff",
    surface: "#f5f3ff",
    text: "#111827",
    muted: "#6b7280",
    border: "#ddd6fe",
  },

  font: {
    heading: "Poppins",
    body: "Inter",
  },

  fonts: {
    heading: "Poppins",
    body: "Inter",
  },

  layout: {
    type: "two-column",
    spacing: "comfortable",
    headerAlignment: "left",
    sectionStyle: "accented",
    showIcons: true,
    showDividers: true,
  },

  sections: [
    "personalInfo",
    "summary",
    "skills",
    "projects",
    "experience",
    "education",
    "certifications",
  ],

  metadata: {
    recommendedFor: [
      "Designer",
      "Content Creator",
      "Marketing Specialist",
      "Video Editor",
      "Brand Strategist",
    ],
    difficulty: "intermediate",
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
    ...creativeDefaultConfig,
    ...(resumeData.templateConfig || {}),
    colors: {
      ...creativeDefaultConfig.colors,
      ...(resumeData.templateConfig?.colors || {}),
    },
    font: {
      ...creativeDefaultConfig.font,
      ...(resumeData.templateConfig?.font || {}),
    },
    layout: {
      ...creativeDefaultConfig.layout,
      ...(resumeData.templateConfig?.layout || {}),
    },
    sections: resumeData.templateConfig?.sections || creativeDefaultConfig.sections,
  };
}; */

const getTemplateConfig = (resumeData = {}) => {
  const templateConfig = resumeData.templateConfig || {};

  const mergedFont = {
    ...creativeDefaultConfig.font,
    ...(templateConfig.font || templateConfig.fonts || {}),
  };

  return {
    ...creativeDefaultConfig,
    ...templateConfig,

    colors: {
      ...creativeDefaultConfig.colors,
      ...(templateConfig.colors || {}),
    },

    font: mergedFont,
    fonts: {
      ...creativeDefaultConfig.fonts,
      ...(templateConfig.fonts || templateConfig.font || {}),
    },

    layout: {
      ...creativeDefaultConfig.layout,
      ...(templateConfig.layout || {}),
    },

    sections:
      Array.isArray(templateConfig.sections) &&
        templateConfig.sections.length > 0
        ? templateConfig.sections
        : creativeDefaultConfig.sections,

    photoEnabled:
      templateConfig.photoEnabled ??
      creativeDefaultConfig.photoEnabled,

    skillBadges:
      templateConfig.skillBadges ??
      creativeDefaultConfig.skillBadges,

    accentBar:
      templateConfig.accentBar ??
      creativeDefaultConfig.accentBar,

    compactMode:
      templateConfig.compactMode ??
      creativeDefaultConfig.compactMode,
  };
};

const getSpacingClass = (spacing) => {
  switch (spacing) {
    case "compact": return "mt-5";
    case "relaxed": return "mt-8";
    case "comfortable":
    default: return "mt-7";
  }
};

const TextBlock = ({ text, color }) => {
  if (!text) return null;
  return (
    <p className="whitespace-pre-line text-[12.5px] leading-6" style={{ color }}>
      {text}
    </p>
  );
};

TextBlock.propTypes = {
  text: PropTypes.string,
  color: PropTypes.string,
};

const MainHeading = ({ children, config }) => {
  return (
    <h2
      className="mb-3 border-b pb-2 text-[15px] font-bold uppercase tracking-wider print:break-after-avoid"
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

MainHeading.propTypes = {
  children: PropTypes.node,
  config: PropTypes.object.isRequired,
};

const SidebarHeading = ({ children, config }) => {
  return (
    <h2
      className="mb-3 text-[12px] font-bold uppercase tracking-[0.2em]"
      style={{
        color: config.colors.secondary,
        fontFamily: config.font.heading,
      }}
    >
      {children}
    </h2>
  );
};

SidebarHeading.propTypes = {
  children: PropTypes.node,
  config: PropTypes.object.isRequired,
};

const CreativeTemplate = ({ resumeData = {} }) => {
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

  const renderSidebar = () => (
    <aside
      className="p-6 text-white h-full"
      style={{
        backgroundColor: config.colors.primary,
        fontFamily: config.font.body,
      }}
    >
      {config.photoEnabled && personalInfo.profileImage && (
        <img
          src={personalInfo.profileImage}
          alt={personalInfo.fullName || "Profile"}
          className="mb-6 h-28 w-28 rounded-full border-4 object-cover"
          style={{ borderColor: config.colors.secondary }}
        />
      )}

      <h1
        className="text-2xl font-extrabold uppercase leading-tight tracking-tight"
        style={{ fontFamily: config.font.heading }}
      >
        {personalInfo.fullName || "Your Name"}
      </h1>

      {(personalInfo.jobTitle || personalInfo.title) && (
        <p className="mt-2 text-[13px] font-medium" style={{ color: config.colors.secondary }}>
          {personalInfo.jobTitle || personalInfo.title}
        </p>
      )}

      <div className="mt-6 h-px bg-white/25" />

      {contactItems.length > 0 && (
        <section className="mt-6">
          <SidebarHeading config={config}>Contact</SidebarHeading>
          <div className="space-y-2 text-[12px] leading-5 text-white/90">
            {contactItems.map((item) => (
              <p key={item} className="break-all">{item}</p>
            ))}
          </div>
        </section>
      )}

      {socialLinks.length > 0 && (
        <section className="mt-6">
          <SidebarHeading config={config}>Links</SidebarHeading>
          <div className="space-y-2 text-[12px] leading-5 text-white/90">
            {socialLinks.map((item) => (
              <p key={item.label} className="truncate">
                <span className="font-semibold">{item.label}:</span> {item.value}
              </p>
            ))}
          </div>
        </section>
      )}

      {normalizedSkills.length > 0 && (
        <section className="mt-6">
          <SidebarHeading config={config}>Skills</SidebarHeading>
          <div className="flex flex-wrap gap-2">
            {normalizedSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full px-3 py-1 text-[11px] font-medium"
                style={{
                  backgroundColor: "rgba(255,255,255,0.15)",
                  color: "#ffffff",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {hasItems(certifications) && (
        <section className="mt-6">
          <SidebarHeading config={config}>Certificates</SidebarHeading>
          <div className="space-y-3">
            {certifications.map((cert, index) => (
              <div key={cert.id || cert._id || index} className="break-inside-avoid">
                <h3 className="text-[12px] font-semibold text-white">{cert.name}</h3>
                {cert.issuer && <p className="text-[11px] text-white/70">{cert.issuer}</p>}
                {cert.issueDate && <p className="text-[11px] text-white/60">{cert.issueDate}</p>}
              </div>
            ))}
          </div>
        </section>
      )}
    </aside>
  );

  const renderSummary = () => {
    if (!personalInfo.summary) return null;
    return (
      <section className="first:mt-0">
        <MainHeading config={config}>Profile</MainHeading>
        <TextBlock text={personalInfo.summary} color={config.colors.muted} />
      </section>
    );
  };

  const renderExperience = () => {
    if (!hasItems(experience)) return null;

    return (
      <section className={sectionSpacing}>
        {/* 🛠️ FIXED: Replaced non-existent SectionHeading element wrapper */}
        <MainHeading config={config}>Experience</MainHeading>

        <div className="space-y-5">
          {experience.map((item, index) => {
            const employmentType = formatEmploymentType(item.employmentType);

            return (
              /* 🛠️ IMPROVEMENT: Added break prevention constraints for beautiful PDF printing */
              <div key={item.id || item._id || index} className="break-inside-avoid print:break-inside-avoid">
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

                    <p className="text-[13px] font-medium" style={{ color: config.colors.muted }}>
                      {item.company}
                      {item.location ? ` • ${item.location}` : ""}
                      {employmentType ? ` • ${employmentType}` : ""}
                    </p>
                  </div>

                  <p className="shrink-0 text-right text-[12px] font-medium" style={{ color: config.colors.primary }}>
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
        <MainHeading config={config}>Education</MainHeading>

        <div className="space-y-4">
          {education.map((item, index) => (
            <div key={item.id || item._id || index} className="break-inside-avoid print:break-inside-avoid">
              <div className="flex justify-between gap-4 items-start">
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

                  <p className="text-[13px]" style={{ color: config.colors.muted }}>
                    {item.institution}
                  </p>

                  {item.grade && (
                    <p className="mt-1 text-[12px]" style={{ color: config.colors.muted }}>
                      {item.grade}
                    </p>
                  )}
                </div>

                <p className="shrink-0 text-right text-[12px] font-medium" style={{ color: config.colors.primary }}>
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
        <MainHeading config={config}>Projects</MainHeading>

        <div className="space-y-5">
          {projects.map((project, index) => {
            const technologies = getProjectTechnologies(project);

            return (
              <div key={project.id || project._id || index} className="break-inside-avoid print:break-inside-avoid">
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
                  <p className="mt-1 text-[12px] font-medium" style={{ color: config.colors.accent || config.colors.primary }}>
                    {technologies}
                  </p>
                )}

                <div className="mt-2">
                  <TextBlock text={project.description} color={config.colors.muted} />
                </div>

                {(project.projectUrl || project.githubUrl) && (
                  <p className="mt-1 text-[12px]" style={{ color: config.colors.muted }}>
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

  const sectionRenderers = {
    summary: renderSummary,
    experience: renderExperience,
    education: renderEducation,
    projects: renderProjects,
  };

  const mainSections = config.sections.filter(
    (section) => !["personalInfo", "skills", "certifications"].includes(section)
  );

  return (
    /* 🛠️ FIXED & IMPROVED FOR A4 LIVE PRINTING:
      Swapped flex boundaries with rigid, high-accuracy paper dimensional constraints 
    */

  <div
    className="grid grid-cols-[240px_1fr] w-[210mm] min-h-[297mm] shadow-md print:shadow-none box-border text-left"
    style={{
      color: config.colors.text,
      fontFamily: config.font.body,
      backgroundColor: config.colors.background,
    }}
  >
    {renderSidebar()}

    <main
      className="p-8"
      style={{
        backgroundColor: config.colors.background,
      }}
    >
      {mainSections.map((section) => {
        const renderSection = sectionRenderers[section];
        if (!renderSection) return null;

        return <div key={section}>{renderSection()}</div>;
      })}
    </main>
  </div>

  );
};

CreativeTemplate.propTypes = {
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

export default CreativeTemplate;