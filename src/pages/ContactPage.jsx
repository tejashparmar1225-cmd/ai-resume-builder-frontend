import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  CircleHelp,
  Clock3,
  CreditCard,
  Mail,
  MessageSquareText,
  Send,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const initialFormData = {
  name: "",
  email: "",
  category: "general",
  subject: "",
  message: "",
};

const supportOptions = [
  {
    icon: CircleHelp,
    title: "General Support",
    description:
      "Questions about your account, resumes, templates or platform features.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Resume and Job Tools",
    description:
      "Get assistance with resume building, ATS analysis or job matching.",
  },
  {
    icon: CreditCard,
    title: "Plans and Payments",
    description:
      "Questions about subscriptions, pricing, upgrades or payment status.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy and Security",
    description:
      "Report an account-security concern or ask about your stored information.",
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const supportEmail = import.meta.env.VITE_SUPPORT_EMAIL || "";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));

    setStatus({
      type: "",
      message: "",
    });
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = "Your message must contain at least 10 characters.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (!supportEmail) {
      setStatus({
        type: "error",
        message:
          "Contact email is not configured. Add VITE_SUPPORT_EMAIL to the frontend environment file.",
      });

      return;
    }

    const subject = encodeURIComponent(
      `[${formData.category}] ${formData.subject}`
    );

    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Category: ${formData.category}`,
        "",
        formData.message,
      ].join("\n")
    );

    window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      message:
        "Your email application has been opened with the message details.",
    });
  };

  return (
    <main className="min-h-screen border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
      {/* Hero */}
      <section className="relative overflow-hidden border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_40%)]" />

        <div className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 lg:px-8 lg:pb-8 lg:pt-10">
            <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
                <MessageSquareText className="h-4 w-4" />
                Contact and support
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                How can we help you?
            </h1>
            </div>
        </div>
        </section>

        {/* Support Categories */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supportOptions.map((option) => {
            const Icon = option.icon;

            return (
                <article
                key={option.title}
                className="
                    rounded-2xl border border-slate-200 bg-white p-6
                    shadow-sm transition-all duration-200
                    hover:-translate-y-1 hover:border-blue-300 hover:shadow-md
                    dark:border-slate-800 dark:bg-slate-900
                    dark:hover:border-blue-700
                "
                >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                </div>

                <h2 className="font-semibold">{option.title}</h2>

                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {option.description}
                </p>
                </article>
            );
            })}
        </div>
        </section>

      {/* Contact Form */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          {/* Contact Information */}
          <aside className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Contact information
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Tell us what you need help with
              </h2>

              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                Include enough information about the issue so it can be
                understood clearly. Do not include passwords, OTPs, payment
                credentials or other sensitive account details.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  <Mail className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-semibold">Email support</h3>

                  {supportEmail ? (
                    <a
                      href={`mailto:${supportEmail}`}
                      className="mt-1 block break-all text-sm text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {supportEmail}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Configure VITE_SUPPORT_EMAIL to display the support email.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                  <Clock3 className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-semibold">Response information</h3>

                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    Response availability depends on your configured support
                    process and working hours.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6 dark:bg-slate-900">
              <h3 className="font-semibold">Looking for product information?</h3>

              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Learn more about resume tools, job matching and subscription
                plans before contacting support.
              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                <Link
                  to="/features"
                  className="inline-flex items-center text-blue-600 hover:underline dark:text-blue-400"
                >
                  View Features
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>

                <Link
                  to="/pricing"
                  className="inline-flex items-center text-blue-600 hover:underline dark:text-blue-400"
                >
                  View Pricing
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium"
                  >
                    Full name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="
                      h-11 w-full rounded-lg border border-slate-300
                      bg-white px-3 text-sm text-slate-950 outline-none
                      transition focus:border-blue-500 focus:ring-2
                      focus:ring-blue-500/20
                      dark:border-slate-700 dark:bg-slate-950
                      dark:text-slate-50 dark:placeholder:text-slate-500
                    "
                  />

                  {errors.name && (
                    <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                  >
                    Email address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    className="
                      h-11 w-full rounded-lg border border-slate-300
                      bg-white px-3 text-sm text-slate-950 outline-none
                      transition focus:border-blue-500 focus:ring-2
                      focus:ring-blue-500/20
                      dark:border-slate-700 dark:bg-slate-950
                      dark:text-slate-50 dark:placeholder:text-slate-500
                    "
                  />

                  {errors.email && (
                    <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-medium"
                >
                  Support category
                </label>

                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="
                    h-11 w-full rounded-lg border border-slate-300
                    bg-white px-3 text-sm text-slate-950 outline-none
                    transition focus:border-blue-500 focus:ring-2
                    focus:ring-blue-500/20
                    dark:border-slate-700 dark:bg-slate-950
                    dark:text-slate-50
                  "
                >
                  <option value="general">General question</option>
                  <option value="account">Account support</option>
                  <option value="resume">Resume builder</option>
                  <option value="ai-tools">AI tools</option>
                  <option value="job-matcher">Job matcher</option>
                  <option value="payment">Plans and payments</option>
                  <option value="security">Privacy and security</option>
                  <option value="technical">Technical issue</option>
                </select>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Briefly describe your question"
                  className="
                    h-11 w-full rounded-lg border border-slate-300
                    bg-white px-3 text-sm text-slate-950 outline-none
                    transition focus:border-blue-500 focus:ring-2
                    focus:ring-blue-500/20
                    dark:border-slate-700 dark:bg-slate-950
                    dark:text-slate-50 dark:placeholder:text-slate-500
                  "
                />

                {errors.subject && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Explain your question or issue..."
                  className="
                    w-full resize-y rounded-lg border border-slate-300
                    bg-white px-3 py-3 text-sm text-slate-950 outline-none
                    transition focus:border-blue-500 focus:ring-2
                    focus:ring-blue-500/20
                    dark:border-slate-700 dark:bg-slate-950
                    dark:text-slate-50 dark:placeholder:text-slate-500
                  "
                />

                {errors.message && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.message && (
                <div
                  className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                      : "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CircleHelp className="mt-0.5 h-4 w-4 shrink-0" />
                  )}

                  <span>{status.message}</span>
                </div>
              )}

              <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </Button>

            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;