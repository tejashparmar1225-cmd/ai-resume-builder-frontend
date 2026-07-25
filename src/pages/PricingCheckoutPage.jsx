// src/pages/PricingPage.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  Check,
  Crown,
  HelpCircle,
  Loader2,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import paymentService from "@/services/payment.service";
import subscriptionService from "@/services/subscription.service";

const fallbackPlans = [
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
      "1 Resume Profile",
      "Basic ATS Score",
      "5 Job Matches / Day",
      "Standard Templates",
      "Standard Email Support",
    ],
    buttonText: "Current Plan",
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
    buttonText: "Upgrade to Pro",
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
    buttonText: "Upgrade to Premium",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Building2,
    price: {
      monthly: 2499,
      yearly: 24999,
    },
    description: "Advanced tools, higher limits, and priority support for teams.",
    features: [
      "Everything in Premium",
      "Team Resume Management",
      "Highest AI Usage Limits",
      "Shared Templates and Workflows",
      "Advanced Team Analytics",
      "Dedicated Priority Support",
    ],
    buttonText: "Upgrade to Enterprise",
  },
];

const PLAN_ORDER = ["free", "pro", "premium", "enterprise"];

const FAQS = [
  {
    question: "Can I change plans later?",
    answer:
      "Yes. You can upgrade or change your plan anytime from the pricing or subscription page.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Refunds depend on your project policy. You can define this in your billing terms.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. You can cancel your subscription anytime from the subscription page.",
  },
  {
    question: "Do premium templates improve ATS scores?",
    answer:
      "Premium templates can improve formatting and readability, but ATS score also depends on your resume content and keywords.",
  },
];

const normalizeText = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase();

const getCanonicalPlanKey = (plan = {}) => {
  const searchableValue = [
    plan.name,
    plan.title,
    plan.slug,
    plan.plan,
    plan.planName,
    plan.code,
    plan.key,
    plan.id,
  ]
    .filter(Boolean)
    .map(normalizeText)
    .join(" ");

  return (
    PLAN_ORDER.find((planKey) =>
      searchableValue.includes(planKey)
    ) || null
  );
};

const toPriceNumber = (value) => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value === "string") {
    const normalizedValue = value.replace(/[^0-9.-]/g, "");

    if (!normalizedValue) return null;

    const parsedValue = Number(normalizedValue);
    return Number.isFinite(parsedValue) ? parsedValue : null;
  }

  if (value && typeof value === "object") {
    return toPriceNumber(
      value.amount ??
        value.value ??
        value.price ??
        value.inr ??
        value.INR
    );
  }

  return null;
};

const getRecordPriceCandidates = (plan, billingCycle) => {
  const isMonthly = billingCycle === "monthly";
  const normalizedBillingCycle = normalizeText(
    plan.billingCycle || plan.interval || plan.cycle
  );

  return [
    isMonthly ? plan.monthlyPrice : plan.yearlyPrice,
    isMonthly ? plan.priceMonthly : plan.priceYearly,
    isMonthly ? plan.monthly : plan.yearly,
    !isMonthly ? plan.annualPrice : null,
    !isMonthly ? plan.annual : null,
    plan.price?.[billingCycle],
    plan.prices?.[billingCycle],
    plan.pricing?.[billingCycle],
    plan.amounts?.[billingCycle],
    plan.billing?.[billingCycle],
    normalizedBillingCycle === billingCycle ? plan.price : null,
    normalizedBillingCycle === billingCycle ? plan.amount : null,
    normalizedBillingCycle === billingCycle ? plan.planPrice : null,
  ];
};

const resolvePlanPrice = ({
  records,
  billingCycle,
  fallbackPrice,
  isFree,
}) => {
  const values = records
    .flatMap((record) =>
      getRecordPriceCandidates(record, billingCycle)
    )
    .map(toPriceNumber)
    .filter((value) => value !== null);

  if (isFree) {
    return values.find((value) => value >= 0) ?? 0;
  }

  // A paid plan should never display 0 when another valid price or fallback exists.
  return values.find((value) => value > 0) ?? fallbackPrice;
};

const getRawPlanIdentifier = (plan = {}) =>
  plan.planId ||
  plan._id ||
  plan.id ||
  plan.slug ||
  plan.plan ||
  plan.code ||
  null;

const findBillingRecord = (records, billingCycle) =>
  records.find(
    (record) =>
      normalizeText(
        record.billingCycle || record.interval || record.cycle
      ) === billingCycle
  ) || records[0];

