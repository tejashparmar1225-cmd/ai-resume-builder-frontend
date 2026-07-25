// src/pages/HomePage.jsx

import { Link } from "react-router-dom";
import {
  FileText,
  Sparkles,
  Briefcase,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const features = [
  {
    icon: FileText,
    title: "AI Resume Builder",
    description: "Create professional ATS-friendly resumes in minutes.",
  },
  {
    icon: Sparkles,
    title: "AI Optimization",
    description: "Improve keywords, summaries, and ATS scores automatically.",
  },
  {
    icon: Briefcase,
    title: "Job Matcher",
    description: "Match your resume against jobs and discover missing skills.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track ATS scores, applications, and career growth.",
  },
];

const HomePage = () => {
  return (
    <div className="space-y-32 overflow-hidden pb-16">
      {/* Hero Section */}
      <section className="relative py-24 text-center md:py-32">
        {/* Decorative background glows */}
        <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

        <div className="mx-auto max-w-4xl px-4">
        
          <h1 className="bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-6xl lg:text-7xl">
            Build Better{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
              Resumes
            </span>
            <br className="hidden sm:inline" /> with AI
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Create ATS-optimized resumes, generate cover letters, match jobs,
            and grow your career using powerful AI tools.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="h-12 px-6">
              <Link to="/register">Get Started</Link>
            </Button>

            <Button variant="outline" size="lg" className="h-12 px-6" asChild>
              <Link to="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 md:text-4xl">
            Everything You Need
          </h2>

          <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
            AI-powered career tools integrated into a single seamless platform.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                  group
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  p-6
                  text-slate-900
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-primary/30
                  hover:shadow-md

                  dark:border-slate-800
                  dark:bg-slate-900/90
                  dark:text-slate-100
                  dark:shadow-none
                  dark:hover:border-primary/40
                "
              >
                <div
                  className="
                    mb-4
                    w-fit
                    rounded-lg
                    bg-primary/5
                    p-3
                    text-primary
                    transition-colors
                    group-hover:bg-primary/10

                    dark:bg-primary/10
                    dark:text-primary
                    dark:group-hover:bg-primary/15
                  "
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3
                  className="
                    text-lg
                    font-semibold
                    tracking-tight
                    text-slate-900
                    transition-colors
                    group-hover:text-primary

                    dark:text-slate-100
                    dark:group-hover:text-primary
                  "
                >
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Showcases */}
      <section className="mx-auto max-w-6xl space-y-24 px-4">
        {/* Showcase 1: Resume Builder */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Create Your First Resume Today
            </h2>

            <p className="text-lg leading-relaxed text-muted-foreground">
              Build a clean, professional resume with guided sections, modern
              templates, and helpful AI writing support.
            </p>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Professional resume templates
              </li>

              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                ATS score and improvement suggestions
              </li>

              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                AI writing help and PDF export
              </li>
            </ul>

            <Button asChild size="lg" className="mt-2">
              <Link to="/resume-builder" className="inline-flex items-center">
                Start Building <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="order-first aspect-[4/3] overflow-hidden rounded-2xl border bg-muted/30 shadow-inner lg:order-last">
            <img
              src="/images/resume-builder-preview.png"
              alt="Resume builder preview"
              className="block h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Showcase 2: Job Matcher */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border bg-muted/30 shadow-inner">
            <img
              src="/images/job-matcher-preview.png"
              alt="Job matcher preview"
              className="block h-full w-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Find Jobs That Fit Your Skills
            </h2>

            <p className="text-lg leading-relaxed text-muted-foreground">
              Compare job descriptions with your resume to understand your match
              score, missing skills, and areas to improve.
            </p>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Identify missing skills from job descriptions
              </li>

              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                Review resume and job match scores
              </li>
            </ul>

            <Button asChild size="lg" className="mt-2 bg-blue-600 text-white hover:bg-blue-700">
              <Link to="/job-matcher">
                Match Jobs
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final Conversion Action Section */}
      <section className="relative mx-auto max-w-4xl px-4 text-center">
        <div className="absolute inset-0 -z-10 rounded-3xl bg-primary/5 blur-2xl" />

        <div className="rounded-2xl border bg-background/60 p-12 shadow-sm backdrop-blur-sm md:p-16">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Ready to Build a Better Resume?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Create resumes, improve your content, and compare your profile with
            job descriptions in one place.
          </p>

          <Button asChild size="lg" className="mt-8 h-12 px-8 shadow-lg">
            <Link to="/register">Create Free Account</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;