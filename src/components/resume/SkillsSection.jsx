// src/components/resume/SkillsSection.jsx

import { useState, useMemo } from "react";
import PropTypes from "prop-types";
import { X, Plus, Sparkles } from "lucide-react";

import ResumeSection from "./ResumeSection";

import InputField from "@/components/forms/InputField";
import SelectField from "@/components/forms/SelectField";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categoryOptions = [
  { label: "Technical Skills", value: "technical" },
  { label: "Soft Skills", value: "soft" },
  { label: "Programming Languages", value: "languages" },
  { label: "Frameworks", value: "frameworks" },
  { label: "Tools", value: "tools" },
  { label: "Databases", value: "databases" },
];

const categorySkillSuggestions = {
  technical: [
    "REST API",
    "GraphQL",
    "Authentication",
    "JWT",
    "API Integration",
    "Responsive Design",
    "State Management",
    "Performance Optimization",
    "Debugging",
    "Problem Solving",
  ],

  soft: [
    "Communication",
    "Teamwork",
    "Leadership",
    "Time Management",
    "Problem Solving",
    "Adaptability",
    "Critical Thinking",
    "Collaboration",
    "Attention to Detail",
    "Client Communication",
  ],

  languages: [
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "PHP",
    "C++",
    "C#",
    "HTML",
    "CSS",
    "SQL",
  ],

  frameworks: [
    "React.js",
    "Node.js",
    "Express.js",
    "Next.js",
    "Laravel",
    "CodeIgniter",
    "Redux",
    "Tailwind CSS",
    "Bootstrap",
    "Material UI",
  ],

  tools: [
    "Git",
    "GitHub",
    "Docker",
    "Postman",
    "VS Code",
    "NPM",
    "Vite",
    "Webpack",
    "Figma",
    "Jira",
    "CI/CD",
    "AWS",
  ],

  databases: [
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "Redis",
    "Firebase",
    "Mongoose",
    "Prisma",
    "SQL Server",
    "SQLite",
  ],
};

const SkillsSection = ({ skills = [], onChange }) => {
  const [skillName, setSkillName] = useState("");
  const [category, setCategory] = useState("technical");

  const getCategoryLabel = (value) => {
    return (
      categoryOptions.find((option) => option.value === value)
        ?.label || value
    );
  };

  const getSkillName = (skill) => {
    if (typeof skill === "string") {
      return skill;
    }

    return skill?.name || "";
  };


  const addSkill = () => {
    if (!skillName.trim()) return;

    const exists = skills.some(
      (skill) =>
        getSkillName(skill).toLowerCase().trim() ===
        skillName.toLowerCase().trim()
    );

    if (exists) return;

    onChange?.([
      ...skills,
      {
        id: crypto.randomUUID(),
        name: skillName.trim(),
        category,
      },
    ]);

    setSkillName("");
  };


  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addSkill();
    }
  };

  const removeSkill = (id) => {
    onChange?.(skills.filter((skill) => skill.id !== id));
  };

  const addSuggestion = (suggestion) => {
    const exists = skills.some(
      (skill) =>
        getSkillName(skill).toLowerCase().trim() ===
        suggestion.toLowerCase().trim()
    );

    if (exists) return;

    onChange?.([
      ...skills,
      {
        id: crypto.randomUUID(),
        name: suggestion,
        category,
      },
    ]);
  };

  const groupedSkills = useMemo(() => {
    return skills.reduce((acc, skill) => {
      const normalizedSkill =
        typeof skill === "string"
          ? {
            id: crypto.randomUUID(),
            name: skill,
            category: "technical",
          }
          : skill;

      const skillCategory =
        normalizedSkill.category || "technical";

      if (!acc[skillCategory]) {
        acc[skillCategory] = [];
      }

      acc[skillCategory].push(normalizedSkill);
      return acc;
    }, {});
  }, [skills]);

  const availableSuggestions = useMemo(() => {
    const suggestions =
      categorySkillSuggestions[category] || [];

    return suggestions.filter(
      (suggestion) =>
        !skills.some(
          (skill) =>
            getSkillName(skill).toLowerCase().trim() ===
            suggestion.toLowerCase().trim()
        )
    );
  }, [category, skills]);

  return (
    <ResumeSection
      title="Skills"
      description="Showcase your technical and professional abilities."
    >
      <div className="space-y-6">
        {/* Add Skill Form */}
        <div className="space-y-4 rounded-xl border p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <InputField
              label="Skill Name"
              name="skill"
              value={skillName}
              placeholder="React.js"
              onChange={(event) =>
                setSkillName(event.target.value)
              }
              onKeyDown={handleKeyDown}
            />

            <SelectField
              label="Category"
              value={category}
              onValueChange={setCategory}
              options={categoryOptions}
            />
          </div>

          <Button type="button" onClick={addSkill}>
            <Plus className="mr-2 h-4 w-4" />
            Add Skill
          </Button>
        </div>

        {/* Skills List */}
        {Object.keys(groupedSkills).length > 0 && (
          <div className="space-y-5">
            {Object.entries(groupedSkills).map(
              ([categoryName, categorySkills]) => (
                <div key={categoryName}>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    {getCategoryLabel(categoryName)}
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <Badge
                        key={skill.id}
                        className="flex items-center gap-2 px-3 py-1"
                      >
                        <span>{skill.name}</span>

                        <button
                          type="button"
                          onClick={() => removeSkill(skill.id)}
                          className="transition-colors hover:text-destructive"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {/* Category Based AI Suggestions */}
        <div className="rounded-xl border bg-primary/5 p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 animate-pulse text-primary" />

              <h4 className="font-medium">
                AI Recommended Skills
              </h4>
            </div>

            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm dark:bg-slate-950">
              {getCategoryLabel(category)}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {availableSuggestions.length > 0 ? (
              availableSuggestions.map((skill) => (
                <Button
                  key={skill}
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => addSuggestion(skill)}
                >
                  + {skill}
                </Button>
              ))
            ) : (
              <p className="text-xs font-medium text-muted-foreground">
                All recommended skills for this category have already been added.
              </p>
            )}
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Suggestions change based on the selected category. Add only the skills that match your actual experience.
          </p>
        </div>
      </div>
    </ResumeSection>
  );
};

SkillsSection.propTypes = {
  skills: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
      category: PropTypes.string,
    })
  ),
  onChange: PropTypes.func.isRequired,
};

export default SkillsSection;