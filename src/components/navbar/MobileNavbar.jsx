import { useState, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Logo from "@/components/common/Logo";
import ThemeToggle from "@/components/common/ThemeToggle";
import NavLinks from "./NavLinks";
import UserMenu from "./UserMenu";

import useAuthStore from "@/store/authStore";

const MobileNavbar = () => {
  const drawerId = useId();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const drawerContent = (
    <>
      {/* Dimmed Overlay */}
      <div
        className={`fixed inset-0 z-[9998] bg-slate-950/40 transition-opacity duration-300 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-out Drawer */}
      <aside
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation panel"
        className={`fixed right-0 top-0 z-[9999] flex h-dvh w-80 max-w-[85vw] transform-gpu flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-950 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-100 px-5 dark:border-slate-800">
          <Logo compact />

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close primary drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-900 dark:hover:text-slate-300"
          >
            <X className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6">
          <nav
            className="flex flex-col gap-2"
            aria-label="Mobile navigation directory links"
          >
            <NavLinks mobile onClick={() => setOpen(false)} />
          </nav>

          <div className="mt-6 space-y-5 border-t border-slate-100 pt-6 dark:border-slate-800">
            <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Theme Toggle
              </span>

              <ThemeToggle />
            </div>

            {isAuthenticated ? (
              <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/40">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  User Account
                </span>

                <UserMenu />
              </div>
            ) : (
              <div className="flex flex-col gap-2.5 pt-2">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 text-center text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-slate-50"
                >
                  Sign In
                </Link>

                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-xl bg-primary py-2.5 text-center text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );

  return (
    <>
      {/* Mobile Top Navbar */}
      <div className="flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90 lg:hidden">
        <Logo />

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls={drawerId}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-slate-50"
        >
          {open ? (
            <X className="h-5 w-5" strokeWidth={2.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2.5} />
          )}
        </button>
      </div>

      {mounted && createPortal(drawerContent, document.body)}
    </>
  );
};

export default MobileNavbar;