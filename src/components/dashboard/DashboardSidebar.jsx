import { NavLink } from "react-router-dom";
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

const DashboardSidebar = () => {
  return (
    <aside className="hidden h-screen w-60 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 lg:sticky lg:top-0 lg:block">
      <div className="flex h-full flex-col">
        
        {/* Sidebar Header */}
        <div className="flex h-16 items-center border-b border-slate-200 dark:border-slate-800 px-6">
          <Logo />
        </div>

        {/* Navigation */}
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
        <div className="border-t border-slate-200 dark:border-slate-800 p-6">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <p className="text-xs font-bold text-slate-900 dark:text-slate-50 uppercase tracking-wider">
                ResumeAI Pro
              </p>
            </div>
          </div>
        </div>

      </div>
    </aside>
  );
};

export default DashboardSidebar;