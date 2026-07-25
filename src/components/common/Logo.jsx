import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import PropTypes from "prop-types";
import clsx from "clsx";

const sizeConfig = {
  sm: {
    box: "h-8 w-8 rounded-lg",
    icon: "h-4 w-4 stroke-[2.5]",
    text: "text-base",
  },
  md: {
    box: "h-10 w-10 rounded-xl",
    icon: "h-5 w-5 stroke-[2.25]",
    text: "text-xl",
  },
  lg: {
    box: "h-12 w-12 rounded-xl",
    icon: "h-6 w-6 stroke-[2]",
    text: "text-2xl",
  },
};

const Logo = ({
  size = "md",
  showText = true,
  href = "/",
  className = "",
}) => {
  const current = sizeConfig[size] || sizeConfig.md;

  return (
    <Link
      to={href}
      className={clsx(
        "inline-flex items-center gap-2.5 font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-xl group",
        className
      )}
    >
      {/* Brand Icon Vector Shield Wrapper */}
      <div
        className={clsx(
          "flex items-center justify-center bg-primary text-primary-foreground shadow-sm shadow-primary/20 transition-transform group-hover:scale-102",
          current.box
        )}
      >
        <FileText className={current.icon} />
      </div>

      {/* Styled Brand Label String */}
      {showText && (
        <span
          className={clsx(
            current.text,
            "font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-slate-50 dark:via-slate-200 dark:to-slate-50 bg-clip-text text-transparent select-none"
          )}
        >
          Resume<span className="text-primary bg-none bg-clip-border text-current">AI</span>
        </span>
      )}
    </Link>
  );
};

Logo.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  showText: PropTypes.bool,
  href: PropTypes.string,
  className: PropTypes.string,
};

export default Logo;