import { useEffect, useMemo, useState } from "react";
import {
  Sparkles,
  Search,
  RefreshCcw,
  Download,
  Activity,
  Users,
  IndianRupee,
  BarChart3,
  Cpu,
  Calendar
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

// Static badging state design systems matrix map
const STATUS_BADGE_MAP = {
  success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-none",
  pending: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400 shadow-none",
  failed: "border-rose-500/20 bg-rose-500/10 text-rose-600 dark:text-rose-400 shadow-none",
};

const AIUsagePage = () => {
  const [usageLogs, setUsageLogs] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const [search, setSearch] = useState("");
  const [featureFilter, setFeatureFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    fetchAIUsageData();
  }, []);

  const extractAIUsageResponse = (response) => {
    const payload =
      response?.data?.data ||
      response?.data ||
      response ||
      {};

    const usage =
      payload?.usage ||
      payload?.logs ||
      payload?.aiUsage ||
      payload?.records ||
      payload?.items ||
      payload?.results ||
      [];

    const summaryData =
      payload?.summary ||
      payload?.stats ||
      payload?.summaryData ||
      null;

    return {
      usage: Array.isArray(usage) ? usage : [],
      summary: summaryData,
    };
  };

  const fetchAIUsageData = async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
      } else {
        setIsRefreshing(true);
      }

      const response = await adminApi.getAIUsage({
        page: 1,
        limit: 100,
      });

      //console.log("AI Usage Raw Response:", response);

      const result = extractAIUsageResponse(response);

      //console.log("AI Usage Extracted Result:", result);

      setUsageLogs(result.usage);
      setSummary(result.summary);
    } catch (error) {
      console.error("Failed to fetch AI usage:", error);
      setUsageLogs([]);
      setSummary(null);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };



  const getFeature = (item) => {
  return (
    item?.feature ||
    item?.tool ||
    item?.aiTool ||
    item?.type ||
    "-"
  );
};

const getCreditsUsed = (item) => {
  return (
    item?.creditsUsed ||
    item?.aiCreditsUsed ||
    item?.credits ||
    item?.tokensUsed ||
    0
  );
};

const getCost = (item) => {
  return item?.cost || item?.amount || 0;
};

const getUserName = (item) => {
  return (
    item?.user?.name ||
    item?.userName ||
    item?.name ||
    "Unknown User"
  );
};

const getUserEmail = (item) => {
  return (
    item?.user?.email ||
    item?.email ||
    "-"
  );
};

const getModel = (item) => {
  return (
    item?.model ||
    item?.modelName ||
    "-"
  );
};

