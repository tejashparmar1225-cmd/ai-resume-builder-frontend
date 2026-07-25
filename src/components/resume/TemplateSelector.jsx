// src/components/resume/TemplateSelector.jsx

import React, { useState } from "react";
import TemplatePreviewCard from "./TemplatePreviewCard";
import { TEMPLATE_REGISTRY } from "./templates";

const TemplateSelector = () => {
  const [selectedTemplate, setSelectedTemplate] = useState("professional");

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">Choose a Resume Template</h2>
        <p className="text-sm text-slate-500">Select a design framework to display your background credentials.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Object.keys(TEMPLATE_REGISTRY).map((templateId) => (
          <TemplatePreviewCard
            key={templateId}
            templateId={templateId}
            isActive={selectedTemplate === templateId}
            onSelect={setSelectedTemplate}
          />
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;