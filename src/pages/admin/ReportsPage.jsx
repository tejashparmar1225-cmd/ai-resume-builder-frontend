import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Download,
  FileText,
  RefreshCcw,
  Calendar,
  Users,
  CreditCard,
  Sparkles,
  Settings,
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

import adminApi from "@/api/admin.api";
import { downloadFile } from "@/utils/helpers";

// Standardized report classification style map
const REPORT_BADGE_MAP = {
  users: "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 shadow-none",
  payments: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shadow-none",
  "ai-usage": "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400 shadow-none",
  ai_usage: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400 shadow-none",
  platform: "border-slate-500/20 bg-slate-500/10 text-slate-600 dark:text-slate-400 shadow-none",
};

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const [reportType, setReportType] = useState("all");
  const [format, setFormat] = useState("csv");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    fetchReportsData();
  }, []);

  const extractReportsResponse = (response) => {
    const payload = response?.data || response || {};
    const reportsList = payload?.reports || payload?.data?.reports || response?.reports || [];
    const summaryData = payload?.summary || payload?.data?.summary || response?.summary || null;

    return {
      reports: Array.isArray(reportsList) ? reportsList : [],
      summary: summaryData,
    };
  };

  const fetchReportsData = async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      else setIsRefreshing(true);

      const response = await adminApi.getReports({
        page: 1,
        limit: 100,
      });

      const result = extractReportsResponse(response);
      setReports(result.reports);
      setSummary(result.summary);
    } catch (error) {
      console.error("Platform analytics engine tracking telemetry stream link failure:", error);
      setReports([]);
      setSummary(null);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const getReportType = (report) => {
    return (
      report?.type ||
      report?.reportType ||
      "platform"
    );
  };

  const getReportUrl = (report) => {
    return (
      report?.url ||
      report?.fileUrl ||
      report?.downloadUrl ||
      report?.reportUrl ||
      report?.path ||
      ""
    );
  };

  const getGeneratedBy = (report) => {
    return (
      report?.generatedBy?.name ||
      report?.generatedBy?.email ||
      report?.generatedBy ||
      "System"
    );
  };

  // High-performance single-pass validation parsing execution context
  const reportSummary = useMemo(() => {
    if (summary) return summary;

    const safeReports = Array.isArray(reports) ? reports : [];
    let usersReportCount = 0;
    let paymentsReportCount = 0;
    let aiReportCount = 0;

    safeReports.forEach((report) => {
      const normalizedType = getReportType(report).toLowerCase();
      if (normalizedType === "users") usersReportCount++;
      else if (normalizedType === "payments") paymentsReportCount++;
      else if (normalizedType === "ai-usage") aiReportCount++;
    });

    return {
      usersReportCount,
      paymentsReportCount,
      aiReportCount,
      totalReports: safeReports.length,
    };
  }, [reports, summary]);


  // Optimized chronological filtering setup caching outer timestamps
  const filteredReports = useMemo(() => {
    const safeReports = Array.isArray(reports) ? reports : [];
    const startTimestamp = startDate ? new Date(startDate).getTime() : null;
    const endTimestamp = endDate ? new Date(endDate).getTime() : null;

    return safeReports.filter((report) => {
      if ( reportType !== "all" && getReportType(report) !== reportType ) {
        return false;
      }

      if (startTimestamp || endTimestamp) {
        const reportTime = report.createdAt ? new Date(report.createdAt).getTime() : null;
        if (!reportTime) return false;
        if (startTimestamp && reportTime < startTimestamp) return false;
        if (endTimestamp && reportTime > endTimestamp) return false;
      }

      return true;
    });
  }, [reports, reportType, startDate, endDate]);

  const handleExportReport = async () => {
    if (isExporting) return;
    try {
      setIsExporting(true);
      const targetType = reportType === "all" ? "platform" : reportType;
      
      const blob = await adminApi.exportReport({
        type: targetType,
        reportType: targetType,
        title: `${targetType} report`,
        format,
        startDate,
        endDate,
        filters: {},
        sendEmail: false,
      });

      downloadFile(
        blob,
        `${targetType}-analytics-export-${new Date().toISOString().split("T")[0]}.${format}`
      );
    } catch (error) {
      console.error("Downstream stream layer failure writing pipeline metric file report:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleResetFilters = () => {
    setReportType("all");
    setFormat("csv");
    setStartDate("");
    setEndDate("");
  };

  if (loading) {
    return <PageLoader message="Loading reports..." />;
  }

  return (
    <div className="space-y-6 p-1 animate-fade-in">
      
      {/* Control Panel System Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-900 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Reports
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            Generate and export reports for users, payments, AI usage, and platform activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            onClick={() => fetchReportsData(true)}
            disabled={isRefreshing}
            className="h-9 text-xs font-bold px-3.5 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm active:scale-95 transition-all"
          >
            <RefreshCcw className={`mr-2 h-3.5 w-3.5 text-slate-500 ${isRefreshing ? "animate-spin text-primary" : ""}`} />
            <span>Refresh</span>
          </Button>

          <Button
            onClick={handleExportReport}
            disabled={isExporting}
            className="h-9 text-xs font-bold px-3.5 shadow-sm active:scale-95 transition-all"
          >
            <Download className="mr-2 h-3.5 w-3.5" />
            <span>{isExporting ? "Exporting..." : "Export Report"}</span>
          </Button>
        </div>
      </div>

      {/* Analytics KPI Control Panel Grid Blocks */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Reports", val: reportSummary.totalReports, icon: FileText, text: "All generated reports" },
          { title: "User Reports", val: reportSummary.usersReportCount, icon: Users, text: "Reports about user activity" },
          { title: "Payment Reports", val: reportSummary.paymentsReportCount, icon: CreditCard, text: "Reports about payments and revenue" },
          { title: "AI Usage Reports", val: reportSummary.aiReportCount, icon: Sparkles, text: "Reports about AI tool usage" }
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

      {/* Advanced Filter Configuration Dashboard Module */}
      <Card className="p-4 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative">
            <select
              value={reportType}
              onChange={(event) => setReportType(event.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background px-3 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-none cursor-pointer"
            >
              <option value="all">All Reports</option>
              <option value="platform">Platform</option>
              <option value="users">Users</option>
              <option value="payments">Payments</option>
              <option value="ai-usage">AI Usage</option>
            </select>
          </div>

          <div className="relative">
            <select
              value={format}
              onChange={(event) => setFormat(event.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background px-3 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary shadow-none cursor-pointer"
            >
              <option value="csv">CSV</option>
              <option value="pdf">PDF</option>
              <option value="xlsx">Excel (.xlsx)</option>
            </select>
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
            <input
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background pl-9 pr-3 text-xs font-medium text-slate-800 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary transition-all shadow-none"
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
            <input
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-background pl-9 pr-3 text-xs font-medium text-slate-800 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary transition-all shadow-none"
            />
          </div>

          <Button
            variant="outline"
            onClick={handleResetFilters}
            className="w-full h-9 text-xs font-bold border-dashed border-slate-200 dark:border-slate-800 bg-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-all active:scale-95"
          >
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Main Real-Time Diagnostic Report Table Framework */}
      <Card className="p-6 border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 shadow-sm overflow-hidden">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 dark:border-slate-900 pb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Generated Reports
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px] font-bold px-2 py-0.5 rounded-md border-slate-200 dark:border-slate-800 text-slate-400">
            Showing  {filteredReports.length} reports
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-900">
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Report</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Type</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Format</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Generated By</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500">Date</TableHead>
                <TableHead className="text-xs font-bold text-slate-400 dark:text-slate-500 text-right">Download</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.length > 0 ? (
                filteredReports.map((report) => (
                  <TableRow key={report._id} className="border-slate-100 dark:border-slate-900/60 hover:bg-slate-50/50 dark:hover:bg-slate-900/40 group">
                    <TableCell>
                      <div className="min-w-[200px] max-w-[320px] truncate">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">
                          {report.name || report.title || "Untitled Report"}
                        </p>
                        <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 truncate mt-0.5">
                          {report.description || "No description available."}
                        </p>
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge className={`text-[10px] uppercase tracking-wide px-2 font-bold border rounded-md ${REPORT_BADGE_MAP[getReportType(report).toLowerCase()] || REPORT_BADGE_MAP.platform}`}>
                        {getReportType(report)}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase">
                      {report.format || "csv"}
                    </TableCell>

                    <TableCell className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Settings className="h-3 w-3 text-slate-400" />
                        {getGeneratedBy(report)}
                      </span>
                    </TableCell>

                    <TableCell className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono whitespace-nowrap">
                      {report.createdAt ? new Date(report.createdAt).toLocaleDateString("en-IN") : "-"}
                    </TableCell>

                    <TableCell>
                      <div className="flex justify-end">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const reportUrl = getReportUrl(report);

                            if (reportUrl) {
                              window.open(reportUrl, "_blank");
                            }
                          }}
                          disabled={!getReportUrl(report)}
                          className="h-8 text-[11px] font-bold border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-2.5 transition-all shadow-sm active:scale-95 hover:bg-slate-50 dark:hover:bg-slate-900"
                        >
                          <Download className="mr-1.5 h-3 w-3 text-slate-400 group-hover:text-primary transition-colors" />
                          Download
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
                    No reports found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
};

export default ReportsPage;