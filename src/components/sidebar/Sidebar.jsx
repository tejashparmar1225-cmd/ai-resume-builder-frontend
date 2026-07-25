import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  Briefcase,
  BarChart3,
  Sparkles,
  Bell,
  Settings,
  Users,
  CreditCard,
  Shield,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Logo from "@/components/common/Logo";
import SidebarItem from "./SidebarItem";
import SidebarGroup from "./SidebarGroup";
import { useAuthStore } from "@/store/authStore";

const Sidebar = ({ admin = false }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuthStore();

  const menuConfig = useMemo(() => {
    const commonItems = [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ];

    const dashboardGroups = [
      {
        title: "Resume Management",
        icon: FileText,
        items: [
          { label: "Resume Builder", href: "/resume-builder", icon: FileText },
          { label: "Templates", href: "/resume-templates", icon: FileText },
        ],
      },
      {
        title: "Career Portals",
        icon: Briefcase,
        items: [
          { label: "Job Matcher", href: "/job-matcher", icon: Briefcase },
          { label: "Saved Jobs", href: "/saved-jobs", icon: Briefcase },
        ],
      },
      {
        title: "AI Optimization",
        icon: Sparkles,
        items: [
          { label: "AI Suggestions", href: "/dashboard", icon: Sparkles },
        ],
      },
      {
        title: "Performance Metrics",
        icon: BarChart3,
        items: [
          { label: "Analytics Hub", href: "/analytics", icon: BarChart3 },
        ],
      },
    ];

    const adminGroups = [
      {
        title: "Administration Control",
        icon: Shield,
        items: [
          { label: "Users Registry", href: "/admin/users", icon: Users },
          { label: "Payments Audit", href: "/admin/payments", icon: CreditCard },
          { label: "System Reports", href: "/admin/reports", icon: BarChart3 },
          { label: "AI Usage Analytics", href: "/admin/ai-usage", icon: Sparkles },
        ],
      },
    ];

    return {
      items: commonItems,
      groups: admin ? adminGroups : dashboardGroups,
    };
  }, [admin]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Sidebar module application exit pipeline error:", error);
    }
  };

  return (
    <aside
      aria-label="Application control panel panel"
      className={`hidden md:flex h-screen flex-col border-r border-slate-200 bg-white transition-all duration-300 dark:border-slate-800 dark:bg-slate-950 select-none ${
        collapsed ? "w-20" : "w-72"
      }`}
    >
      {/* Header Container Zone */}
      <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4 dark:border-slate-900">
        <div className="flex items-center overflow-hidden">
          <Logo compact={collapsed} />
        </div>

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand operational sidebar panel" : "Collapse operational sidebar panel"}
          className="hidden rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-900 lg:flex dark:hover:bg-slate-900 dark:hover:text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 cursor-pointer"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
          ) : (
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
          )}
        </button>
      </div>

      {/* Primary Scrollable Navigation Node Layer */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin">
        <div className="space-y-1">
          {menuConfig.items.map((item) => (
            <SidebarItem
              key={`side-link-${item.href}`}
              {...item}
              collapsed={collapsed}
            />
          ))}
        </div>

        <div className="space-y-4">
          {menuConfig.groups.map((group) => (
            <SidebarGroup
              key={`side-group-${group.title}`}
              {...group}
              collapsed={collapsed}
            />
          ))}
        </div>
      </nav>

      {/* Footer Settings & Identity Platform Block */}
      <div className="border-t border-slate-100 p-4 dark:border-slate-900 space-y-3.5 bg-slate-50/40 dark:bg-slate-900/10">
        <div className="space-y-1">
          <SidebarItem
            icon={Bell}
            label="Notifications"
            href="/notifications"
            collapsed={collapsed}
          />
          <SidebarItem
            icon={Settings}
            label="Settings"
            href="/settings"
            collapsed={collapsed}
          />
        </div>

        {/* Identity Context Node Wrapper */}
        <div className="pt-1">
          {!collapsed ? (
            <div className="rounded-xl border border-slate-200/60 bg-white p-3.5 dark:border-slate-800/60 dark:bg-slate-950 shadow-xs animate-in fade-in zoom-in-95 duration-150">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-50 tracking-tight truncate">
                  {user?.fullName || user?.name || "Active Session"}
                </p>
                {user?.email && (
                  <p className="truncate text-[11px] font-medium text-slate-400 dark:text-slate-500 mt-0.5">
                    {user.email}
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-900">
                <Link
                  to="/profile"
                  className="text-xs font-bold text-primary hover:text-primary/80 transition-colors"
                >
                  Profile
                </Link>
                <span className="text-slate-200 dark:text-slate-800 text-xs select-none">|</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 transition-colors cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" strokeWidth={2.2} />
                  Exit
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Terminate current active user session"
              className="flex w-full items-center justify-center rounded-xl p-2.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/20"
            >
              <LogOut className="h-5 w-5" strokeWidth={2.2} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

Sidebar.propTypes = {
  admin: PropTypes.bool,
};

export default Sidebar;