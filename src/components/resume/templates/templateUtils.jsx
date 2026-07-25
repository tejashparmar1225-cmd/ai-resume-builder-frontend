// src/components/resume/templates/templateUtils.jsx

export const getText = (value, fallback = "") => {
  if (value === null || value === undefined) {
    return fallback;
  }

  if (typeof value === "string") {
    return value.trim() || fallback;
  }

  if (typeof value === "number") {
    return String(value);
  }

  return fallback;
};

export const getSkillName = (skill) => {
  if (typeof skill === "string") {
    return skill;
  }

  return (
    skill?.name ||
    skill?.label ||
    skill?.title ||
    ""
  );
};

export const normalizeSkills = (skills = []) => {
  if (!Array.isArray(skills)) {
    return [];
  }

  return skills
    .map(getSkillName)
    .filter(Boolean);
};

export const getProjectTitle = (project = {}) => {
  return (
    project.title ||
    project.name ||
    "Untitled Project"
  );
};

export const getProjectTechnologies = (project = {}) => {
  const technologies =
    project.technologies ||
    project.techStack ||
    project.skills ||
    [];

  if (Array.isArray(technologies)) {
    return technologies
      .map((item) =>
        typeof item === "string"
          ? item
          : item?.name || item?.label || ""
      )
      .filter(Boolean)
      .join(", ");
  }

  return technologies || "";
};

export const getExperienceTitle = (experience = {}) => {
  return (
    experience.position ||
    experience.jobTitle ||
    experience.role ||
    experience.title ||
    ""
  );
};

export const getEducationTitle = (education = {}) => {
  const degree = education.degree || "";
  const field =
    education.fieldOfStudy ||
    education.field ||
    education.specialization ||
    "";

  return [degree, field]
    .filter(Boolean)
    .join(" - ");
};

export const formatResumeDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
};

export const formatDateRange = (item = {}) => {
  const start = formatResumeDate(item.startDate);

  const end = item.currentlyWorking
    ? "Present"
    : formatResumeDate(item.endDate);

  if (!start && !end) {
    return "";
  }

  if (start && !end) {
    return start;
  }

  if (!start && end) {
    return end;
  }

  return `${start} - ${end}`;
};

export const getContactItems = (personalInfo = {}) => {
  return [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
  ].filter(Boolean);
};

export const getSocialLinks = (personalInfo = {}) => {
  return [
    {
      label: "LinkedIn",
      value: personalInfo.linkedin,
    },
    {
      label: "GitHub",
      value: personalInfo.github,
    },
    {
      label: "Portfolio",
      value:
        personalInfo.portfolio ||
        personalInfo.website,
    },
  ].filter((item) => item.value);
};

export const hasItems = (items) => {
  return Array.isArray(items) && items.length > 0;
};

export const SectionTitle = ({
  children,
  className = "",
}) => {
  return (
    <h2
      className={`
        mb-3
        border-b
        border-gray-300
        pb-1
        text-sm
        font-bold
        uppercase
        tracking-wider
        text-gray-900
        ${className}
      `}
    >
      {children}
    </h2>
  );
};