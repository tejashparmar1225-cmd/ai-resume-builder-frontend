// src/components/resume/templates/index.js

import CreativeTemplate from "./CreativeTemplate";
import ExecutiveTemplate from "./ExecutiveTemplate";
import MinimalTemplate from "./MinimalTemplate";
import ModernTemplate from "./ModernTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";

/**
 * Global Registry of all available resume templates in the application.
 * Each entry maps a unique string ID to its respective component, metadata,
 * and default configuration parameters.
 */
export const TEMPLATE_REGISTRY = {
  professional: {
    id: "professional",
    name: "Professional",
    description: "Traditional professional resume template for corporate and business roles.",
    category: "corporate",
    component: ProfessionalTemplate,
  },
  executive: {
    id: "executive",
    name: "Executive",
    description: "Polished, high-impact design tailored for leadership and management roles.",
    category: "executive",
    component: ExecutiveTemplate,
  },
  modern: {
    id: "modern",
    name: "Modern",
    description: "Sleek and contemporary layout perfect for tech and startup industries.",
    category: "modern",
    component: ModernTemplate,
  },
  minimal: {
    id: "minimal",
    name: "Minimalist",
    description: "A clean, elegant, whitespace-driven design focusing strictly on text readability.",
    category: "minimal",
    component: MinimalTemplate,
  },
  creative: {
    id: "creative",
    name: "Creative Bold",
    description: "Vibrant, eye-catching structure tailored for design, marketing, and media pros.",
    category: "creative",
    component: CreativeTemplate,
  },
};

/**
 * Helper to get a template configuration or component safely by its ID
 * @param {string} templateId 
 * @returns {Object|null} The template configuration object, or null if not found
 */
export const getTemplateById = (templateId) => {
  return TEMPLATE_REGISTRY[templateId] || null;
};

/**
 * Returns an array of all registered templates, useful for listing arrays in UI grids
 * @returns {Array} List of all templates with their metadata
 */
export const getAllTemplates = () => {
  return Object.values(TEMPLATE_REGISTRY);
};