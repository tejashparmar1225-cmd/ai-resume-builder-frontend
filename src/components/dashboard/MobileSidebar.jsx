import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  LayoutTemplate,
  Briefcase,
  Bookmark,
  TrendingUp,
  Sparkles,
  Crown,
  Bell,
  User,
  Settings,
  X,
} from "lucide-react";
import Logo from "@/components/common/Logo";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Resume Builder", path: "/dashboard/resume-builder", icon: FileText },
  { label: "Templates", path: "/dashboard/templates", icon: LayoutTemplate },
  { label: "Job Matcher", path: "/dashboard/job-matcher", icon: Briefcase },
  { label: "Saved Jobs", path: "/dashboard/saved-jobs", icon: Bookmark },
  { label: "Analytics", path: "/dashboard/analytics", icon: TrendingUp },
  { label: "AI Tools", path: "/dashboard/ai-tools", icon: Sparkles },
  { label: "Subscription", path: "/dashboard/subscription", icon: Crown },
  { label: "Notifications", path: "/dashboard/notifications", icon: Bell },
  { label: "Profile", path: "/dashboard/profile", icon: User },
  { label: "Settings", path: "/dashboard/settings", icon: Settings },
];

const MobileSidebar = ({ open: controlledOpen, isOpen, onClose }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const location = useLocation();

  const controlled = typeof controlledOpen === "boolean" || typeof isOpen === "boolean";
  const open = typeof controlledOpen === "boolean" 
    ? controlledOpen 
    : typeof isOpen === "boolean" 
      ? isOpen 
      : internalOpen;

  const closeSidebar = () => {
    if (controlled) {
      onClose?.();
      return;
    }
    setInternalOpen(false);
  };

  useEffect(() => {
    const openSidebar = () => {
      if (!controlled) {
        setInternalOpen(true);
      }
    };

    window.addEventListener("dashboard:open-mobile-sidebar", openSidebar);
    return () => {
      window.removeEventListener("dashboard:open-mobile-sidebar", openSidebar);
    };
  }, [controlled]);

  useEffect(() => {
    if (open) {
      closeSidebar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop overlay */}
      <button
        type="button"
        aria-label="Close sidebar overlay"
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeSidebar}
      />

      {/* Sidebar Panel */}
      <aside className="relative flex h-full w-72 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl transition-transform duration-300 animate-in slide-in-from-left">
        
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5">
          <Logo />
          <button
            type="button"
            onClick={closeSidebar}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            aria-label="Close sidebar menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Wrapper */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-6 scrollbar-hide">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-primary/10 text-primary dark:bg-primary/20"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-slate-50"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-5 w-5 transition-colors ${
                        isActive
                          ? "text-primary"
                          : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                      }`}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    {item.label}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-slate-200 dark:border-slate-800 p-4">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-3.5 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <p className="text-xs font-bold text-slate-900 dark:text-slate-50 uppercase tracking-wider">
                ResumeAI Pro
              </p>
            </div>
          </div>
        </div>

      </aside>
    </div>
  );
};

MobileSidebar.propTypes = {
  open: PropTypes.bool,
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
};

export default MobileSidebar;