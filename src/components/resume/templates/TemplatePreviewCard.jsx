// src/components/resume/TemplatePreviewCard.jsx

import React from "react";
import PropTypes from "prop-types";
import { TEMPLATE_REGISTRY } from "./templates";
import { mockPreviewData } from "./templates/mockPreviewData";

const TemplatePreviewCard = ({ templateId, isActive, onSelect }) => {
  const template = TEMPLATE_REGISTRY[templateId];

  if (!template) return null;

  const TemplateComponent = template.component;

  const previewResumeData = {
    ...mockPreviewData,

    template: templateId,
    templateId,
    templateKey: templateId,

    templateConfig: {
      id: templateId,
      templateId,
      templateKey: templateId,

      name: template.name,
      description: template.description,

      ...(template.config || {}),
    },
  };

  return (
    <div 
      onClick={() => onSelect(templateId)}
      className={`
        group relative flex flex-col overflow-hidden rounded-xl border-2 bg-slate-50 p-3 transition-all duration-200 cursor-pointer hover:shadow-md
        ${isActive ? "border-blue-600 ring-2 ring-blue-100" : "border-slate-200 hover:border-slate-300"}
      `}
    >
      {/* 
        A4/Letter Aspect Ratio Aspect Shell (Width 1 : Height 1.414). 
        We use an extreme CSS scale transformation to fit a full page into this container.
      */}
      <div className="relative aspect-[1/1.414] w-full overflow-hidden rounded-md border border-slate-200 bg-white shadow-inner">
        <div 
          className="absolute origin-top-left pointer-events-none select-none"
          style={{
            width: "794px",  // Target standard web print width
            height: "1123px", // Target standard web print height
            transform: "scale(0.31)", // Scales down the 794px document to fit roughly a ~246px wide thumbnail
          }}
        >
          {/* Injecting the exact component file with pristine mock data */}
          <TemplateComponent resumeData={previewResumeData} />
        </div>
        
        {/* Hover overlay masking */}
        <div className="absolute inset-0 bg-slate-900/0 transition-colors duration-200 group-hover:bg-slate-900/5 flex items-center justify-center">
          <span className="opacity-0 scale-95 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 rounded-md shadow transition-all duration-200 group-hover:opacity-100 group-hover:scale-100">
            Use Template
          </span>
        </div>
      </div>

      {/* Footer Meta Details */}
      <div className="mt-3 px-1">
        <h3 className="text-sm font-semibold text-slate-800">{template.name}</h3>
        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{template.description}</p>
      </div>
    </div>
  );
};

TemplatePreviewCard.propTypes = {
  templateId: PropTypes.string.isRequired,
  isActive: PropTypes.bool,
  onSelect: PropTypes.func.isRequired,
};

export default TemplatePreviewCard;