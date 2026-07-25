import PropTypes from "prop-types";

const EmptyState = ({
  title = "No Data Found",
  description = "There is currently no data available.",
  icon: Icon,
  image,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 px-6 py-12 text-center w-full min-w-0 shadow-sm">
      
      {/* Decorative Brand/Custom Image Element */}
      {image && (
        <img
          src={image}
          alt={title}
          className="mb-5 h-36 w-auto object-contain select-none pointer-events-none"
        />
      )}

      {/* Modernized Icon Vector Matrix */}
      {!image && Icon && (
        <div className="mb-4 h-14 w-14 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 flex items-center justify-center text-slate-400 dark:text-slate-500">
          <Icon className="h-6 w-6 stroke-[1.75]" />
        </div>
      )}

      {/* Structural Headers and Context Labels */}
      <div className="space-y-1.5 max-w-sm mx-auto">
        <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {title}
        </h3>
        
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 leading-normal">
          {description}
        </p>
      </div>

      {/* Interactive CTA Pipeline Node Placement */}
      {action && (
        <div className="mt-5 inline-flex items-center justify-center">
          {action}
        </div>
      )}
    </div>
  );
};

EmptyState.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  icon: PropTypes.elementType,
  image: PropTypes.string,
  action: PropTypes.node,
};

export default EmptyState;