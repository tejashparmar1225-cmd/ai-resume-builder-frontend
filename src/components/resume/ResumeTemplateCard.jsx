import PropTypes from "prop-types";
import { Star, Users, CheckCircle2, Crown } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ResumeTemplateCard = ({ template, selectedTemplate, onSelect }) => {
  const isSelected = selectedTemplate === template.id;
  const usageCount = Number(template.usageCount || 0);
  const rating = Number(template.rating || 4.8);

  return (
    <Card
      className={`
        group relative flex flex-col overflow-hidden rounded-xl border transition-all duration-300
        ${
          isSelected
            ? "border-primary ring-2 ring-primary/20 shadow-md bg-slate-50/50 dark:bg-slate-900/20"
            : "border-slate-200 bg-white hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950"
        }
      `}
    >
      {/* Template Image Preview Block Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        <img
          src={template.preview}
          alt={`${template.name} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
        />

        {/* Floating Contextual Badges Strip */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 pointer-events-none">
          <div>
            {template.atsFriendly && (
              <Badge 
                variant="secondary" 
                className="backdrop-blur-md bg-white/90 text-slate-900 shadow-xs dark:bg-slate-950/90 dark:text-slate-50 pointer-events-auto"
              >
                ATS Friendly
              </Badge>
            )}
          </div>

          <div>
            {template.isPremium && (
              <Badge 
                className="gap-1 bg-amber-500 text-amber-950 shadow-xs hover:bg-amber-500 dark:bg-amber-600 dark:text-amber-50 pointer-events-auto"
              >
                <Crown className="h-3 w-3 fill-current" />
                Premium
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Primary Context Content Description Block */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1 space-y-3">
          <div className="space-y-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                {template.name}
              </h3>
              <Badge variant="outline" className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {template.category}
              </Badge>
            </div>
            
            {template.description && (
              <p className="line-clamp-2 text-sm text-slate-500 dark:text-slate-400 leading-normal">
                {template.description}
              </p>
            )}
          </div>

          {/* User Metrics & Social Proof Row */}
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>{rating.toFixed(1)}</span>
            </div>

            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <span>{usageCount.toLocaleString()} users</span>
            </div>
          </div>
        </div>

        {/* Selection Execution Action Button Layer */}
        <div className="mt-5 pt-1">
          <Button
            className="w-full font-medium"
            type="button"
            variant={isSelected ? "secondary" : "default"}
            onClick={() => onSelect?.(template.id)}
          >
            {isSelected ? (
              <>
                <CheckCircle2 className="mr-1.5 h-4 w-4 text-primary" />
                Active Template
              </>
            ) : (
              "Use This Template"
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};

ResumeTemplateCard.propTypes = {
  selectedTemplate: PropTypes.string,
  onSelect: PropTypes.func,
  template: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
    preview: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    rating: PropTypes.number,
    usageCount: PropTypes.number,
    atsFriendly: PropTypes.bool,
    isPremium: PropTypes.bool,
  }).isRequired,
};

export default ResumeTemplateCard;