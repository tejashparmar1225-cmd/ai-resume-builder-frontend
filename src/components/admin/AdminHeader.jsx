import { Link, useLocation } from "react-router-dom";
import { Menu, ArrowLeftRight } from "lucide-react";

import UserMenu from "@/components/navbar/UserMenu";
// If your UserMenu path is different, update this import path.

const TITLE_MAP = {
  "/admin": "Admin Dashboard",
  "/admin/users": "Users",
  "/admin/payments": "Payments",
  "/admin/reports": "Reports",
  "/admin/ai-usage": "AI Usage",
};

const resolveAdminTitle = (pathname) => {
  if (TITLE_MAP[pathname]) return TITLE_MAP[pathname];

  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] === "admin" && segments[1]) {
    const parentRouteKey = `/admin/${segments[1]}`;

    if (TITLE_MAP[parentRouteKey]) {
      return TITLE_MAP[parentRouteKey];
    }

    return segments[1]
      .charAt(0)
      .toUpperCase() + segments[1].slice(1).replace("-", " ");
  }

  return "Admin";
};

const AdminHeader = ({ onMenuClick }) => {
  const location = useLocation();

  const handleMenuClick = () => {
    if (onMenuClick) {
      onMenuClick();
      return;
    }

    window.dispatchEvent(
      new CustomEvent("admin:open-mobile-sidebar")
    );
  };

  return (
    <div className="flex h-16 w-full items-center justify-between bg-white/80 px-4 backdrop-blur-md transition-colors duration-300 dark:bg-slate-950/60 sm:px-6 lg:px-8">
      {/* Left side */}
      <div className="flex min-w-0 items-center gap-4">
        <button
          type="button"
          onClick={handleMenuClick}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-all hover:bg-slate-100 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900 lg:hidden"
          aria-label="Open admin navigation"
        >
          <Menu className="h-4 w-4 stroke-[2.5]" />
        </button>

        <div className="flex min-w-0 flex-col">
          <h1 className="truncate text-base font-bold tracking-tight text-slate-900 transition-all duration-300 dark:text-slate-50">
            {resolveAdminTitle(location.pathname)}
          </h1>

          <p className="mt-0.5 hidden truncate text-xs font-medium text-slate-500 dark:text-slate-400 sm:block">
            Manage users, payments, reports, and AI usage.
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex flex-shrink-0 items-center gap-2.5">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60"
        >
          <ArrowLeftRight className="h-3.5 w-3.5 text-muted-foreground" />

          <span className="hidden sm:inline">
            User App
          </span>

          <span className="sm:hidden">
            App
          </span>
        </Link>

        <UserMenu />
      </div>
    </div>
  );
};

export default AdminHeader;