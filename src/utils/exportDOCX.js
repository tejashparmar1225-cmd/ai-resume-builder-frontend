// src/utils/exportDOCX.js

import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from "docx";

import { saveAs } from "file-saver";

const cleanText = (value = "") => {
  if (value === null || value === undefined) return "";

  return String(value)
    .replace(/\s+/g, " ")
    .trim();
};

const sanitizeFilename = (value = "resume") => {
  return cleanText(value)
    .replace(/[^a-z0-9]/gi, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
};

const formatDateRange = ({
  startDate,
  endDate,
  currentlyWorking,
}) => {
  const start = cleanText(startDate);
  const end = currentlyWorking
    ? "Present"
    : cleanText(endDate);

  if (start && end) return `${start} - ${end}`;
  if (start) return start;
  if (end) return end;

  return "";
};

const createText = (
  text,
  options = {}
) => {
  return new TextRun({
    text: cleanText(text),
    size: options.size || 22,
    bold: options.bold || false,
    italics: options.italics || false,
    color: options.color || "111827",
    break: options.break || 0,
  });
};

const createParagraph = (
  children = [],
  options = {}
) => {
  return new Paragraph({
    children,
    alignment: options.alignment || AlignmentType.LEFT,
    spacing: {
      before: options.before || 0,
      after: options.after || 120,
      line: options.line || 276,
    },
    bullet: options.bullet
      ? {
          level: 0,
        }
      : undefined,
  });
};

const createSectionTitle = (title) => {
  return new Paragraph({
    text: title,
    heading: HeadingLevel.HEADING_2,
    spacing: {
      before: 260,
      after: 120,
    },
    border: {
      bottom: {
        color: "2563EB",
        space: 1,
        style: BorderStyle.SINGLE,
        size: 8,
      },
    },
  });
};

const createBulletParagraph = (text) => {
  return createParagraph(
    [
      createText(text, {
        size: 21,
      }),
    ],
    {
      bullet: true,
      after: 80,
    }
  );
};

const normalizeSkills = (skills = []) => {
  if (!Array.isArray(skills)) return [];

  return skills
    .map((skill) => {
      if (typeof skill === "string") return skill;

      return (
        skill.name ||
        skill.title ||
        skill.label ||
        ""
      );
    })
    .map(cleanText)
    .filter(Boolean);
};

const splitDescription = (description = "") => {
  const text = cleanText(description);

  if (!text) return [];

  return text
    .split(/\n|•|-/)
    .map(cleanText)
    .filter(Boolean);
};

const buildPersonalInfo = (personalInfo = {}) => {
  const fullName = cleanText(personalInfo.fullName);
  const jobTitle = cleanText(personalInfo.jobTitle);
  const email = cleanText(personalInfo.email);
  const phone = cleanText(personalInfo.phone);
  const location = cleanText(personalInfo.location);
  const linkedin = cleanText(personalInfo.linkedin);
  const github = cleanText(personalInfo.github);
  const portfolio = cleanText(personalInfo.portfolio);
  const website = cleanText(personalInfo.website);

  const contactItems = [
    email,
    phone,
    location,
    linkedin,
    github,
    portfolio,
    website,
  ].filter(Boolean);

  const children = [];

  children.push(
    new Paragraph({
      children: [
        createText(fullName || "Your Name", {
          bold: true,
          size: 42,
          color: "111827",
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: {
        after: jobTitle ? 80 : 120,
      },
    })
  );

  if (jobTitle) {
    children.push(
      new Paragraph({
        children: [
          createText(jobTitle, {
            size: 24,
            color: "374151",
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: {
          after: 120,
        },
      })
    );
  }

  if (contactItems.length > 0) {
    children.push(
      new Paragraph({
        children: [
          createText(contactItems.join(" | "), {
            size: 20,
            color: "374151",
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: {
          after: 260,
        },
      })
    );
  }

  if (personalInfo.summary) {
    children.push(createSectionTitle("Professional Summary"));

    children.push(
      createParagraph([
        createText(personalInfo.summary, {
          size: 21,
        }),
      ])
    );
  }

  return children;
};

const buildExperience = (experience = []) => {
  if (!Array.isArray(experience) || experience.length === 0) {
    return [];
  }

  const children = [createSectionTitle("Experience")];

  experience.forEach((item) => {
    const position = cleanText(item.position || item.jobTitle);
    const company = cleanText(item.company);
    const location = cleanText(item.location);

    const dateRange = formatDateRange({
      startDate: item.startDate,
      endDate: item.endDate,
      currentlyWorking: item.currentlyWorking,
    });

    const titleLine = [
      position,
      company ? `at ${company}` : "",
    ]
      .filter(Boolean)
      .join(" ");

    children.push(
      createParagraph(
        [
          createText(titleLine || "Position", {
            bold: true,
            size: 23,
          }),
        ],
        {
          after: 40,
        }
      )
    );

    const meta = [
      location,
      dateRange,
    ]
      .filter(Boolean)
      .join(" | ");

    if (meta) {
      children.push(
        createParagraph(
          [
            createText(meta, {
              italics: true,
              size: 20,
              color: "4B5563",
            }),
          ],
          {
            after: 80,
          }
        )
      );
    }

    const bullets = splitDescription(item.description);

    bullets.forEach((bullet) => {
      children.push(createBulletParagraph(bullet));
    });

    children.push(
      createParagraph([], {
        after: 80,
      })
    );
  });

  return children;
};

const buildEducation = (education = []) => {
  if (!Array.isArray(education) || education.length === 0) {
    return [];
  }

  const children = [createSectionTitle("Education")];

  education.forEach((item) => {
    const degreeLine = [
      cleanText(item.degree),
      cleanText(item.fieldOfStudy),
    ]
      .filter(Boolean)
      .join(" - ");

    children.push(
      createParagraph(
        [
          createText(degreeLine || "Degree", {
            bold: true,
            size: 23,
          }),
        ],
        {
          after: 40,
        }
      )
    );

    const dateRange = formatDateRange({
      startDate: item.startDate,
      endDate: item.endDate,
    });

    const meta = [
      cleanText(item.institution),
      cleanText(item.location),
      dateRange,
      cleanText(item.grade),
    ]
      .filter(Boolean)
      .join(" | ");

    if (meta) {
      children.push(
        createParagraph(
          [
            createText(meta, {
              italics: true,
              size: 20,
              color: "4B5563",
            }),
          ],
          {
            after: 80,
          }
        )
      );
    }

    if (item.description) {
      children.push(
        createParagraph([
          createText(item.description, {
            size: 21,
          }),
        ])
      );
    }
  });

  return children;
};

const buildSkills = (skills = []) => {
  const normalizedSkills = normalizeSkills(skills);

  if (normalizedSkills.length === 0) {
    return [];
  }

  return [
    createSectionTitle("Skills"),

    createParagraph([
      createText(normalizedSkills.join(", "), {
        size: 21,
      }),
    ]),
  ];
};

const buildProjects = (projects = []) => {
  if (!Array.isArray(projects) || projects.length === 0) {
    return [];
  }

  const children = [createSectionTitle("Projects")];

  projects.forEach((item) => {
    children.push(
      createParagraph(
        [
          createText(item.title || item.name || "Project", {
            bold: true,
            size: 23,
          }),
        ],
        {
          after: 40,
        }
      )
    );

    const tech = Array.isArray(item.technologies)
      ? item.technologies.join(", ")
      : item.technologies;

    if (tech) {
      children.push(
        createParagraph(
          [
            createText(`Technologies: ${tech}`, {
              italics: true,
              size: 20,
              color: "4B5563",
            }),
          ],
          {
            after: 80,
          }
        )
      );
    }

    if (item.description) {
      children.push(
        createParagraph([
          createText(item.description, {
            size: 21,
          }),
        ])
      );
    }

    const links = [
      item.projectUrl,
      item.githubUrl,
    ]
      .map(cleanText)
      .filter(Boolean);

    if (links.length > 0) {
      children.push(
        createParagraph([
          createText(links.join(" | "), {
            size: 20,
            color: "2563EB",
          }),
        ])
      );
    }
  });

  return children;
};

const buildCertifications = (certifications = []) => {
  if (
    !Array.isArray(certifications) ||
    certifications.length === 0
  ) {
    return [];
  }

  const children = [createSectionTitle("Certifications")];

  certifications.forEach((item) => {
    children.push(
      createParagraph(
        [
          createText(item.name || "Certification", {
            bold: true,
            size: 23,
          }),
        ],
        {
          after: 40,
        }
      )
    );

    const meta = [
      cleanText(item.issuer),
      cleanText(item.issueDate),
      cleanText(item.credentialId),
    ]
      .filter(Boolean)
      .join(" | ");

    if (meta) {
      children.push(
        createParagraph([
          createText(meta, {
            size: 20,
            color: "4B5563",
          }),
        ])
      );
    }

    if (item.credentialUrl) {
      children.push(
        createParagraph([
          createText(item.credentialUrl, {
            size: 20,
            color: "2563EB",
          }),
        ])
      );
    }
  });

  return children;
};

export const exportResumeToDOCX = async (
  resumeData = {}
) => {
  const personalInfo =
    resumeData.personalInfo || {};

  const title =
    cleanText(resumeData.title) ||
    cleanText(personalInfo.fullName) ||
    "Resume";

  const children = [
    ...buildPersonalInfo(personalInfo),
    ...buildSkills(resumeData.skills),
    ...buildExperience(resumeData.experience),
    ...buildEducation(resumeData.education),
    ...buildProjects(resumeData.projects),
    ...buildCertifications(resumeData.certifications),
  ];

  const document = new Document({
    creator: "AI Resume Builder",
    title,
    description: "Resume exported from AI Resume Builder",
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },

        children:
          children.length > 0
            ? children
            : [
                createParagraph([
                  createText("No resume data available."),
                ]),
              ],
      },
    ],
  });

  const blob = await Packer.toBlob(document);

  const filename = `${sanitizeFilename(title)}.docx`;

  saveAs(blob, filename);

  return true;
};