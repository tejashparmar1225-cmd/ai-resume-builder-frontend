// src/components/admin/AdminSidebar.jsx

import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  ShieldAlert,
  Cpu,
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

const AdminSidebar = () => {
  return (
    <aside className="flex h-screen min-h-screen w-64 flex-shrink-0 flex-col overflow-hidden bg-slate-900 text-slate-100 selection:bg-primary/30">
      {/* Logo */}
      <div className="flex h-16 flex-shrink-0 items-center border-b border-slate-800/80 px-5">
        <NavLink
          to="/admin"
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
        </NavLink>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-4 outline-none scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        {navItems.map((item) => {
          const IconComponent = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                [
                  "group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200",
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
  );
};

export default AdminSidebar;