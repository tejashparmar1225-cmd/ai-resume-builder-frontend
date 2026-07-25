
import { useEffect, useState } from "react";
import { 
  Users, 
  CreditCard, 
  FileText, 
  Sparkles, 
  TrendingUp, 
  AlertCircle,
  RefreshCw,
  ArrowUpRight,
  ShieldCheck
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import PageLoader from "@/components/loaders/PageLoader";
import adminApi from "@/api/admin.api";

// Declarative status color tokens map matrix for responsive styling profiles
const USER_STATUS_MAP = {
  active: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  inactive: "border-slate-500/20 bg-slate-500/10 text-slate-600 dark:text-slate-400",
  suspended: "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

const PAYMENT_STATUS_MAP = {
  paid: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  pending: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  failed: "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400",
  cancelled: "border-slate-500/20 bg-slate-500/10 text-slate-600 dark:text-slate-400",
  refunded: "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400",
};

const PLAN_BADGE_MAP = {
  free: "border-slate-200 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
  pro: "border-primary/20 bg-primary/10 text-primary dark:text-primary-400",
  premium: "border-yellow-500/20 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  enterprise: "border-purple-500/20 bg-purple-500/10 text-purple-600 dark:text-purple-400",
};

const AdminDashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const normalizeDashboardPayload = (response) => {
  const payload =
    response?.data?.data ||
    response?.data?.dashboard ||
    response?.data ||
    response?.dashboard ||
    response;

  return payload?.dashboard || payload;
};

  const fetchDashboardData = async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      else setIsRefreshing(true);

      const response = await adminApi.getAdminDashboard();
      const payload = normalizeDashboardPayload(response);

      //console.log("Admin dashboard payload:", payload);

      setDashboard(payload);
    } catch (error) {
      console.error("Failed to load admin dashboard:", error);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  if (loading) {
    return <PageLoader message="Loading admin dashboard..." />;
  }

  // Safe fallback pipeline extraction patterns
  const quickStats = dashboard?.quickStats || {};
  const totals = dashboard?.totals || {};
  const currentPeriod = dashboard?.currentPeriod || {};
  const statsData = dashboard?.stats || {};
  const overview = {
    activeSubscriptions:
      dashboard?.overview?.activeSubscriptions ??
      dashboard?.totals?.activeSubscriptions ??
      dashboard?.quickStats?.activeSubscriptions ??
      0,

    jobMatches:
      dashboard?.overview?.jobMatches ??
      dashboard?.totals?.jobMatches ??
      dashboard?.totals?.jobs ??
      dashboard?.quickStats?.jobs ??
      0,

    conversionRate:
      dashboard?.overview?.conversionRate ??
      dashboard?.growth?.revenue ??
      0,
  };

  const pickArray = (...values) => {
    return values.find((value) => Array.isArray(value)) || [];
  };

  const recentUsers = pickArray(
    dashboard?.recentUsers,
    dashboard?.latestUsers,
    dashboard?.users,
    dashboard?.users?.recentUsers,
    dashboard?.users?.recent,
    dashboard?.data?.recentUsers,
    dashboard?.dashboard?.recentUsers
  );

  const recentPayments = pickArray(
    dashboard?.recentPayments,
    dashboard?.latestPayments,
    dashboard?.payments,
    dashboard?.payments?.recentPayments,
    dashboard?.payments?.recent,
    dashboard?.data?.recentPayments,
    dashboard?.dashboard?.recentPayments
  );
  const systemAlerts = dashboard?.systemAlerts || [];

  const getNumberValue = (...values) => {
    const matched = values.find(
      (item) => typeof item === "number" && !Number.isNaN(item)
    );
    return matched ?? 0;
  };

  // Structured metrics processing profile
  const processedStats = {
    totalUsers: getNumberValue(
      quickStats?.totalUsers, quickStats?.users, quickStats?.userCount, quickStats?.usersCount,
      totals?.totalUsers, totals?.users, totals?.userCount, statsData?.totalUsers
    ),
    totalResumes: getNumberValue(
      quickStats?.totalResumes, quickStats?.resumes, quickStats?.resumeCount, quickStats?.resumesCount,
      totals?.totalResumes, totals?.resumes, totals?.resumeCount, statsData?.totalResumes
    ),
    totalPayments: getNumberValue(
      quickStats?.totalPayments, quickStats?.totalRevenue, quickStats?.payments, quickStats?.revenue,
      totals?.totalPayments, totals?.totalRevenue, totals?.payments, totals?.revenue, statsData?.totalPayments
    ),
    aiRequests: getNumberValue(
      quickStats?.aiRequests, quickStats?.totalAIRequests, quickStats?.totalAiRequests, quickStats?.aiUsage,
      totals?.aiRequests, totals?.totalAIRequests, totals?.totalAiRequests, totals?.aiUsage, statsData?.aiRequests
    ),
  };

  // Localized number/currency normalization configurations (Indian Rupee Schema standard)
  const formatUIValue = (num) => new Intl.NumberFormat("en-IN").format(num);
  const formatUICurrency = (num) => 
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(num);


const getUserPlan = (user) => {
  return (
    user?.plan ||
    user?.subscriptionPlan ||
    user?.subscription?.plan ||
    user?.subscription?.name ||
    "free"
  );
};

const getUserStatus = (user) => {
  return (
    user?.status ||
    user?.accountStatus ||
    (user?.isEmailVerified ? "active" : "inactive")
  );
};

const getPaymentPlan = (payment) => {
  return (
    payment?.plan ||
    payment?.planName ||
    payment?.subscriptionPlan ||
    payment?.subscription?.plan ||
    payment?.metadata?.plan ||
    "pro"
  );
};

const getPaymentStatus = (payment) => {
  return (
    payment?.status ||
    payment?.paymentStatus ||
    payment?.razorpayStatus ||
    "pending"
  );
};

const getPaymentUserName = (payment) => {
  return (
    payment?.user?.name ||
    payment?.user?.fullName ||
    payment?.user?.email ||
    payment?.userName ||
    payment?.email ||
    "Unknown User"
  );
};

const getPaymentAmount = (payment) => {
  return (
    payment?.totalAmount ||
    payment?.amount ||
    payment?.price ||
    payment?.finalAmount ||
    payment?.amountPaid ||
    0
  );
};

  return (
    <div className="space-y-6 p-1 animate-fade-in">
      
      {/* Upper Control Console Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 dark:border-slate-900 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            Overview of users, resumes, payments, AI usage, and recent platform activity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchDashboardData(true)}
          disabled={isRefreshing}
          className="inline-flex self-start sm:self-center h-9 items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 text-xs font-bold text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-900 transition-all active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-primary" : ""}`} />
          <span>{isRefreshing ? "Synchronizing..." : "Refresh Logs"}</span>
        </button>
      </div>

      {/* KPI Core Metric Analytics Dashboard Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Users",
            val: formatUIValue(processedStats.totalUsers),
            icon: Users,
            desc: "Registered accounts",
          },
          {
            label: "Total Resumes",
            val: formatUIValue(processedStats.totalResumes),
            icon: FileText,
            desc: "Created resumes",
          },
          {
            label: "Total Revenue",
            val: formatUICurrency(processedStats.totalPayments),
            icon: CreditCard,
            desc: "Successful payments",
          },
          {
            label: "AI Requests",
            val: formatUIValue(processedStats.aiRequests),
            icon: Sparkles,
            desc: "AI tool usage",
          },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <Card key={idx} className="p-5 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group">
              <div className="flex items-start justify-between">
                <div className="space-y-2 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 truncate">
                    {kpi.label}
                  </p>
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 font-mono truncate">
                    {kpi.val}
                  </h2>
                  <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 truncate">
                    {kpi.desc}
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all flex-shrink-0">
                  <Icon className="h-5 w-5 text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Overview and alerts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Platform overview */}
        <Card className="flex flex-col justify-between border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 lg:col-span-2">
          <div>
            <div className="mb-4 flex items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-900">
              <TrendingUp className="h-4 w-4 text-primary" />

              <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Platform Overview
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Active Users",
                  value: formatUIValue(totals?.activeUsers ?? totals?.users ?? 0),
                },
                {
                  title: "Jobs Posted",
                  value: formatUIValue(totals?.jobs ?? quickStats?.jobs ?? 0),
                },
                {
                  title: "Current Revenue",
                  value: formatUICurrency(currentPeriod?.revenue ?? quickStats?.revenue ?? 0),
                },
              ].map((box) => (
                <div
                  key={box.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition-all hover:bg-slate-50 dark:border-slate-800/60 dark:bg-slate-900/30 dark:hover:bg-slate-900/50"
                >
                  <p className="truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {box.title}
                  </p>

                  <h3 className="mt-2 truncate font-mono text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                    {box.value}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 hidden items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400 dark:border-slate-900 sm:flex">
            <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              No critical alerts right now.
            </span>
          </div>
        </Card>

        {/* System alerts */}
        <Card className="flex flex-col border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="mb-4 flex flex-shrink-0 items-center gap-2.5 border-b border-slate-100 pb-3 dark:border-slate-900">
            <AlertCircle className="h-4 w-4 text-amber-500" />

            <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              System Alerts
            </h2>
          </div>

          <div className="max-h-[148px] flex-1 space-y-3 overflow-y-auto pr-1 scrollbar-thin">
            {Array.isArray(systemAlerts) && systemAlerts.length > 0 ? (
              systemAlerts.map((alert, index) => (
                <div
                  key={alert?._id || index}
                  className="rounded-xl border border-rose-500/10 bg-rose-500/[0.02] p-3.5 transition-all hover:bg-rose-500/[0.04] dark:border-rose-500/20"
                >
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {alert?.title || "Alert"}
                  </p>

                  <p className="mt-1 text-[11px] leading-normal text-slate-500 dark:text-slate-400">
                    {alert?.message || "No additional details available."}
                  </p>
                </div>
              ))
            ) : (
              <div className="flex h-full flex-col items-center justify-center space-y-1 py-6 text-center text-slate-400 dark:text-slate-500">
                <p className="text-xs font-bold">
                  No Alerts
                </p>

                <p className="text-[10px]">
                  Everything looks normal right now.
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Relational Real-Time Ledger Data Tables Viewports */}
      <div className="grid gap-6 xl:grid-cols-2">
        
        {/* Recent Identity Allocations Log Table */}
        <Card className="p-6 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-4 mb-4">
            <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
               Recent Users
            </h2>
            <Badge variant="outline" className="text-[10px] font-bold px-2 py-0.5 rounded-md border-slate-200 dark:border-slate-800">
              Latest Users
            </Badge>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-900">
                  <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Name</TableHead>
                  <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Email</TableHead>
                  <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Plan</TableHead>
                  <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentUsers.length > 0 ? (
                  recentUsers.map((user) => (
                    <TableRow key={user._id} className="border-slate-100 dark:border-slate-900/60 hover:bg-slate-50/50 dark:hover:bg-slate-900/40 group">
                      <TableCell className="text-xs font-bold text-slate-700 dark:text-slate-300 max-w-[120px] truncate">
                        {user.name || user.fullName || "Unknown User"}
                      </TableCell>
                      <TableCell className="text-xs font-medium text-slate-500 dark:text-slate-400 max-w-[160px] truncate font-mono">
                        {user.email || "No email"}
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md shadow-none ${PLAN_BADGE_MAP[getUserPlan(user)?.toLowerCase()] || PLAN_BADGE_MAP.free}`}>
                          {getUserPlan(user)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md shadow-none ${USER_STATUS_MAP[getUserStatus(user)?.toLowerCase()] || USER_STATUS_MAP.active}`}>
                          {getUserStatus(user)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
                      No recent users found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Microtransaction Financial Audit Control Table */}
        <Card className="p-6 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-4 mb-4">
            <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Recent Payments
            </h2>
            <Badge variant="outline" className="text-[10px] font-bold px-2 py-0.5 rounded-md border-slate-200 dark:border-slate-800">
              Latest Payments
            </Badge>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-900">
                  <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">User</TableHead>
                  <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Amount</TableHead>
                  <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Plan</TableHead>
                  <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPayments.length > 0 ? (
                  recentPayments.map((payment) => (
                    <TableRow key={payment._id} className="border-slate-100 dark:border-slate-900/60 hover:bg-slate-50/50 dark:hover:bg-slate-900/40 group">
                      <TableCell className="text-xs font-bold text-slate-700 dark:text-slate-300 max-w-[120px] truncate">
                        {getPaymentUserName(payment)}
                      </TableCell>
                      <TableCell className="text-xs font-bold text-slate-900 dark:text-slate-50 font-mono">
                        {formatUICurrency(getPaymentAmount(payment))}
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md shadow-none ${PLAN_BADGE_MAP[getPaymentPlan(payment)?.toLowerCase()] || PLAN_BADGE_MAP.pro}`}>
                          {getPaymentPlan(payment)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md shadow-none ${PAYMENT_STATUS_MAP[getPaymentStatus(payment)?.toLowerCase()] || PAYMENT_STATUS_MAP.pending}`}>
                          {getPaymentStatus(payment)}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
                      No recent payments found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>

      </div>
    </div>
  );
};

export default AdminDashboardPage; 



