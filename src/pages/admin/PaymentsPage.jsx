// src/pages/admin/PaymentsPage.jsx

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  CreditCard,
  Search,
  RefreshCcw,
  Download,
  IndianRupee,
  CheckCircle,
  Clock,
  XCircle,
  Calendar,
  Layers,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import PageLoader from "@/components/loaders/PageLoader";

import useDebounce from "@/hooks/useDebounce";
import usePagination from "@/hooks/usePagination";

import adminApi from "@/api/admin.api";
import { downloadFile } from "@/utils/helpers";

const STATUS_BADGE_MAP = {
  paid: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-none",
  success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-none",
  pending: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400 shadow-none",
  failed: "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400 shadow-none",
  cancelled: "border-slate-500/20 bg-slate-500/10 text-slate-600 dark:text-slate-400 shadow-none",
  refunded: "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400 shadow-none",
};

const PaymentsPage = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");

  const [totalPaymentsCount, setTotalPaymentsCount] = useState(0);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    fetchPaymentsData();
  }, []);

  const extractPaymentsResponse = (response) => {
    const payload =
      response?.data?.data ||
      response?.data ||
      response ||
      {};

    const paymentsList =
      payload?.payments ||
      payload?.data?.payments ||
      response?.payments ||
      [];

    const pagination =
      payload?.pagination ||
      payload?.data?.pagination ||
      response?.pagination ||
      {};

    const totalPayments =
      pagination?.totalPayments ??
      pagination?.totalItems ??
      pagination?.totalDocs ??
      pagination?.totalRecords ??
      pagination?.total ??
      paymentsList.length;

    return {
      payments: Array.isArray(paymentsList)
        ? paymentsList
        : [],
      totalPayments,
    };
  };

  const fetchPaymentsData = async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
      } else {
        setIsRefreshing(true);
      }

      const response = await adminApi.getPayments({
        page: 1,
        limit: 100,
      });

      const result = extractPaymentsResponse(response);

      setPayments(result.payments);
      setTotalPaymentsCount(result.totalPayments);
    } catch (error) {
      console.error("Failed to fetch payments:", error);
      setPayments([]);
      setTotalPaymentsCount(0);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const getPaymentAmount = (payment) => {
    return (
      payment?.totalAmount ||
      payment?.amount ||
      payment?.price ||
      0
    );
  };

  const getPaymentId = (payment) => {
    return (
      payment?.razorpayPaymentId ||
      payment?.paymentId ||
      payment?.gatewayDetails?.paymentId ||
      payment?.transactionId ||
      payment?._id ||
      "-"
    );
  };

  const getOrderId = (payment) => {
    return (
      payment?.razorpayOrderId ||
      payment?.orderId ||
      payment?.gatewayDetails?.orderId ||
      "-"
    );
  };

  const getCustomerName = (payment) => {
    return (
      payment?.user?.name ||
      payment?.userName ||
      payment?.customerName ||
      "Unknown User"
    );
  };

  const getCustomerEmail = (payment) => {
    return (
      payment?.user?.email ||
      payment?.email ||
      payment?.customerEmail ||
      "-"
    );
  };

  const getPaymentDate = (payment) => {
    return (
      payment?.paidAt ||
      payment?.createdAt ||
      payment?.updatedAt ||
      null
    );
  };

  const consolidatedMetrics = useMemo(() => {
    const safePayments = Array.isArray(payments)
      ? payments
      : [];

    let totalRevenue = 0;
    let successfulPayments = 0;
    let pendingPayments = 0;
    let failedPayments = 0;

    safePayments.forEach((payment) => {
      const normalizedStatus =
        payment?.status?.toLowerCase();

      if (
        normalizedStatus === "paid" ||
        normalizedStatus === "success"
      ) {
        totalRevenue += Number(getPaymentAmount(payment));
        successfulPayments += 1;
      } else if (normalizedStatus === "pending") {
        pendingPayments += 1;
      } else if (
        normalizedStatus === "failed" ||
        normalizedStatus === "cancelled"
      ) {
        failedPayments += 1;
      }
    });

    return {
      totalRevenue,
      successfulPayments,
      pendingPayments,
      failedPayments,
    };
  }, [payments]);

  const filteredPayments = useMemo(() => {
    const safePayments = Array.isArray(payments)
      ? payments
      : [];

    return safePayments.filter((payment) => {
      const userName = getCustomerName(payment);
      const userEmail = getCustomerEmail(payment);
      const paymentId = getPaymentId(payment);
      const orderId = getOrderId(payment);

      const searchText = [
        userName,
        userEmail,
        paymentId,
        orderId,
        payment?._id,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !debouncedSearch ||
        searchText.includes(
          debouncedSearch.toLowerCase()
        );

      const matchesStatus =
        statusFilter === "all" ||
        payment.status === statusFilter;

      const matchesPlan =
        planFilter === "all" ||
        payment.plan === planFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPlan
      );
    });
  }, [
    payments,
    debouncedSearch,
    statusFilter,
    planFilter,
  ]);

  const {
    paginatedData,
    currentPage,
    totalPages,
    totalItems,
    startItem,
    endItem,
    nextPage,
    previousPage,
    hasNextPage,
    hasPreviousPage,
  } = usePagination(filteredPayments, 10);

  const handleExportPayments = async () => {
    if (isExporting) return;

    try {
      setIsExporting(true);

      const blob = await adminApi.exportReport({
        type: "payments",
        format: "csv",
      });

      downloadFile(
        blob,
        `payments-${new Date()
          .toISOString()
          .split("T")[0]}.csv`
      );
    } catch (error) {
      console.error("Failed to export payments:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat("en-IN").format(
      Number(num || 0)
    );
  };

  const formatCurrency = (num) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(num || 0));
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "-";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return <PageLoader message="Loading payments..." />;
  }

  return (
    <div className="space-y-6 p-1 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-900 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Payments
          </h1>

          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            Monitor Razorpay payments, subscription plans, billing status, and revenue.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            onClick={() => fetchPaymentsData(true)}
            disabled={isRefreshing}
            className="h-9 text-xs font-bold px-3.5 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm active:scale-95 transition-all"
          >
            <RefreshCcw
              className={`mr-2 h-3.5 w-3.5 text-slate-500 ${
                isRefreshing
                  ? "animate-spin text-primary"
                  : ""
              }`}
            />
            Refresh
          </Button>

          <Button
            onClick={handleExportPayments}
            disabled={isExporting}
            className="h-9 text-xs font-bold px-3.5 shadow-sm active:scale-95 transition-all"
          >
            <Download className="mr-2 h-3.5 w-3.5" />
            {isExporting ? "Exporting..." : "Export CSV"}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Revenue",
            value: formatCurrency(
              consolidatedMetrics.totalRevenue
            ),
            icon: IndianRupee,
            text: "Successful payments",
          },
          {
            title: "Successful Payments",
            value: formatNumber(
              consolidatedMetrics.successfulPayments
            ),
            icon: CheckCircle,
            text: "Paid or success status",
          },
          {
            title: "Pending Payments",
            value: formatNumber(
              consolidatedMetrics.pendingPayments
            ),
            icon: Clock,
            text: "Awaiting completion",
          },
          {
            title: "Failed Payments",
            value: formatNumber(
              consolidatedMetrics.failedPayments
            ),
            icon: XCircle,
            text: "Failed or cancelled",
          },
        ].map((block) => {
          const IconComponent = block.icon;

          return (
            <Card
              key={block.title}
              className="p-5 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 truncate">
                    {block.title}
                  </p>

                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 font-mono truncate">
                    {block.value}
                  </h2>

                  <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 truncate">
                    {block.text}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all flex-shrink-0">
                  <IconComponent className="h-4 w-4 text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-4 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />

            <input
              type="text"
              placeholder="Search user, email, payment ID, order ID..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background pl-9 pr-4 text-xs font-medium tracking-wide text-slate-900 dark:text-slate-50 placeholder-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary transition-all shadow-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background px-3 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="success">Success</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
            <option value="refunded">Refunded</option>
          </select>

          <select
            value={planFilter}
            onChange={(event) =>
              setPlanFilter(event.target.value)
            }
            className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background px-3 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-none cursor-pointer"
          >
            <option value="all">All Plans</option>
            <option value="free">Free</option>
            <option value="pro">Pro</option>
            <option value="premium">Premium</option>
            <option value="enterprise">Enterprise</option>
          </select>
        </div>
      </Card>

      <Card className="p-6 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm overflow-hidden">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 dark:border-slate-900 pb-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" />

            <h2 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Payment Records
            </h2>
          </div>

          <Badge
            variant="outline"
            className="text-[10px] font-bold px-2 py-0.5 rounded-md border-slate-200 dark:border-slate-800 text-slate-400"
          >
            Showing {startItem}-{endItem} of{" "}
            {totalItems || totalPaymentsCount} payments
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-900">
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Customer
                </TableHead>

                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Payment ID
                </TableHead>

                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Order ID
                </TableHead>

                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Plan
                </TableHead>

                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Amount
                </TableHead>

                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Gateway
                </TableHead>

                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Status
                </TableHead>

                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Date
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedData.length > 0 ? (
                paginatedData.map((payment) => {
                  const status =
                    payment.status?.toLowerCase() ||
                    "pending";

                  return (
                    <TableRow
                      key={payment._id}
                      className="border-slate-100 dark:border-slate-900/60 hover:bg-slate-50/50 dark:hover:bg-slate-900/40 group"
                    >
                      <TableCell>
                        <div className="min-w-[160px] max-w-[220px] truncate">
                          <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">
                            {getCustomerName(payment)}
                          </p>

                          <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 font-mono truncate mt-0.5">
                            {getCustomerEmail(payment)}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 max-w-[150px] truncate">
                        {getPaymentId(payment)}
                      </TableCell>

                      <TableCell className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 max-w-[150px] truncate">
                        {getOrderId(payment)}
                      </TableCell>

                      <TableCell className="text-xs font-semibold text-slate-600 dark:text-slate-400 capitalize">
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="h-3 w-3 text-slate-400" />
                          {payment.plan || "-"}
                        </span>
                      </TableCell>

                      <TableCell className="text-xs font-bold font-mono text-slate-900 dark:text-slate-50">
                        {formatCurrency(
                          getPaymentAmount(payment)
                        )}
                      </TableCell>

                      <TableCell className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono capitalize">
                        {payment.gateway || "razorpay"}
                      </TableCell>

                      <TableCell>
                        <Badge
                          className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md ${
                            STATUS_BADGE_MAP[status] ||
                            STATUS_BADGE_MAP.pending
                          }`}
                        >
                          {payment.status || "pending"}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3 w-3 text-slate-400" />
                          {formatDate(getPaymentDate(payment))}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="h-32 text-center text-xs font-semibold text-slate-400 dark:text-slate-500"
                  >
                    No payments found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={previousPage}
            disabled={!hasPreviousPage}
            className="h-8 text-xs font-bold border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 transition-all active:scale-95 disabled:opacity-40"
          >
            Previous
          </Button>

          <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
            Page {currentPage} of {totalPages || 1}
          </span>

          <Button
            variant="outline"
            size="sm"
            onClick={nextPage}
            disabled={!hasNextPage}
            className="h-8 text-xs font-bold border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 transition-all active:scale-95 disabled:opacity-40"
          >
            Next
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default PaymentsPage;