
// src/components/admin/AdminMobileSidebar.jsx

import { useEffect, useState, useCallback, useRef } from "react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  CreditCard,
  ShieldAlert,
  Cpu,
  X,
} from "lucide-react";

const navItems = [
  {
    label: "Admin Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Users",
    path: "/admin/users",
    icon: Users,
  },
  {
    label: "Payments",
    path: "/admin/payments",
    icon: CreditCard,
  },
  {
    label: "Reports",
    path: "/admin/reports",
    icon: ShieldAlert,
  },
  {
    label: "AI Usage",
    path: "/admin/ai-usage",
    icon: Cpu,
  },
];

const AdminMobileSidebar = ({
  open: controlledOpen,
  isOpen,
  onClose,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);

  const location = useLocation();

  const previousPathRef = useRef(location.pathname);

  const isControlled =
    typeof controlledOpen === "boolean" ||
    typeof isOpen === "boolean";

  const open =
    typeof controlledOpen === "boolean"
      ? controlledOpen
      : typeof isOpen === "boolean"
        ? isOpen
        : internalOpen;

  const closeSidebar = useCallback(() => {
    if (isControlled) {
      onClose?.();
      return;
    }

    setInternalOpen(false);
  }, [isControlled, onClose]);

  useEffect(() => {
    const openSidebar = () => {
      if (!isControlled) {
        setInternalOpen(true);
      }
    };

    window.addEventListener(
      "admin:open-mobile-sidebar",
      openSidebar
    );

    return () => {
      window.removeEventListener(
        "admin:open-mobile-sidebar",
        openSidebar
      );
    };
  }, [isControlled]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && open) {
        closeSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeSidebar]);

  useEffect(() => {
    if (previousPathRef.current !== location.pathname) {
      previousPathRef.current = location.pathname;

      if (open) {
        closeSidebar();
      }
    }
  }, [location.pathname, open, closeSidebar]);

  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
        open
          ? "visible pointer-events-auto"
          : "invisible pointer-events-none"
      }`}
    >
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close admin navigation"
        onClick={closeSidebar}
        className={`absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`relative flex h-dvh w-72 max-w-[85vw] flex-col border-r border-slate-800/60 bg-slate-900 text-slate-100 shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex h-16 flex-shrink-0 items-center justify-between border-b border-slate-800 px-5">
          <Link
            to="/admin"
            onClick={closeSidebar}
            className="flex min-w-0 items-center gap-2"
          >
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-sm font-black text-white shadow-md shadow-indigo-500/20">
              R
            </div>

            <div className="min-w-0 leading-none">
              <h1 className="truncate text-lg font-black tracking-tight">
                <span className="text-white">
                  Resume
                </span>
                <span className="text-indigo-400">
                  AI
                </span>
              </h1>

              <p className="mt-1 truncate text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Admin Panel
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={closeSidebar}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/60 text-slate-400 transition-all hover:bg-slate-800 hover:text-white active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary/40"
            aria-label="Close admin navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4 outline-none scroll-smooth">
          {navItems.map((item) => {
            const IconComponent = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin"}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  [
                    "group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 select-none",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/10"
                      : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-100",
                  ].join(" ")
                }
              >
                {({ isActive }) => (
                  <>
                    <IconComponent
                      className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                        isActive
                          ? "text-current"
                          : "text-slate-500 group-hover:text-slate-300"
                      }`}
                      strokeWidth={2.2}
                    />

                    <span className="truncate">
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="flex h-12 flex-shrink-0 items-center border-t border-slate-800/80 px-5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          ResumeAI Admin
        </div>
      </aside>
    </div>
  );
};

export default AdminMobileSidebar;