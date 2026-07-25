import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import {
  Eye,
  Pencil,
  Download,
  Trash2,
  Calendar,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ResumeCard = ({ resume, onDelete }) => {
  const {
    _id,
    title,
    template,
    atsScore,
    thumbnail,
    updatedAt,
    pdfUrl,
  } = resume;

  const getScoreColor = (score) => {
    if (score >= 85) return "bg-emerald-500 dark:bg-emerald-600 text-white";
    if (score >= 70) return "bg-amber-500 dark:bg-amber-600 text-white";
    return "bg-rose-500 dark:bg-rose-600 text-white";
  };

  return (
    <Card className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md group flex flex-col h-full">
      
      {/* Thumbnail / Preview Area */}
      <div className="relative h-48 w-full overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-400 dark:text-slate-500">
            <FileText className="h-12 w-12" strokeWidth={1.5} />
            <span className="text-xs font-medium">No preview available</span>
          </div>
        )}

        {/* ATS Score Floating Badge */}
        <div className="absolute right-3 top-3 z-10">
          <Badge className={`${getScoreColor(atsScore)} shadow-sm rounded-lg border-none px-2.5 py-1 text-xs font-bold tracking-wide`}>
            ATS {atsScore}%
          </Badge>
        </div>
      </div>

      {/* Card Information */}
      <CardContent className="p-5 flex-1 flex flex-col justify-between">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-slate-900 dark:text-slate-50 tracking-tight" title={title}>
            {title}
          </h3>
          
          <div className="mt-2 flex items-center">
            <Badge variant="secondary" className="rounded-md font-semibold text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-none">
              {template}
            </Badge>
          </div>
        </div>

        {/* Timestamp Meta */}
        <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          <span>
            Updated {new Date(updatedAt).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })}
          </span>
        </div>
      </CardContent>

      {/* Action Footer */}
      <CardFooter className="flex flex-wrap items-center gap-2 border-t border-slate-100 dark:border-slate-800/60 p-4 bg-slate-50/50 dark:bg-slate-900/20">
        
        {/* Edit Action */}
        <Link
          to={`/resume-builder/${_id}`}
          className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Link>

        {/* Preview Action */}
        <Link
          to={`/resume-preview/${_id}`}
          className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <Eye className="h-3.5 w-3.5" />
          Preview
        </Link>

        {/* Download PDF Conditional Action */}
        {pdfUrl && (
          <a
            href={pdfUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <Download className="h-3.5 w-3.5" />
            PDF
          </a>
        )}

        {/* Delete Destructive Trigger */}
        <button
          type="button"
          onClick={() => onDelete?.(_id)}
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-slate-400 dark:text-slate-500 hover:border-rose-200 dark:hover:border-rose-900/30 hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:text-rose-600 dark:hover:text-rose-400 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/50"
          title="Delete Resume"
        >
          <Trash2 className="h-4 w-4" />
          <span className="sr-only">Delete</span>
        </button>
      </CardFooter>
      
    </Card>
  );
};

ResumeCard.propTypes = {
  resume: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    template: PropTypes.string,
    atsScore: PropTypes.number,
    thumbnail: PropTypes.string,
    pdfUrl: PropTypes.string,
    updatedAt: PropTypes.string,
  }).isRequired,
  onDelete: PropTypes.func,
};

export default ResumeCard;