const buildPricingPlans = (apiPlans = []) => {
  const sourcePlans = Array.isArray(apiPlans) ? apiPlans : [];

  return fallbackPlans.map((fallbackPlan) => {
    const matchingPlans = sourcePlans.filter(
      (plan) => getCanonicalPlanKey(plan) === fallbackPlan.id
    );

    if (matchingPlans.length === 0) {
      return {
        ...fallbackPlan,
        checkoutPlanId: fallbackPlan.id,
        checkoutPlanIds: {
          monthly: fallbackPlan.id,
          yearly: fallbackPlan.id,
        },
      };
    }

    const basePlan = matchingPlans.reduce(
      (mergedPlan, plan) => ({
        ...mergedPlan,
        ...plan,
      }),
      {}
    );

    const monthlyRecord = findBillingRecord(
      matchingPlans,
      "monthly"
    );
    const yearlyRecord = findBillingRecord(
      matchingPlans,
      "yearly"
    );

    const monthlyCheckoutId =
      getRawPlanIdentifier(monthlyRecord) || fallbackPlan.id;
    const yearlyCheckoutId =
      getRawPlanIdentifier(yearlyRecord) ||
      monthlyCheckoutId ||
      fallbackPlan.id;

    return {
      ...basePlan,
      id: fallbackPlan.id,
      canonicalId: fallbackPlan.id,
      name: basePlan.name || basePlan.title || fallbackPlan.name,
      slug: basePlan.slug || fallbackPlan.id,
      icon: fallbackPlan.icon,
      checkoutPlanId:
        getRawPlanIdentifier(basePlan) || fallbackPlan.id,
      checkoutPlanIds: {
        monthly: monthlyCheckoutId,
        yearly: yearlyCheckoutId,
      },
      price: {
        monthly: resolvePlanPrice({
          records: matchingPlans,
          billingCycle: "monthly",
          fallbackPrice: fallbackPlan.price.monthly,
          isFree: fallbackPlan.id === "free",
        }),
        yearly: resolvePlanPrice({
          records: matchingPlans,
          billingCycle: "yearly",
          fallbackPrice: fallbackPlan.price.yearly,
          isFree: fallbackPlan.id === "free",
        }),
      },
      description:
        basePlan.description || fallbackPlan.description,
      features:
        Array.isArray(basePlan.features) &&
        basePlan.features.length > 0
          ? basePlan.features
          : fallbackPlan.features,
      buttonText:
        fallbackPlan.id === "free"
          ? "Current Plan"
          : basePlan.buttonText || fallbackPlan.buttonText,
    };
  });
};

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );

    if (existingScript) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src =
      "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

