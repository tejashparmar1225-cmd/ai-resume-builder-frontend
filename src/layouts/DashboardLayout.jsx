import { Outlet, useLocation } from "react-router-dom";
import { useState } from "react";

import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import MobileSidebar from "@/components/dashboard/MobileSidebar";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="h-screen w-screen dashboard-gradient flex flex-col overflow-hidden antialiased bg-slate-50 dark:bg-slate-900">
      
      {/* Mobile Drawer Overlay Layer */}
      <MobileSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Context Grid Layout */}
      <div className="flex flex-1 w-full h-full overflow-hidden">
        
        {/* 🛠️ FIX: Removed the outer wrapper <aside> entirely. 
            DashboardSidebar handles its own width (w-60) and border-r cleanly! */}
        <DashboardSidebar />

        {/* Workspace Fluid Grid Container */}
        <div className="flex flex-1 flex-col min-w-0 h-full overflow-hidden relative">
          
          {/* Fixed Dashboard Control Header */}
          <header className="sticky top-0 z-20 flex-none w-full">
            <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
          </header>

          {/* Core Dashboard Inner Body Canvas */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden outline-none scroll-smooth">
            {/* 🛠️ FIX: Clean fluid width padding with no container max-width limits */}
            <div 
              key={location.pathname} 
              className="w-full px-4 py-6 sm:px-6 lg:px-8 page-fade animate-slide-up"
            >
              <Outlet />
            </div>
          </main>

        </div> 
      </div>
    </div>
  );
};

export default DashboardLayout;