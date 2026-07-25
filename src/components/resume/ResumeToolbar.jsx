import PropTypes from "prop-types";
import {
  Save,
  Download,
  FileText,
  FileSpreadsheet,
  Sparkles,
  ScanSearch,
  Undo2,
  Redo2,
  History,
  CheckCircle2,
  AlertCircle,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const ResumeToolbar = ({
  template,
  templates = [],
  saveStatus = "saved",
  isSaving = false,
  onSave,
  onExportPDF,
  onExportDOCX,
  onATSCheck,
  onAIOptimize,
  onUndo,
  onRedo,
  onVersionHistory,
  onTemplateChange,
}) => {
  const selectedTemplate =
    typeof template === "string" && template.trim()
      ? template.toLowerCase().trim()
      : "modern";

  const renderSaveStatus = () => {
    if (isSaving) {
      return (
        <Badge variant="secondary" className="animate-pulse bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          Saving...
        </Badge>
      );
    }

    switch (saveStatus) {
      case "saved":
        return (
          <Badge className="gap-1 bg-emerald-500 text-emerald-950 hover:bg-emerald-500 dark:bg-emerald-600 dark:text-emerald-50">
            <CheckCircle2 className="h-3 w-3 fill-current" />
            Saved
          </Badge>
        );
      case "error":
        return (
          <Badge variant="destructive" className="gap-1">
            <AlertCircle className="h-3 w-3" />
            Save Failed
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-slate-500 border-slate-300 dark:text-slate-400 dark:border-slate-700">
            Unsaved Changes
          </Badge>
        );
    }
  };

  return (
    <div className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white/80 p-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80 shadow-xs">
      
      {/* Left Workspace Management Controls */}
      <div className="flex flex-wrap items-center gap-2.5">
        <Button 
          type="button" 
          onClick={onSave} 
          disabled={isSaving}
          className="font-medium"
        >
          <Save className="mr-2 h-4 w-4" />
          Save
        </Button>

        {renderSaveStatus()}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" type="button" className="border-slate-200 dark:border-slate-800">
              <FileText className="mr-2 h-4 w-4 text-slate-500 dark:text-slate-400" />
              Template
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
          {/*  {templates.map((item) => {
              const isCurrent = template === item.value; */}
            {templates.map((item) => {
              const itemValue =
                typeof item.value === "string"
                  ? item.value.toLowerCase().trim()
                  : "";

              const isCurrent = selectedTemplate === itemValue;

              return (
                <DropdownMenuItem
                  key={item.value}
                  onClick={() => onTemplateChange?.(item.value)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <span className={isCurrent ? "font-medium text-primary" : ""}>
                    {item.label}
                  </span>
                  {isCurrent && <Check className="h-4 w-4 text-primary shrink-0 ml-2" />}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Right Canvas Processing Actions */}
      <div className="flex flex-wrap items-center gap-2">
        {/* History Navigation Group */}
        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden p-0.5 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/50">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onUndo}
            className="h-8 w-8 rounded-md text-slate-600 dark:text-slate-400"
            aria-label="Undo change"
          >
            <Undo2 className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onRedo}
            className="h-8 w-8 rounded-md text-slate-600 dark:text-slate-400"
            aria-label="Redo change"
          >
            <Redo2 className="h-4 w-4" />
          </Button>
        </div>

        <Button type="button" variant="outline" onClick={onVersionHistory} className="border-slate-200 dark:border-slate-800">
          <History className="mr-2 h-4 w-4 text-slate-400 dark:text-slate-500" />
          History
        </Button>

        <Button type="button" variant="outline" onClick={onATSCheck} className="border-slate-200 dark:border-slate-800">
          <ScanSearch className="mr-2 h-4 w-4 text-slate-400 dark:text-slate-500" />
          ATS Check
        </Button>

        <Button 
          type="button" 
          onClick={onAIOptimize}
          className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-xs dark:from-violet-500 dark:to-indigo-500 border-0"
        >
          <Sparkles className="mr-2 h-4 w-4 animate-pulse text-amber-300" />
          AI Optimize
        </Button>

        {/* Binary Distribution Packages Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="secondary" className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-50">
              <Download className="mr-2 h-4 w-4 text-slate-500 dark:text-slate-400" />
              Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem onClick={onExportPDF} className="cursor-pointer gap-2">
              <FileText className="h-4 w-4 text-rose-500" />
              Export PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onExportDOCX} className="cursor-pointer gap-2">
              <FileSpreadsheet className="h-4 w-4 text-blue-500" />
              Export DOCX
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

ResumeToolbar.propTypes = {
  template: PropTypes.string,
  templates: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    })
  ),
  saveStatus: PropTypes.oneOf(["saved", "unsaved", "error"]),
  isSaving: PropTypes.bool,
  onSave: PropTypes.func,
  onExportPDF: PropTypes.func,
  onExportDOCX: PropTypes.func,
  onATSCheck: PropTypes.func,
  onAIOptimize: PropTypes.func,
  onUndo: PropTypes.func,
  onRedo: PropTypes.func,
  onVersionHistory: PropTypes.func,
  onTemplateChange: PropTypes.func,
};

export default ResumeToolbar;