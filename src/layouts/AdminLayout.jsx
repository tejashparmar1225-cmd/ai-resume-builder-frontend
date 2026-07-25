// src/layouts/AdminLayout.jsx

import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminMobileSidebar from "@/components/admin/AdminMobileSidebar";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="relative flex h-screen min-h-screen overflow-hidden bg-slate-50 antialiased dark:bg-slate-950">
      <AdminMobileSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Desktop Sidebar */}
      <div className="hidden h-screen w-64 flex-shrink-0 lg:block">
        <AdminSidebar />
      </div>

      {/* Main Area */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <header className="sticky top-0 z-20 flex h-16 flex-none border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-950/60">
          <AdminHeader
            onMenuClick={() => setSidebarOpen(true)}
          />
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden bg-slate-50/50 outline-none scroll-smooth dark:bg-slate-950">
          <div
            key={location.pathname}
            className="mx-auto w-full px-4 py-6 page-fade animate-slide-up sm:px-6 lg:px-8"
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;