const PricingCheckoutPage = () => {
  const navigate = useNavigate();

  const [billingCycle, setBillingCycle] = useState("monthly");
  const [loading, setLoading] = useState(true);
  const [loadingPlanId, setLoadingPlanId] = useState(null);
  const [plans, setPlans] = useState(
    buildPricingPlans(fallbackPlans)
  );
  const [currentPlan, setCurrentPlan] = useState("free");

  useEffect(() => {
    fetchPricingData();
  }, []);

  const fetchPricingData = async () => {
    try {
      setLoading(true);

      const [plansResponse, subscriptionResponse] =
        await Promise.allSettled([
          paymentService.getPlans(),
          subscriptionService.getCurrentSubscription(),
        ]);

      if (plansResponse.status === "fulfilled") {
        const plansData =
          plansResponse.value?.data?.data?.plans ||
          plansResponse.value?.data?.plans ||
          plansResponse.value?.data ||
          plansResponse.value?.plans ||
          plansResponse.value;

        setPlans(buildPricingPlans(plansData));
      } else {
        setPlans(buildPricingPlans(fallbackPlans));
      }

      if (subscriptionResponse.status === "fulfilled") {
        const subscriptionData =
          subscriptionResponse.value?.data?.data?.subscription ||
          subscriptionResponse.value?.data?.subscription ||
          subscriptionResponse.value?.data ||
          subscriptionResponse.value?.subscription ||
          subscriptionResponse.value;

        const activePlan =
          subscriptionData?.plan?.id ||
          subscriptionData?.plan?._id ||
          subscriptionData?.plan?.slug ||
          subscriptionData?.plan?.name ||
          subscriptionData?.plan ||
          subscriptionData?.planName ||
          "free";

        setCurrentPlan(normalizeText(activePlan));
      }
    } catch (error) {
      console.error("Pricing data fetch failed:", error);
      setPlans(buildPricingPlans(fallbackPlans));
    } finally {
      setLoading(false);
    }
  };

  const getPlanIdentifier = (plan, cycle = billingCycle) =>
    plan.checkoutPlanIds?.[cycle] ||
    plan.checkoutPlanId ||
    plan.planId ||
    plan._id ||
    plan.id ||
    plan.slug ||
    plan.plan;

  const isCurrentPlan = (plan) => {
    const aliases = [
      plan.id,
      plan.canonicalId,
      plan.name,
      plan.slug,
      plan.planId,
      plan._id,
      plan.checkoutPlanId,
      plan.checkoutPlanIds?.monthly,
      plan.checkoutPlanIds?.yearly,
    ]
      .filter(Boolean)
      .map(normalizeText);

    return aliases.includes(currentPlan);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount || 0));
  };

  const getCheckoutPayload = (plan) => ({
    planId: getPlanIdentifier(plan),
    billingCycle,
  });

  const getCheckoutData = (response) => {
    const data =
      response?.data?.data || response?.data || response;

    return {
      root: data,
      checkout: data?.checkout || response?.checkout || data,
      order:
        data?.order ||
        data?.checkout?.order ||
        data?.razorpayOrder ||
        null,
    };
  };

  const handleSubscribe = async (plan) => {
    const planId = getPlanIdentifier(plan);
    const loadingKey = `${plan.id}-${billingCycle}`;

    if (!planId || loadingPlanId) return;

    if (plan.id === "free") return;

    try {
      setLoadingPlanId(loadingKey);

      const razorpayLoaded = await loadRazorpayScript();

      if (!razorpayLoaded) {
        throw new Error(
          "Razorpay SDK failed to load. Please check your internet connection."
        );
      }

      const checkoutResponse =
        await paymentService.createCheckout(
          getCheckoutPayload(plan)
        );

      const { root, checkout, order } =
        getCheckoutData(checkoutResponse);

      const razorpayOrder = order || checkout;

      const orderId =
        razorpayOrder?.id ||
        checkout?.id ||
        checkout?.orderId ||
        checkout?.order_id;

      const amount =
        razorpayOrder?.amount || checkout?.amount;

      const currency =
        razorpayOrder?.currency ||
        checkout?.currency ||
        "INR";

      const paymentMongoId =
        root?.payment?._id ||
        checkout?.paymentMongoId ||
        checkout?.paymentIdMongo;

      const razorpayKey =
        checkout?.key ||
        checkout?.keyId ||
        checkout?.razorpayKey ||
        root?.key ||
        root?.keyId ||
        root?.razorpayKey ||
        import.meta.env.VITE_RAZORPAY_KEY_ID;

      if (!razorpayKey) {
        throw new Error(
          "Razorpay key is missing. Add VITE_RAZORPAY_KEY_ID in frontend .env."
        );
      }

      if (!orderId) {
        throw new Error(
          "Razorpay order id is missing from checkout response."
        );
      }

      const options = {
        key: razorpayKey,
        amount,
        currency,
        name: "AI Resume Builder",
        description: `${plan.name} ${billingCycle} subscription`,
        order_id: orderId,

        handler: async (razorpayResponse) => {
          try {
            await paymentService.verifyPayment({
              planId,
              billingCycle,
              razorpay_order_id:
                razorpayResponse.razorpay_order_id,
              razorpay_payment_id:
                razorpayResponse.razorpay_payment_id,
              razorpay_signature:
                razorpayResponse.razorpay_signature,
              paymentMongoId,
            });

            await fetchPricingData();
            navigate("/dashboard/subscription");
          } catch (error) {
            console.error(
              "Payment verification failed:",
              error
            );
          }
        },

        theme: {
          color: "#2563eb",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        console.error(
          "Razorpay payment failed:",
          response.error
        );
      });

      razorpay.open();
    } catch (error) {
      console.error("Payment checkout failed:", error);
    } finally {
      setLoadingPlanId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-4 sm:px-6">
      <div className="space-y-3 text-center">
        <h1 className="bg-gradient-to-r from-slate-950 via-slate-700 to-slate-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent dark:from-slate-50 dark:via-slate-200 dark:to-slate-400">
          Pricing Plans
        </h1>

        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Choose the right plan, complete payment with Razorpay, and unlock premium resume tools.
        </p>
      </div>

      <div className="flex justify-center">
        <div className="flex rounded-full border border-slate-200 bg-slate-100/80 p-1.5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
          <button
            type="button"
            onClick={() => setBillingCycle("monthly")}
            className={`rounded-full px-6 py-2 text-xs font-semibold transition-all duration-200 ${
              billingCycle === "monthly"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50"
            }`}
          >
            Monthly
          </button>

          <button
            type="button"
            onClick={() => setBillingCycle("yearly")}
            className={`flex items-center gap-2 rounded-full px-6 py-2 text-xs font-semibold transition-all duration-200 ${
              billingCycle === "yearly"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-slate-600 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50"
            }`}
          >
            Yearly
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase transition-colors ${
                billingCycle === "yearly"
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
          const current = isCurrentPlan(plan);
          const isPremiumTarget = plan.id === "premium";
          const isEnterpriseTarget = plan.id === "enterprise";
          const loadingKey = `${plan.id}-${billingCycle}`;
          const isLoading = loadingPlanId === loadingKey;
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

                <ul className="mb-8 space-y-3.5">
                  {(plan.features || []).map((feature) => (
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

              <Button
                className="w-full font-medium"
                variant={
                  current
                    ? "secondary"
                    : isPremiumTarget || isEnterpriseTarget
                      ? "default"
                      : "outline"
                }
                disabled={current || isLoading}
                onClick={() => handleSubscribe(plan)}
              >
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}

                {current
                  ? "Current Plan"
                  : plan.buttonText || `Upgrade to ${plan.name}`}
              </Button>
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

export default PricingCheckoutPage;
