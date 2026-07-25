import { Link } from "react-router-dom";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Resume Builder", href: "/resume-builder" },
      { label: "Resume Templates", href: "/resume-templates" },
      { label: "Job Matcher", href: "/job-matcher" },
      { label: "AI Tools", href: "/dashboard" },
      { label: "Analytics", href: "/analytics" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Resume Tips", href: "/resume-tips" },
      { label: "Interview Guide", href: "/interview-guide" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const FooterLinks = () => {
  return (
    <>
      {footerSections.map((section) => (
        <div key={section.title} className="flex flex-col">
          {/* Section Heading */}
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {section.title}
          </h3>

          {/* Navigation Link List */}
          <ul className="space-y-2.5">
            {section.links.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="rounded-sm text-sm font-medium text-slate-600 dark:text-slate-400 transition-colors duration-150 hover:text-slate-900 dark:hover:text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
};

export default FooterLinks;