import PropTypes from "prop-types";
import { AlertTriangle } from "lucide-react";

// Normalization utility to safely handle complex objects, strings, or Error instances
const parseErrorLog = (err) => {
  if (!err) return "";
  if (err instanceof Error) return err.message || err.toString();
  if (typeof err === "string") return err;
  try {
    return JSON.stringify(err, null, 2);
  } catch {
    return "Unparsable trace exception context log.";
  }
};

const ErrorState = ({
  title = "Something went wrong",
  description = "An unexpected error occurred. Please try again.",
  error,
  action,
  icon: Icon = AlertTriangle,
}) => {
  const errorLog = parseErrorLog(error);

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-rose-500/10 dark:border-rose-500/20 bg-white dark:bg-slate-950 px-6 py-12 text-center w-full min-w-0 shadow-sm">
      
      {/* Semantic Icon Vector Matrix Box */}
      <div className="mb-4 h-14 w-14 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 flex items-center justify-center">
        <Icon className="h-6 w-6 stroke-[2]" />
      </div>

      {/* Structural Headers and Context Strings */}
      <div className="space-y-1.5 max-w-sm mx-auto">
        <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {title}
        </h3>
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 leading-normal">
          {description}
        </p>
      </div>

      {/* Code Stack Trace Debug Log Box */}
      {errorLog && (
        <div className="mt-5 w-full max-w-lg rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-900/40 p-4 text-left overflow-hidden">
          <pre className="overflow-x-auto whitespace-pre-wrap break-all text-[10px] font-mono leading-relaxed text-slate-500 dark:text-slate-400 max-h-40">
            {errorLog}
          </pre>
        </div>
      )}

      {/* Interactive Operational CTA Button Placements */}
      {action && (
        <div className="mt-6 inline-flex items-center justify-center">
          {action}
        </div>
      )}
    </div>
  );
};

ErrorState.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  error: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.instanceOf(Error),
    PropTypes.object,
  ]),
  action: PropTypes.node,
  icon: PropTypes.elementType,
};

export default ErrorState;