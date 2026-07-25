import { Outlet, useLocation } from "react-router-dom";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";

const MainLayout = () => {
  const location = useLocation();

  return (
    <div className="relative min-h-screen flex flex-col theme-gradient overflow-x-hidden antialiased">
      {/* Accessibility Skip Link */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>

      {/* Decorative Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none overflow-hidden z-0 opacity-70 dark:opacity-40">
        <div className="absolute -top-[20%] left-[10%] w-[45%] h-[60%] rounded-full bg-primary/10 blur-[120px] animate-float-slow" />
        <div className="absolute top-[10%] right-[5%] w-[40%] h-[50%] rounded-full bg-secondary/5 blur-[100px] animate-float" />
      </div>

      {/* Global Navigation Header (Uses fixed/sticky configurations cleanly) */}
      <header className="relative z-50 w-full flex-none">
        <Navbar />
      </header>

      {/* Main Context Wrapper with Page Transition Handlers */}
      <main 
        id="main-content" 
        className="relative z-10 flex-1 flex flex-col w-full outline-none"
        tabIndex="-1"
      >
        {/* The key={location.pathname} trick retriggers our premium cubic-bezier 
          CSS animations (.page-fade / .page-enter) on route change.
        */}
        <div key={location.pathname} className="flex-1 flex flex-col page-fade">
          <Outlet />
        </div>
      </main>

      {/* Persistent App Footer Section */}
      <footer className="relative z-10 w-full mt-auto border-t border-soft bg-card/30 backdrop-blur-sm">
        <Footer />
      </footer>
    </div>
  );
};

export default MainLayout;