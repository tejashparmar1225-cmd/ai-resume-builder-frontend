import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const NavLinks = ({ mobile = false, onClick }) => {
  return (
    <div
      className={
        mobile
          ? "flex flex-col gap-1 w-full"
          : "flex items-center gap-6 xl:gap-8"
      }
    >
      {navItems.map((item) => (
        <NavLink
          key={`nav-link-${item.href}`}
          to={item.href}
          end={item.href === "/"}
          onClick={onClick}
          className={({ isActive }) => {
            const baseClasses =
              "text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded-xl";
            
            if (mobile) {
              return `${baseClasses} w-full px-4 py-2.5 flex items-center ${
                isActive
                  ? "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground font-bold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900/50 dark:hover:text-slate-50"
              }`;
            }

            return `${baseClasses} px-1 py-0.5 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100 ${
              isActive
                ? "text-primary dark:text-primary-foreground font-bold after:scale-x-100"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-50"
            }`;
          }}
        >
          {item.label}
        </NavLink>
      ))}
    </div>
  );
};

NavLinks.propTypes = {
  mobile: PropTypes.bool,
  onClick: PropTypes.func,
};

export default NavLinks;