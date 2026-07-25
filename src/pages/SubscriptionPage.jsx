// src/pages/SubscriptionPage.jsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Crown,
  CreditCard,
  Calendar,
  BarChart3,
  Download,
  ArrowUpCircle,
  AlertTriangle,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageLoader from "@/components/loaders/PageLoader";
import subscriptionService from "@/services/subscription.service";
import paymentService from "@/services/payment.service";
import { downloadFile } from "@/utils/helpers";

const SubscriptionPage = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({
    cancel: false,
  });

  const [subscription, setSubscription] = useState(null);
  const [billingHistory, setBillingHistory] = useState([]);

  useEffect(() => {
    fetchSubscription();
  }, []);

  const getApiData = (response) => {
    return (
      response?.data?.data ||
      response?.data ||
      response
    );
  };

  const fetchSubscription = async () => {
    try {
      setLoading(true);

      const [
        subscriptionResponse,
        billingResponse,
      ] = await Promise.allSettled([
        subscriptionService.getCurrentSubscription(),
        subscriptionService.getSubscriptionHistory({
          limit: 10,
        }),
      ]);

      if (subscriptionResponse.status === "fulfilled") {
        const data = getApiData(
          subscriptionResponse.value
        );

        const subscriptionData =
          data?.subscription ||
          data ||
          null;

        setSubscription({
          ...subscriptionData,
          usage: {
            ...(subscriptionData?.usage || {}),
            ...(data?.usage || {}),
          },
          limits: {
            ...(subscriptionData?.limits || {}),
            ...(data?.usage?.limits || {}),
          },
          remaining: {
            ...(subscriptionData?.remaining || {}),
            ...(data?.usage?.remaining || {}),
          },
        });


      }

      if (billingResponse.status === "fulfilled") {
        const data = getApiData(
          billingResponse.value
        );

        const payments =
          data?.payments ||
          data?.billingHistory ||
          data?.invoices ||
          [];

        setBillingHistory(
          Array.isArray(payments) ? payments : []
        );
      }
    } catch (error) {
      console.error(
        "Failed to load subscription:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (actionLoading.cancel) return;

    const confirmed = window.confirm(
      "Are you sure you want to cancel your subscription?"
    );

    if (!confirmed) return;

    try {
      setActionLoading((prev) => ({
        ...prev,
        cancel: true,
      }));

      await subscriptionService.cancelSubscription({
        reason: "Cancelled by user",
        cancelAtPeriodEnd: true,
      });

      await fetchSubscription();
    } catch (error) {
      console.error(
        "Subscription cancellation failed:",
        error
      );
    } finally {
      setActionLoading((prev) => ({
        ...prev,
        cancel: false,
      }));
    }
  };

  if (loading) {
    return <PageLoader />;
  }

  const planName =
    subscription?.planName ||
    subscription?.plan?.name ||
    subscription?.plan ||
    "Free";

  const normalizedPlanName =
    String(planName).toLowerCase();

  const status =
    subscription?.status ||
    "inactive";

  const renewalDate =
    subscription?.renewalDate ||
    subscription?.currentPeriodEnd ||
    subscription?.expiresAt ||
    subscription?.endDate ||
    "N/A";

  const usedCredits =
    subscription?.usage?.aiCreditsUsed ??
    subscription?.usage?.used ??
    subscription?.usedCredits ??
    0;

  const limitCredits =
    subscription?.limits?.aiCredits ??
    subscription?.usage?.limit ??
    subscription?.totalCredits ??
    0;

  const usagePercentage =
    limitCredits > 0
      ? Math.min(
          100,
          Math.round(
            (usedCredits / limitCredits) * 100
          )
        )
      : 0;

  const lastPayment =
    subscription?.latestPayment ||
    subscription?.lastPayment ||
    subscription?.payment ||
    billingHistory?.[0] ||
    null;

  const invoices =
    billingHistory?.length
      ? billingHistory
      : subscription?.invoices ||
        subscription?.billingHistory ||
        subscription?.payments ||
        [];

  const getProgressBarColor = (percentage) => {
    if (percentage >= 90) return "bg-destructive";
    if (percentage >= 70) return "bg-amber-500";
    return "bg-primary";
  };

  const formatDate = (date) => {
    if (!date || date === "N/A") return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount || 0));
  };

  const getPaymentAmount = (payment) => {
    return (
      payment?.totalAmount ||
      payment?.amount ||
      payment?.price ||
      0
    );
  };

  const getInvoiceId = (invoice) => {
  return (
    invoice?.invoice?.invoiceNumber ||
    invoice?.invoiceNumber ||
    invoice?.invoiceId ||
    ""
  );
};

  const handleDownloadInvoice = async (invoice) => {
    const invoiceUrl = getInvoiceUrl(invoice);
    const invoiceId = getInvoiceId(invoice);

    if (invoiceUrl) {
      window.open(invoiceUrl, "_blank");
      return;
    }

    if (!invoiceId) {
      console.error("Invoice number is missing");
      return;
    }

    try {
      const blob =
        await paymentService.downloadInvoice(invoiceId);

      downloadFile(
        blob,
        `invoice-${invoiceId}.pdf`
      );
    } catch (error) {
      console.error(
        "Invoice download failed:",
        error
      );
    }
  };


  const getInvoiceUrl = (invoice) => {
    return (
      invoice?.invoice?.invoiceUrl ||
      invoice?.url ||
      invoice?.invoiceUrl ||
      invoice?.pdfUrl ||
      invoice?.receiptUrl
    );
  };

  const getPaymentMethod = (payment) => {
    return (
      payment?.paymentMethod ||
      payment?.method ||
      payment?.gateway ||
      "Razorpay"
    );
  };

  const getPaymentId = (payment) => {
    return (
      payment?.razorpayPaymentId ||
      payment?.paymentId ||
      payment?.gatewayDetails?.paymentId ||
      payment?.transactionId ||
      ""
    );
  };

  const getOrderId = (payment) => {
    return (
      payment?.razorpayOrderId ||
      payment?.orderId ||
      payment?.gatewayDetails?.orderId ||
      ""
    );
  };

  const canCancel =
    normalizedPlanName !== "free" &&
    status === "active" &&
    !subscription?.cancelAtPeriodEnd;

  return (
    <div className="space-y-6 max-w-5xl mx-auto p-4 sm:p-6 animate-in fade-in duration-200">
      {actionLoading.cancel && (
        <div className="fixed inset-0 bg-background/40 backdrop-blur-sm z-50 flex items-center justify-center pointer-events-auto">
          <Card className="p-4 flex items-center gap-3 shadow-lg border-primary/20">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <span className="text-sm font-medium">
              Updating subscription...
            </span>
          </Card>
        </div>
      )}

      <div className="border-b pb-5 border-muted/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Subscription
          </h1>

          <p className="text-sm text-muted-foreground mt-1.5">
            Manage your plan, AI usage, Razorpay payment details, and billing history.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={fetchSubscription}
          className="self-start sm:self-auto h-9 text-xs"
        >
          <RefreshCw className="h-3.5 w-3.5 mr-2" />
          Refresh
        </Button>
      </div>

      {usagePercentage >= 90 && (
        <Card className="p-4 border-destructive/40 bg-destructive/5 text-destructive animate-in slide-in-from-top duration-300">
          <div className="flex gap-3 items-start">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />

            <div>
              <h4 className="font-bold text-sm tracking-wide">
                Credit Limit Almost Reached
              </h4>

              <p className="text-xs opacity-90 mt-1 leading-relaxed">
                You have used {usagePercentage}% of your available AI credits.
                Upgrade your plan to continue using premium features smoothly.
              </p>
            </div>
          </div>
        </Card>
      )}

      {subscription?.cancelAtPeriodEnd && (
        <Card className="p-4 border-amber-500/40 bg-amber-500/5 text-amber-700">
          <div className="flex gap-3 items-start">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />

            <div>
              <h4 className="font-bold text-sm tracking-wide">
                Subscription Cancellation Scheduled
              </h4>

              <p className="text-xs mt-1 leading-relaxed">
                Your subscription will remain active until{" "}
                {formatDate(renewalDate)} and then move to the free plan.
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6 bg-card border-muted/80 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 h-24 w-24 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-bl-full pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-md bg-yellow-500/10">
                    <Crown className="h-5 w-5 text-yellow-500" />
                  </div>

                  <h2 className="text-xl font-bold capitalize tracking-tight">
                    {planName} Tier
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm pt-1">
                  <p className="text-muted-foreground">
                    Status:{" "}
                    <span
                      className={`font-semibold capitalize px-2 py-0.5 rounded-full text-xs ${
                        status === "active"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {status}
                    </span>
                  </p>

                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />

                    <span>
                      Renews:{" "}
                      <strong className="text-foreground/90 font-medium">
                        {formatDate(renewalDate)}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex sm:flex-col lg:flex-row gap-2 sm:w-full lg:w-auto sm:justify-end">
                <Button
                  onClick={() => navigate("/dashboard/pricing")}
                  className="flex-1 lg:flex-none text-xs font-semibold h-9"
                >
                  <ArrowUpCircle className="h-3.5 w-3.5 mr-2" />
                  Change Tier
                </Button>

                {canCancel && (
                  <Button
                    variant="destructive"
                    onClick={handleCancelSubscription}
                    disabled={actionLoading.cancel}
                    className="flex-1 lg:flex-none text-xs font-semibold h-9 opacity-90 hover:opacity-100"
                  >
                    Cancel Plan
                  </Button>
                )}
              </div>
            </div>
          </Card>

          <Card className="space-y-4 p-6 border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center gap-2.5 border-b pb-3 border-muted/40">
              <BarChart3 className="h-4 w-4 text-muted-foreground" />

              <h3 className="font-bold text-base text-foreground tracking-tight">
                AI Usage
              </h3>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-muted-foreground text-xs font-semibold uppercase tracking-wider">
                  AI Credits
                </span>

                <span className="text-foreground font-mono text-xs">
                  {usedCredits.toLocaleString()} /{" "}
                  {limitCredits.toLocaleString()} used
                </span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-muted overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${getProgressBarColor(
                    usagePercentage
                  )}`}
                  style={{
                    width: `${usagePercentage}%`,
                  }}
                />
              </div>

              <p className="text-[11px] text-muted-foreground text-right italic pt-0.5">
                Credits reset according to your billing cycle.
              </p>
            </div>
          </Card>

          <Card className="p-6 border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <h3 className="font-bold text-base text-foreground tracking-tight mb-4">
              Subscription Insights
            </h3>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
              {[
                {
                  label: "Resumes Created",
                  value:
                    subscription?.usage?.resumesCreated,
                },
                {
                  label: "AI Credits Used",
                  value:
                    subscription?.usage?.aiCreditsUsed,
                },
                {
                  label: "Job Matches Used",
                  value:
                    subscription?.usage?.jobMatchesUsed,
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/90">
                  <p
                    className="text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">
                    {item.label}
                  </p>

                  <h4
                    className="mt-2 font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    {item.value !== undefined
                      ? item.value.toLocaleString()
                      : 0}
                  </h4>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="space-y-4 p-6 border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center gap-2.5 border-b pb-3 border-muted/40">
              <CreditCard className="h-4 w-4 text-muted-foreground" />

              <h3 className="font-bold text-base text-foreground tracking-tight">
                Razorpay Payment
              </h3>
            </div>

            {lastPayment ? (
              <div
                className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700  dark:bg-slate-900/90">
                <p
                  className="text-sm font-semibold capitalize text-slate-900 dark:text-slate-50">
                  Paid via {getPaymentMethod(lastPayment)}
                </p>

                {getPaymentId(lastPayment) && (
                  <p className="break-all text-xs text-slate-600 dark:text-slate-300">
                    Payment ID: {getPaymentId(lastPayment)}
                  </p>
                )}

                {getOrderId(lastPayment) && (
                  <p className="break-all text-xs text-slate-600 dark:text-slate-300">
                    Order ID: {getOrderId(lastPayment)}
                  </p>
                )}

                {lastPayment?.status && (
                  <p className="text-xs capitalize text-slate-600 dark:text-slate-300">
                    Status: {lastPayment.status}
                  </p>
                )}

                {(lastPayment?.paidAt || lastPayment?.createdAt) && (
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Date:{" "}
                    {formatDate(
                      lastPayment.paidAt ||
                      lastPayment.createdAt
                    )}
                  </p>
                )}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-xs text-muted-foreground">
                  No payment found yet. Upgrade a plan to activate your subscription.
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/pricing")}
                  className="mt-2 h-8 text-xs"
                >
                  View Plans
                </Button>
              </div>
            )}
          </Card>

          <Card className="p-6 bg-card border-muted/80 shadow-sm flex flex-col">
            <h3 className="font-bold text-base text-foreground tracking-tight mb-4">
              Billing History
            </h3>

            {invoices?.length ? (
              <div className="divide-y divide-muted/50 max-h-[290px] overflow-y-auto pr-1 scrollbar-thin">
                {invoices.map((invoice) => {
                  const invoiceUrl = getInvoiceUrl(invoice);

                  return (
                    <div
                      key={
                        invoice.id ||
                        invoice._id ||
                        invoice.invoice?.invoiceNumber
                      }
                      className="flex justify-between items-center py-3 first:pt-0 last:pb-0 group"
                    >
                      <div className="space-y-0.5">
                        <p className="font-mono text-sm font-bold text-foreground">
                          {formatAmount(
                            getPaymentAmount(invoice)
                          )}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {formatDate(
                            invoice.date ||
                              invoice.createdAt ||
                              invoice.paidAt
                          )}
                        </p>

                        {invoice.status && (
                          <p className="text-[11px] text-muted-foreground capitalize">
                            {invoice.status}
                          </p>
                        )}
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDownloadInvoice(invoice)}
                        disabled={!getInvoiceUrl(invoice) && !getInvoiceId(invoice)}
                        className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors"
                        title="Download Invoice"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 border border-dashed rounded-xl border-muted/60">
                <p className="text-xs text-muted-foreground">
                  No billing history found.
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;