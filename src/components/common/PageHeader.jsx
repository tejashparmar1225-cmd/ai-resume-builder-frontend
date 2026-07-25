import PropTypes from "prop-types";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const PageHeader = ({
  title,
  description,
  breadcrumbs = [],
  actions,
  showBackButton = false,
}) => {
  const navigate = useNavigate();

  return (
    <div className="mb-4 space-y-2.5 w-full min-w-0">
      
      {/* Modernized Fluid Breadcrumb Trail Section */}
      {breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500"
        >
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;

            return (
              <div
                key={`${item.label}-${index}`}
                className="flex items-center gap-1.5"
              >
                {item.href && !isLast ? (
                  <Link
                    to={item.href}
                    className="hover:text-slate-700 dark:hover:text-slate-300 transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-slate-600 dark:text-slate-400 font-extrabold truncate max-w-[160px]">
                    {item.label}
                  </span>
                )}

                {!isLast && (
                  <ChevronRight className="h-3 w-3 text-slate-300 dark:text-slate-700 stroke-[2.5]" />
                )}
              </div>
            );
          })}
        </nav>
      )}

      {/* Primary Context Control Row Wrapper */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between items-start">
        <div className="space-y-1.5 flex-1 min-w-0">
          
          {/* Functional Navigation Action Node */}
          {showBackButton && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="group mb-2 inline-flex items-center gap-1.5 text-xs font-bold tracking-tight text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-md py-0.5"
            >
              <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5] transition-transform group-hover:-translate-x-0.5" />
              <span>Back</span>
            </button>
          )}

          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-50 lg:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Dynamic Context Toolbars Pipeline Panel Injection */}
        {actions && (
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto flex-shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

PageHeader.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  breadcrumbs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string,
    })
  ),
  actions: PropTypes.node,
  showBackButton: PropTypes.bool,
};

export default PageHeader;