const getStatus = (item) => {
  return item?.status || "success";
};


  // High-performance memoized aggregation matrices mapping loops once per array mutate

  /*const telemetryMetrics = useMemo(() => {
    const totalRequests = summary?.totalRequests || usageLogs.length;
    
    const totalCreditsUsed = summary?.totalCreditsUsed || 
      usageLogs.reduce((sum, item) => sum + Number(item.creditsUsed || 0), 0);
      
    const totalCost = summary?.totalCost || 
      usageLogs.reduce((sum, item) => sum + Number(item.cost || 0), 0);
      
    const activeUsers = summary?.activeUsers || 
      new Set(usageLogs.map((item) => item.user?._id || item.userId).filter(Boolean)).size;

    // Optimal O(N) single-pass computational reduction map loop to secure telemetry totals
    const featureCounts = {};
    usageLogs.forEach((item) => {
      if (item.feature) {
        featureCounts[item.feature] = (featureCounts[item.feature] || 0) + 1;
      }
    });

    const uniqueFeatures = Object.keys(featureCounts);
    const featureSummaryArray = Object.entries(featureCounts).map(([feature, count]) => ({
      feature,
      count
    }));

    return {
      totalRequests,
      totalCreditsUsed,
      totalCost,
      activeUsers,
      uniqueFeatures,
      featureSummaryArray
    };
  }, [usageLogs, summary]); */

  const telemetryMetrics = useMemo(() => {
  const safeLogs = Array.isArray(usageLogs)
    ? usageLogs
    : [];

  const totalRequests =
    summary?.totalRequests ||
    summary?.requests ||
    safeLogs.length;

  const totalCreditsUsed =
    summary?.totalCreditsUsed ||
    summary?.creditsUsed ||
    safeLogs.reduce(
      (sum, item) => sum + Number(getCreditsUsed(item)),
      0
    );

  const totalCost =
    summary?.totalCost ||
    summary?.cost ||
    safeLogs.reduce(
      (sum, item) => sum + Number(getCost(item)),
      0
    );

  const activeUsers =
    summary?.activeUsers ||
    summary?.users ||
    new Set(
      safeLogs
        .map((item) => item.user?._id || item.userId)
        .filter(Boolean)
    ).size;

  const featureCounts = {};

  safeLogs.forEach((item) => {
    const feature = getFeature(item);

    if (feature && feature !== "-") {
      featureCounts[feature] =
        (featureCounts[feature] || 0) + 1;
    }
  });

  const uniqueFeatures = Object.keys(featureCounts);

  const featureSummaryArray =
    Object.entries(featureCounts).map(
      ([feature, count]) => ({
        feature,
        count,
      })
    );

  return {
    totalRequests,
    totalCreditsUsed,
    totalCost,
    activeUsers,
    uniqueFeatures,
    featureSummaryArray,
  };
}, [usageLogs, summary]);



  // Context-aware computational downstream filtering matrix
 /* const filteredUsage = useMemo(() => {
    return usageLogs.filter((item) => {
      const userName = item.user?.name || item.userName || "";
      const userEmail = item.user?.email || item.email || "";
      const feature = item.feature || "";

      const matchesSearch =
        !debouncedSearch ||
        userName.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        userEmail.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        feature.toLowerCase().includes(debouncedSearch.toLowerCase());

      const matchesFeature = featureFilter === "all" || item.feature === featureFilter;
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;

      return matchesSearch && matchesFeature && matchesStatus;
    });
  }, [usageLogs, debouncedSearch, featureFilter, statusFilter]); */

  const filteredUsage = useMemo(() => {
    const safeLogs = Array.isArray(usageLogs)
      ? usageLogs
      : [];

    return safeLogs.filter((item) => {
      const userName = getUserName(item);
      const userEmail = getUserEmail(item);
      const feature = getFeature(item);
      const status = getStatus(item);

      const searchText = [
        userName,
        userEmail,
        feature,
        getModel(item),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !debouncedSearch ||
        searchText.includes(
          debouncedSearch.toLowerCase()
        );

      const matchesFeature =
        featureFilter === "all" ||
        feature === featureFilter;

      const matchesStatus =
        statusFilter === "all" ||
        status === statusFilter;

      return (
        matchesSearch &&
        matchesFeature &&
        matchesStatus
      );
    });
  }, [
    usageLogs,
    debouncedSearch,
    featureFilter,
    statusFilter,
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
  } = usePagination(filteredUsage, 10);

  const handleExport = async () => {
    if (isExporting) return;
    try {
      setIsExporting(true);
      const blob = await adminApi.exportReport({
        type: "ai-usage",
        reportType: "ai-usage",
        title: "AI usage report",
        format: "csv",
        filters: {},
        sendEmail: false,
      });
      downloadFile(blob, `ai-usage-report-${new Date().toISOString().split('T')[0]}.csv`);
    } catch (error) {
      console.error("Failed to export AI usage report:", error);
    } finally {
      setIsExporting(false);
    }
  };

  // Localized design system parsers
  const formatUIValue = (num) => new Intl.NumberFormat("en-IN").format(num);
  const formatUICurrency = (num) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(num);

  if (loading) {
    return <PageLoader message="Loading AI usage data..." />;
  }

  return (
    <div className="space-y-6 p-1 animate-fade-in">
      
      {/* Control Console Frame Top Head Block */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-900 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            AI Usage
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
             Review AI requests, credits used, users, and estimated cost.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button 
            variant="outline" 
            onClick={() => fetchAIUsageData(true)}
            disabled={isRefreshing}
            className="h-9 text-xs font-bold px-3.5 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm active:scale-95 transition-all"
          >
            <RefreshCcw className={`mr-2 h-3.5 w-3.5 text-slate-500 ${isRefreshing ? "animate-spin text-primary" : ""}`} />
            <span>Refresh</span>
          </Button>

          <Button 
            onClick={handleExport}
            disabled={isExporting}
            className="h-9 text-xs font-bold px-3.5 shadow-sm active:scale-95 transition-all"
          >
            <Download className="mr-2 h-3.5 w-3.5" />
            <span>{isExporting ? "Exporting..." : "Export CSV"}</span>
          </Button>
        </div>
      </div>

      {/* Analytics KPI Control Panel Grid Blocks */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Requests", val: formatUIValue(telemetryMetrics.totalRequests), icon: Activity, text: "AI requests made" },
          { title: "Credits Used", val: formatUIValue(telemetryMetrics.totalCreditsUsed), icon: Sparkles, text: "AI credits used" },
          { title: "Active Users", val: formatUIValue(telemetryMetrics.activeUsers), icon: Users, text: "Users using AI tools" },
          { title: "Estimated Cost", val: formatUICurrency(telemetryMetrics.totalCost), icon: IndianRupee, text: "Approximate AI cost" }
        ].map((block, idx) => {
          const IconComponent = block.icon;
          return (
            <Card key={idx} className="p-5 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm hover:shadow-md transition-all group">
              <div className="flex items-start justify-between">
                <div className="space-y-2 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 truncate">{block.title}</p>
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 font-mono truncate">{block.val}</h2>
                  <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 truncate">{block.text}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all flex-shrink-0">
                  <IconComponent className="h-4 w-4 text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Feature Usage Aggregation Summary Node Matrix */}
      <Card className="p-6 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm">
        <div className="mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-900 pb-3">
          <BarChart3 className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
           Feature Usage
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {telemetryMetrics.featureSummaryArray.length > 0 ? (
            telemetryMetrics.featureSummaryArray.map(({ feature, count }) => (
              <div
                key={feature}
                className="rounded-xl border border-slate-150 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30 p-4 transition-all hover:bg-slate-50 dark:hover:bg-slate-900/50 group"
              >
                <p className="text-xs font-bold capitalise tracking-wider text-slate-400 dark:text-slate-500 truncate capitalize">
                  {feature.replaceAll("-", " ")}
                </p>
                <div className="flex items-baseline justify-between mt-2">
                  <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 font-mono">
                    {formatUIValue(count)}
                  </h3>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    Uses
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-6 text-center rounded-xl border border-dashed border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-400 dark:text-slate-500">
               No feature usage data available.
            </div>
          )}
        </div>
      </Card>

      {/* Advanced Telemetry Filtering System Controller Row */}
      <Card className="p-4 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Search user, email, feature, model..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background pl-9 pr-4 text-xs font-medium tracking-wide text-slate-900 dark:text-slate-50 placeholder-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary transition-all shadow-none"
            />
          </div>

          <div className="relative">
            <select
              value={featureFilter}
              onChange={(event) => setFeatureFilter(event.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background px-3 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-none cursor-pointer appearance-none"
            >
              <option value="all">All Features</option>
              {telemetryMetrics.uniqueFeatures.map((feature) => (
                <option key={feature} value={feature}>
                  {feature.charAt(0).toUpperCase() + feature.slice(1).replaceAll("-", " ")}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background px-3 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-none cursor-pointer appearance-none"
            >
              <option value="all">All Statuses</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Main Structural Tabular Core Real-Time Record Ledger */}
      <Card className="p-6 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm overflow-hidden">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 dark:border-slate-900 pb-4">
          <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
           AI Usage History
          </h2>
          <Badge variant="outline" className="text-[10px] font-bold px-2 py-0.5 rounded-md border-slate-200 dark:border-slate-800 text-slate-400">
            Showing: {startItem}-{endItem} of {totalItems} records
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-900">
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">User</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Feature</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Model</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Credits</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Cost</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Status</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.length > 0 ? (
                paginatedData.map((item) => (
                  <TableRow key={item._id} className="border-slate-100 dark:border-slate-900/60 hover:bg-slate-50/50 dark:hover:bg-slate-900/40 group">
                    <TableCell>
                      <div className="min-w-[150px] max-w-[200px] truncate">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">
                         {/* {item.user?.name || item.userName || "Verified Cloud Node"} */ }
                         {getUserName(item)}
                        </p>
                        <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 font-mono truncate mt-0.5">
                          {/*{item.user?.email || item.email || "-"} */}
                          {getUserEmail(item)}
                        </p>
                      </div>
                    </TableCell>

                    <TableCell className="text-xs font-semibold text-slate-600 dark:text-slate-400 capitalize max-w-[120px] truncate">
                      <span className="inline-flex items-center gap-1.5">
                        <Cpu className="h-3 w-3 text-slate-400" />
                        {/* {item.feature?.replaceAll("-", " ") || "-"} */}
                        {getFeature(item).replaceAll("-", " ")}
                      </span>
                    </TableCell>

                    <TableCell className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 max-w-[110px] truncate">
                      {/* {item.model || "gpt-4o-mini"} */}
                      {getModel(item)}
                    </TableCell>

                    <TableCell className="text-xs font-bold font-mono text-slate-700 dark:text-slate-300">
                      {/* {formatUIValue(item.creditsUsed || 0)} */}
                      {formatUIValue(getCreditsUsed(item))}
                    </TableCell>

                    <TableCell className="text-xs font-bold font-mono text-slate-900 dark:text-slate-50">
                      {/*{formatUICurrency(item.cost || 0)} */}
                      {formatUICurrency(getCost(item))}
                    </TableCell>

                    <TableCell>
                        <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md ${STATUS_BADGE_MAP[getStatus(item).toLowerCase()] || STATUS_BADGE_MAP.success}`}> 
                    {/*  <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md ${STATUS_BADGE_MAP[item.status?.toLowerCase()] || STATUS_BADGE_MAP.success}`}> */}
                        {/*{item.status || "success"} */}
                        {getStatus(item)}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-slate-400" />
                        {item.createdAt ? new Date(item.createdAt).toLocaleDateString("en-IN") : "-"}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
                    No AI usage records found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Unified Micro-Interaction Navigation Control Elements */}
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
            Page {currentPage} of {totalPages}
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

export default AIUsagePage;