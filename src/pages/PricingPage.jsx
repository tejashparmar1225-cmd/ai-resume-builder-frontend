// src/pages/PricingPage.jsx

import { useState } from "react";
import {
  Building2,
  Check,
  Crown,
  HelpCircle,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const plans = [
  {
    id: "free",
    name: "Free",
    icon: Rocket,
    price: {
      monthly: 0,
      yearly: 0,
    },
    description: "Perfect for students and beginners.",
    features: [
      "2 Resume Profile",
      "Basic ATS Score",
      "5 Job Matches / Day",
      "Standard Templates",
      "Standard Email Support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    icon: Sparkles,
    price: {
      monthly: 499,
      yearly: 4999,
    },
    description: "For professionals actively applying.",
    features: [
      "Unlimited Resumes",
      "Advanced ATS Analysis",
      "Unlimited Job Matching",
      "AI Resume Suggestions",
      "AI Cover Letter Generator",
      "Premium Templates",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    icon: Crown,
    price: {
      monthly: 999,
      yearly: 9999,
    },
    description: "Everything needed to maximize hiring chances.",
    features: [
      "Everything in Pro",
      "Complete AI Resume Rewrite",
      "Priority Job Alerts",
      "AI Interview Preparation",
      "Performance Analytics",
      "Priority Support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Building2,
    price: {
      monthly: 2499,
      yearly: 24999,
    },
    description:
      "Advanced tools, higher limits, and priority support for teams.",
    features: [
      "Everything in Premium",
      "Team Resume Management",
      "Highest AI Usage Limits",
      "Shared Templates and Workflows",
      "Advanced Team Analytics",
      "Dedicated Priority Support",
    ],
  },
];

const FAQS = [
  {
    question: "Can I change plans later?",
    answer:
      "Yes. After creating an account, you can upgrade or change your plan anytime from the subscription page.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Refunds depend on the billing policy defined by the platform.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. You can cancel your subscription anytime from your account subscription page.",
  },
  {
    question: "Do premium templates improve ATS scores?",
    answer:
      "Premium templates can improve formatting and readability, but ATS score also depends on your resume content and keywords.",
  },
];

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount || 0));
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 pb-12 pt-6 sm:px-6">
      <div className="space-y-2 text-center">
        <h1 className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent dark:from-slate-50 dark:via-slate-200 dark:to-slate-400">
          Pricing Plans
        </h1>
      </div>

      <div className="flex justify-center">
        <div className="flex rounded-full border border-slate-200 bg-slate-100/80 p-1.5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
          <button
            type="button"
            onClick={() => setBillingCycle("monthly")}
            className={`rounded-full px-6 py-2 text-xs font-semibold transition-all duration-200 ${billingCycle === "monthly"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50"
              }`}
          >
            Monthly
          </button>

          <button
            type="button"
            onClick={() => setBillingCycle("yearly")}
            className={`flex items-center gap-2 rounded-full px-6 py-2 text-xs font-semibold transition-all duration-200 ${billingCycle === "yearly"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50"
              }`}
          >
            Yearly

            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase transition-colors ${billingCycle === "yearly"
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-primary/10 text-primary"
                }`}
            >
              Save
            </span>
          </button>
        </div>
      </div>

      <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const Icon = plan.icon || Sparkles;
          const isPremiumTarget = plan.id === "premium";
          const isEnterpriseTarget = plan.id === "enterprise";
          const price = Number(plan.price?.[billingCycle] ?? 0);

          return (
            <Card
              key={plan.id}
              className={`relative flex h-full flex-col justify-between overflow-visible p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:bg-slate-950 ${
                isPremiumTarget
                  ? "border-2 border-primary bg-white shadow-md dark:border-primary/80"
                  : isEnterpriseTarget
                    ? "border-purple-300 bg-purple-50/30 shadow-sm dark:border-purple-500/40 dark:bg-purple-950/10"
                    : "border-slate-200 bg-white shadow-sm dark:border-slate-800"
              }`}
            >
              {isPremiumTarget && (
                <span className="absolute -top-3 right-5 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                  Most Popular
                </span>
              )}

              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className={`rounded-lg border p-2 ${
                      isPremiumTarget
                        ? "border-primary/20 bg-primary/10 text-primary"
                        : isEnterpriseTarget
                          ? "border-purple-500/20 bg-purple-500/10 text-purple-600 dark:text-purple-400"
                          : "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                    {plan.name}
                  </h2>
                </div>

                <p className="mb-6 min-h-[60px] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {plan.description}
                </p>

                <div className="mb-6 flex flex-wrap items-baseline gap-1">
                  <span className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-slate-50 lg:text-[1.75rem] xl:text-[2rem]">
                    {formatCurrency(price)}
                  </span>

                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    /{billingCycle === "monthly" ? "mo" : "yr"}
                  </span>
                </div>

                <hr className="my-6 border-slate-200 dark:border-slate-800" />

                <ul className="space-y-3.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />

                      <span className="text-slate-700 dark:text-slate-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="hidden overflow-hidden border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:block">
        <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
          Plan Comparison
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 font-medium">Feature</th>
                <th className="py-3 text-center font-medium">Free</th>
                <th className="py-3 text-center font-medium">Pro</th>
                <th className="py-3 text-center font-medium">Premium</th>
                <th className="py-3 text-center font-medium">Enterprise</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 font-medium dark:divide-slate-800">
              <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/60">
                <td className="py-3.5 text-slate-600 dark:text-slate-400">
                  ATS Score
                </td>
                <td className="text-center text-xs text-slate-700 dark:text-slate-300">
                  Basic
                </td>
                <td className="text-center text-xs font-semibold text-primary">
                  Advanced
                </td>
                <td className="text-center text-xs font-semibold text-primary">
                  Advanced
                </td>
                <td className="text-center text-xs font-semibold text-purple-600 dark:text-purple-400">
                  Advanced
                </td>
              </tr>

              <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/60">
                <td className="py-3.5 text-slate-600 dark:text-slate-400">
                  AI Suggestions
                </td>
                <td className="text-center">
                  <X className="mx-auto h-4 w-4 stroke-[2.5] text-slate-300 dark:text-slate-700" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
              </tr>

              <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/60">
                <td className="py-3.5 text-slate-600 dark:text-slate-400">
                  Cover Letter Generator
                </td>
                <td className="text-center">
                  <X className="mx-auto h-4 w-4 stroke-[2.5] text-slate-300 dark:text-slate-700" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
              </tr>

              <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/60">
                <td className="py-3.5 text-slate-600 dark:text-slate-400">
                  Interview Preparation
                </td>
                <td className="text-center">
                  <X className="mx-auto h-4 w-4 stroke-[2.5] text-slate-300 dark:text-slate-700" />
                </td>
                <td className="text-center">
                  <X className="mx-auto h-4 w-4 stroke-[2.5] text-slate-300 dark:text-slate-700" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
              </tr>

              <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/60">
                <td className="py-3.5 text-slate-600 dark:text-slate-400">
                  Team Management
                </td>
                <td className="text-center">
                  <X className="mx-auto h-4 w-4 stroke-[2.5] text-slate-300 dark:text-slate-700" />
                </td>
                <td className="text-center">
                  <X className="mx-auto h-4 w-4 stroke-[2.5] text-slate-300 dark:text-slate-700" />
                </td>
                <td className="text-center">
                  <X className="mx-auto h-4 w-4 stroke-[2.5] text-slate-300 dark:text-slate-700" />
                </td>
                <td className="text-center">
                  <Check className="mx-auto h-4 w-4 stroke-[2.5] text-emerald-500 dark:text-emerald-400" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-slate-500 dark:text-slate-400" />

          <h2 className="text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {FAQS.map((faq) => (
            <Card
              key={faq.question}
              className="space-y-2 border-slate-200 bg-white p-6 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900/60"
            >
              <h3 className="text-sm font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-base">
                {faq.question}
              </h3>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                {faq.answer}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;