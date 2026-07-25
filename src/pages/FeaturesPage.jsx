
import { BarChart3,Bot,BriefcaseBusiness,CheckCircle2,FileSearch,FileText,LayoutTemplate,Target,WandSparkles,} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Professional Resume Builder",
    description:
      "Create structured and professional resumes using an easy-to-use section-based editor.",
    items: [
      "Personal information and professional summary",
      "Experience, education and projects",
      "Skills and certifications",
      "Live resume preview",
    ],
  },
  {
    icon: LayoutTemplate,
    title: "Resume Templates",
    description:
      "Choose a layout that matches your experience, industry and personal style.",
    items: [
      "Modern template",
      "Professional template",
      "Minimal template",
      "Creative and executive templates",
    ],
  },
  {
    icon: Bot,
    title: "AI Resume Tools",
    description:
      "Improve resume content with AI-powered writing and optimization tools.",
    items: [
      "AI professional summary generator",
      "Resume content suggestions",
      "Keyword optimization",
      "Cover letter generation",
    ],
  },
  {
    icon: Target,
    title: "ATS Score Analysis",
    description:
      "Review how effectively your resume is structured for applicant tracking systems.",
    items: [
      "Keyword match analysis",
      "Section completeness checks",
      "Resume improvement suggestions",
      "ATS readiness score",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Job Matching",
    description:
      "Compare your resume with available jobs and discover opportunities that match your profile.",
    items: [
      "Resume-based job recommendations",
      "Job match percentage",
      "Missing skills identification",
      "Save jobs for later",
    ],
  },
  {
    icon: BarChart3,
    title: "Career Analytics",
    description:
      "Track resume performance, job matches, applications and platform activity.",
    items: [
      "Resume analytics",
      "Job match insights",
      "Application tracking",
      "Skill gap analysis",
    ],
  },
];

const workflow = [
  {
    number: "01",
    icon: FileText,
    title: "Build your resume",
    description:
      "Add your professional information using the guided resume builder.",
  },
  {
    number: "02",
    icon: WandSparkles,
    title: "Improve with AI",
    description:
      "Generate summaries, optimize keywords and improve resume content.",
  },
  {
    number: "03",
    icon: FileSearch,
    title: "Match with jobs",
    description:
      "Compare your resume with jobs and identify relevant opportunities.",
  },
];

const FeaturesPage = () => {
  return (
    <main className="min-h-screen border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
 
      {/* Feature Cards */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Platform features
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Tools designed for every step of your career journey
          </h2>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="
                  group rounded-2xl border border-slate-200 bg-white p-6
                  shadow-sm transition-all duration-200
                  hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg
                  dark:border-slate-800 dark:bg-slate-900
                  dark:hover:border-blue-700
                "
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-semibold">{feature.title}</h3>

                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {feature.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* Workflow */}
      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              How it works
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              A simple workflow from resume to opportunity
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {workflow.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900"
                >
                    <span
                          className="absolute right-5 top-4 text-5xl font-bold text-slate-300 dark:text-slate-600">
                          {step.number}
                     </span>

                  <div className="relative">
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="text-xl font-semibold">{step.title}</h3>

                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
    </main>
  );
};

export default FeaturesPage;