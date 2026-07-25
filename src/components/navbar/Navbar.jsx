import { Link } from "react-router-dom";

import Logo from "@/components/common/Logo";
import ThemeToggle from "@/components/common/ThemeToggle";
import NavLinks from "./NavLinks";
import UserMenu from "./UserMenu";
import MobileNavbar from "./MobileNavbar";

import useAuthStore from "@/store/authStore";

// Optional Utility Component
import NotificationBell from "@/components/notifications/NotificationBell";

const Navbar = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90 supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-950/60 transition-colors duration-200">
      {/* Desktop Responsive Layout Viewport Container */}
      <div className="container mx-auto px-4 hidden lg:block">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Left Navigation Zone Anchor */}
          <div className="flex items-center gap-8 xl:gap-10">
            <Logo />
            <nav aria-label="Primary web directory layout links">
              <NavLinks />
            </nav>
          </div>

          {/* Right Core Actions Platform Panel */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 border-r border-slate-100 pr-2 dark:border-slate-900">
              <ThemeToggle />
              {isAuthenticated && <NotificationBell />}
            </div>

            {isAuthenticated ? (
              <div className="flex items-center gap-3.5 pl-1.5">
                <Link
                  to="/dashboard/resume-builder"
                  className="inline-flex h-9 items-center justify-center rounded-xl bg-primary px-4 text-xs font-bold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 shadow-xs"
                >
                  Build Resume
                </Link>

                <UserMenu />
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-1.5">
                <Link
                  to="/login"
                  className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/20"
                >
                  Sign In
                </Link>

                <Link
                  to="/register"
                  className="inline-flex h-9 items-center justify-center rounded-xl bg-primary px-4 text-xs font-bold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 shadow-xs"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Component Shell Mount Layer */}
      <div className="lg:hidden w-full">
        <MobileNavbar />
      </div>
    </header>
  );
};

export default Navbar;