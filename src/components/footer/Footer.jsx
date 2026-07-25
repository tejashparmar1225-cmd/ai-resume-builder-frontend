import Logo from "@/components/common/Logo";
import FooterLinks from "./FooterLinks";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Brand Information & Dynamic Navigation Columns */}
        <div className="grid gap-12 py-16 lg:grid-cols-12">
          
          {/* Brand Block */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Logo />
            <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              Build professional resumes, optimize them with AI, match jobs
              instantly, and improve your hiring success with powerful analytics.
            </p>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          {/* Nav Links Layout Injection */}
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:col-span-8">
            <FooterLinks />
          </div>
        </div>

        {/* Bottom Section: Legal & Sub-branding */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800/60 py-6 text-xs font-semibold tracking-wide text-slate-400 dark:text-slate-500 md:flex-row">
          <p>© {currentYear} ResumeAI. All rights reserved.</p>
          
          <div className="flex items-center gap-1.5 uppercase font-bold tracking-wider text-[10px] text-slate-400/80 dark:text-slate-500">
            <span>AI Resume Builder</span>
            <span className="text-slate-200 dark:text-slate-800" aria-hidden="true">•</span>
            <span>Job Matcher</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;