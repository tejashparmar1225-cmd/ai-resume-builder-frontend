import { Outlet, useLocation } from "react-router-dom";
import {
  Briefcase,
  FileText,
  Sparkles,
} from "lucide-react";

const AuthLayout = () => {
  const location = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col justify-center overflow-x-hidden bg-background antialiased">
      <div className="grid min-h-screen w-full lg:grid-cols-2">
        {/* Left Side: Brand and Feature Showcase */}
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-slate-900 bg-slate-950 p-16 text-slate-50 lg:flex">
          {/* Background Effects */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 mix-blend-overlay" />

          <div className="animate-float-slow absolute right-[-10%] top-[-10%] h-[50%] w-[60%] rounded-full bg-indigo-600/20 blur-[120px]" />

          <div className="animate-float absolute bottom-[-10%] left-[-10%] h-[50%] w-[50%] rounded-full bg-purple-600/15 blur-[100px]" />

          {/* Logo and Product Description */}
          <div className="animate-fade-in relative z-10">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 font-black text-white shadow-md shadow-indigo-500/20">
                R
              </div>

              <h1 className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-2xl font-black tracking-tight text-transparent">
                ResumeAI
              </h1>
            </div>

            <p className="mt-2 text-sm font-medium text-slate-400">
              AI Resume Builder & Job Matcher
            </p>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-auto max-w-lg">
            <h2 className="animate-slide-up text-balance text-4xl font-extrabold leading-[1.15] tracking-tight text-white">
              Build Better, ATS-Friendly Resumes
            </h2>

            <p className="animate-slide-up stagger-1 mt-4 text-base leading-relaxed text-slate-400">
              Create professional resumes, improve your content with AI,
              review your ATS score, and compare your skills with job
              requirements.
            </p>

            {/* Feature List */}
            <div className="mt-10 space-y-4">
              <div className="animate-slide-up stagger-2 flex items-start gap-4 rounded-xl border border-slate-800/60 bg-slate-900/40 p-3 backdrop-blur-sm transition-all duration-300 hover:border-slate-800 hover:bg-slate-900/70">
                <div className="mt-0.5 rounded-lg bg-indigo-500/10 p-2 text-indigo-400">
                  <FileText className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-200">
                    Professional Resume Templates
                  </h3>

                  <p className="mt-0.5 text-xs text-slate-400">
                    Choose from clean, readable templates designed for
                    different professional styles.
                  </p>
                </div>
              </div>

              <div className="animate-slide-up stagger-3 flex items-start gap-4 rounded-xl border border-slate-800/60 bg-slate-900/40 p-3 backdrop-blur-sm transition-all duration-300 hover:border-slate-800 hover:bg-slate-900/70">
                <div className="mt-0.5 rounded-lg bg-purple-500/10 p-2 text-purple-400">
                  <Sparkles className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-200">
                    AI Writing Assistance
                  </h3>

                  <p className="mt-0.5 text-xs text-slate-400">
                    Improve resume summaries and descriptions with clearer,
                    more professional wording.
                  </p>
                </div>
              </div>

              <div className="animate-slide-up stagger-4 flex items-start gap-4 rounded-xl border border-slate-800/60 bg-slate-900/40 p-3 backdrop-blur-sm transition-all duration-300 hover:border-slate-800 hover:bg-slate-900/70">
                <div className="mt-0.5 rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                  <Briefcase className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-200">
                    ATS Score & Job Matching
                  </h3>

                  <p className="mt-0.5 text-xs text-slate-400">
                    Review your resume score and identify skills that may be
                    missing from a selected job description.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 text-xs font-semibold uppercase tracking-wide text-slate-500">
            © 2026 ResumeAI. Build smarter resumes.
          </div>
        </div>

        {/* Right Side: Authentication Forms */}
        <div className="relative flex flex-col items-center justify-center bg-background p-8 sm:p-12 lg:p-16">
          {/* Background Pattern */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:16px_16px] opacity-[0.015] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] dark:opacity-[0.03]" />

          <div className="relative z-10 w-full max-w-md">
            {/* Mobile Header */}
            <div className="animate-fade-in mb-10 text-center lg:hidden">
              <div className="mb-3 inline-flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 text-sm font-black text-white shadow-sm">
                  R
                </div>

                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-slate-50">
                  ResumeAI
                </span>
              </div>

              <p className="text-sm font-medium text-muted-foreground/90">
                AI Resume Builder & Job Matcher
              </p>
            </div>

            {/* Authentication Route Content */}
            <div
              key={location.pathname}
              className="animate-scale-in w-full"
            >
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;