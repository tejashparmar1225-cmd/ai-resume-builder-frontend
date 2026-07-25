// src/pages/ResumeTemplatesPage.jsx

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, Info, Loader2, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import ResumeTemplateCard from "@/components/resume/ResumeTemplateCard";
import PageLoader from "@/components/loaders/PageLoader";
import PageHeader from "@/components/common/PageHeader";

import { useCreateResumeFromTemplate } from "@/features/resume-builder/resumeHooks";

const TEMPLATE_SLUGS = ["modern", "professional", "minimal", "creative", "executive"];

const getPublicPath = (path) => {
  const baseUrl = import.meta.env.BASE_URL || "/";
  return `${baseUrl}${path}`.replace(/\/+/g, "/");
};

const getTemplatePreviewPath = (slug) => getPublicPath(`resume-templates/${slug}/preview.svg`);
const getTemplateJsonPath = (slug) => getPublicPath(`resume-templates/${slug}/template.json`);

const formatTemplateName = (slug) => {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const normalizeTemplate = (slug, json = {}) => {
  const name = json.name || json.title || formatTemplateName(slug);

  return {
    ...json,
    _id: json._id || json.id || slug,
    id: json.id || json._id || slug,
    slug,
    name,
    title: json.title || name,
    description: json.description || "ATS-friendly professional resume template.",
    category: json.category || formatTemplateName(slug),
    industry: json.industry || "Software",
    atsScore: json.atsScore || json.ats_score || 90,
    rating: json.rating || 4.8,
    usageCount: json.usageCount || json.downloads || 0,
    atsFriendly: json.atsFriendly ?? true,
    isPremium: json.isPremium ?? false,
    previewUrl: json.previewUrl || json.preview || getTemplatePreviewPath(slug),
    preview: json.preview || json.previewUrl || getTemplatePreviewPath(slug),
    templateUrl: getTemplateJsonPath(slug),
    config: json.config || json,
  };
};

const getCreatedResumeId = (response) => {
  return (
    response?._id ||
    response?.id ||
    response?.resume?._id ||
    response?.resume?.id ||
    response?.data?._id ||
    response?.data?.id ||
    response?.data?.resume?._id ||
    response?.data?.resume?.id
  );
};

const ResumeTemplatesPage = () => {
  const navigate = useNavigate();
  const createResumeMutation = useCreateResumeFromTemplate();

  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState(null);

  // Filter States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [industry, setIndustry] = useState("all");
  const [atsFilter, setAtsFilter] = useState("all");

  useEffect(() => {
    let isCurrentFetch = true;

    const fetchTemplates = async () => {
      try {
        setLoading(true);
        setError(null);

        const results = await Promise.allSettled(
          TEMPLATE_SLUGS.map(async (slug) => {
            const response = await fetch(getTemplateJsonPath(slug));

            if (!response.ok) {
              throw new Error(`Failed to load template: ${slug}`);
            }

            const json = await response.json();
            return normalizeTemplate(slug, json);
          })
        );

        if (!isCurrentFetch) return;

        const loadedTemplates = results
          .filter((result) => result.status === "fulfilled")
          .map((result) => result.value);

        if (loadedTemplates.length === 0) {
          throw new Error("No resume templates could be loaded.");
        }

        setTemplates(loadedTemplates);
      } catch (err) {
        if (isCurrentFetch) {
          console.error("Template loading error:", err);

          setError(
            err.message ||
            "Failed to load resume templates. Please try again."
          );
        }
      } finally {
        if (isCurrentFetch) {
          setLoading(false);
        }
      }
    };

    fetchTemplates();

    return () => {
      isCurrentFetch = false;
    };
  }, []);

  const handleSelectTemplate = async (templateId) => {
    if (selectedTemplateId || createResumeMutation.isPending) return;

    try {
      const template = templates.find(
        (item) =>
          item.id === templateId ||
          item._id === templateId ||
          item.slug === templateId
      );

      if (!template) {
        throw new Error("Selected template was not found.");
      }

      setSelectedTemplateId(templateId);

      const response = await createResumeMutation.mutateAsync(template);
      const resumeId = getCreatedResumeId(response);

      if (!resumeId) {
        throw new Error(
          "Resume was created, but the resume ID was not returned."
        );
      }

      navigate(`/dashboard/resume-builder/${resumeId}`);
    } catch (err) {
      console.error("Template selection error:", err);

      alert(
        err?.message ||
        "Failed to create resume from the selected template."
      );

      setSelectedTemplateId(null);
    }
  };

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const searchText = `${template.name || ""} ${template.description || ""}`.toLowerCase();
      const matchesSearch = searchText.includes(search.toLowerCase());
      const matchesCategory = category === "all" || template.category?.toLowerCase() === category.toLowerCase();
      const matchesIndustry = industry === "all" || template.industry?.toLowerCase() === industry.toLowerCase();
      const matchesATS = atsFilter === "all" || Number(template.atsScore || 0) >= Number(atsFilter);

      return matchesSearch && matchesCategory && matchesIndustry && matchesATS;
    });
  }, [templates, search, category, industry, atsFilter]);

  const categories = ["all", "Modern", "Professional", "Minimal", "Creative", "Executive"];
  const industries = ["all", "Software", "Marketing", "Finance", "Design", "Healthcare"];

  if (loading) {
    return <PageLoader />;
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-3 py-4 sm:px-4 flex flex-col items-center justify-center min-h-[42vh] text-center space-y-3">
        <div className="rounded-full bg-destructive/10 p-2.5 text-destructive">
          <Info className="h-6 w-6" />
        </div>

        <div className="space-y-1">
          <h3 className="font-bold text-lg">
            Failed to load resume templates
          </h3>

          <p className="text-sm text-muted-foreground max-w-md">
            {error}
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => window.location.reload()}
          size="sm"
        >
          <RefreshCw className="mr-2 h-3.5 w-3.5" />
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 px-3 py-4 sm:px-4 max-w-7xl mx-auto animate-in fade-in duration-200">
      <div className="border-b pb-3 border-muted/60">
        <PageHeader
          title="Resume Templates"
         subtitle="Browse ATS-friendly resume templates and choose the best layout for your profile."
        />
      </div>

      {/* Template Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          <SlidersHorizontal className="h-3.5 w-3.5 stroke-[2]" />
          <span>Filter Templates</span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />

            <input
              type="text"
              placeholder="Search templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 text-sm text-slate-900
                        outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:ring-2
                      focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100
                     dark:placeholder:text-slate-500"/>
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-9 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900
                      outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700
                     dark:bg-slate-900 dark:text-slate-100" >
            <option value="all">All Categories</option>
            {categories.slice(1).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="h-9 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm
                     text-slate-900 outline-none transition-all focus:border-primary focus:ring-2
                     focus:ring-primary/20  dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            <option value="all">All Industries</option>
            {industries.slice(1).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={atsFilter}
            onChange={(e) => setAtsFilter(e.target.value)}
            className="h-9 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm
                     text-slate-900 outline-none transition-all focus:border-primary focus:ring-2
                     focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            <option value="all">Any ATS Score</option>
            <option value="70">70+ ATS Score</option>
            <option value="80">80+ ATS Score</option>
            <option value="90">90+ ATS Score</option>
          </select>
        </div>
      </div>

      {/* Response Yield Summary Bar */}
      <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
        <p>{filteredTemplates.length} Templates Found</p>
        {createResumeMutation.isPending && (
          <span className="text-primary flex items-center gap-1.5 font-semibold animate-pulse">
            <Loader2 className="h-3 w-3 animate-spin" /> Creating resume...
          </span>
        )}
      </div>

      {/* Target Asset Component Rendering Canvas Layouts */}
      {filteredTemplates.length === 0 ? (
        <div className="border border-dashed rounded-xl p-8 text-center bg-card/10 backdrop-blur-sm max-w-md mx-auto mt-3">
          <h3 className="font-bold text-lg text-foreground">No Templates Found</h3>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            No resume templates match your current filters...
          </p>
          <Button
            variant="link"
            size="sm"
            onClick={() => {
              setSearch("");
              setCategory("all");
              setIndustry("all");
              setAtsFilter("all");
            }}
            className="mt-2 text-primary font-semibold"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((template) => (
            <ResumeTemplateCard
              key={template._id || template.id || template.slug}
              template={template}
              selectedTemplate={selectedTemplateId}
              onSelect={handleSelectTemplate}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ResumeTemplatesPage;