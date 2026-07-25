import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

import {
  Send,
  Calendar,
  Award,
  XCircle,
  BarChart3,
  TrendingUp,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const normalizeChartData = (data = []) => {
  if (!Array.isArray(data)) return [];

  return data.map((item, index) => ({
    month: item?.month || item?.name || `Month ${index + 1}`,
    applications: Number(item?.applications || 0),
    interviews: Number(item?.interviews || 0),
    offers: Number(item?.offers || 0),
    rejections: Number(item?.rejections || 0),
  }));
};

// Tooltip shown when hovering over chart values
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="min-w-[140px] space-y-2.5 rounded-xl border border-slate-200/80 bg-white/95 p-3.5 shadow-xl backdrop-blur-md animate-fade-in dark:border-slate-800/80 dark:bg-slate-950/95">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {label}
      </p>

      <div className="space-y-1.5">
        {payload.map((entry, index) => (
          <div
            key={`${entry.dataKey}-${index}`}
            className="flex items-center justify-between gap-4 text-xs font-semibold"
          >
            <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
              <span
                className="h-2 w-2 flex-shrink-0 rounded-full"
                style={{
                  backgroundColor: entry.stroke || entry.fill,
                }}
              />

              <span className="capitalize">
                {entry.name}
              </span>
            </div>

            <span className="font-bold text-slate-900 dark:text-slate-50">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ApplicationChart = ({ data = [] }) => {
  const chartData = normalizeChartData(data);

  const totalApplications = chartData.reduce(
    (sum, item) => sum + item.applications,
    0
  );

  const totalInterviews = chartData.reduce(
    (sum, item) => sum + item.interviews,
    0
  );

  const totalOffers = chartData.reduce(
    (sum, item) => sum + item.offers,
    0
  );

  const totalRejections = chartData.reduce(
    (sum, item) => sum + item.rejections,
    0
  );

  if (chartData.length === 0) {
    return (
      <Card className="space-y-4 border-slate-200/60 bg-white p-12 text-center dark:border-slate-800/60 dark:bg-slate-950">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900">
          <BarChart3 className="h-5 w-5" />
        </div>

        <div className="space-y-1">
          <h4 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
            No Application Data Yet
          </h4>

          <p className="mx-auto max-w-xs text-xs font-medium leading-normal text-slate-500 dark:text-slate-400">
            Your application statistics and charts will appear here after
            you start tracking job applications.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Application summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Applications */}
        <Card className="flex items-center justify-between gap-4 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Applications
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {totalApplications}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500 dark:bg-indigo-500/5">
            <Send className="h-5 w-5" />
          </div>
        </Card>

        {/* Interviews */}
        <Card className="flex items-center justify-between gap-4 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Interviews
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {totalInterviews}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500 dark:bg-amber-500/5">
            <Calendar className="h-5 w-5" />
          </div>
        </Card>

        {/* Offers */}
        <Card className="flex items-center justify-between gap-4 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Job Offers
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {totalOffers}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-500 dark:bg-emerald-500/5">
            <Award className="h-5 w-5" />
          </div>
        </Card>

        {/* Rejections */}
        <Card className="flex items-center justify-between gap-4 border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Not Selected
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {totalRejections}
            </h3>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-500 dark:bg-rose-500/5">
            <XCircle className="h-5 w-5" />
          </div>
        </Card>
      </div>

      {/* Monthly applications chart */}
      <Card className="space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
        <div className="space-y-1">
          <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <BarChart3 className="h-4 w-4 text-indigo-500" />
            Applications by Month
          </h4>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            See how many job applications you submitted each month.
          </p>
        </div>

        <div className="h-72 w-full text-[11px] font-semibold">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 10,
                right: 5,
                left: -25,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient
                  id="barColorGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#6366f1"
                    stopOpacity={0.9}
                  />

                  <stop
                    offset="95%"
                    stopColor="#6366f1"
                    stopOpacity={0.3}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                className="stroke-slate-100 dark:stroke-slate-900"
              />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                className="fill-slate-400 dark:fill-slate-500"
                dy={8}
              />

              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                className="fill-slate-400 dark:fill-slate-500"
              />

              <Tooltip
                content={<CustomTooltip />}
                cursor={{
                  fill: "rgba(99, 102, 241, 0.04)",
                }}
              />

              <Bar
                dataKey="applications"
                name="applications"
                fill="url(#barColorGradient)"
                radius={[6, 6, 0, 0]}
                maxBarSize={36}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Application results chart */}
      <Card className="space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
        <div className="space-y-1">
          <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <TrendingUp className="h-4 w-4 text-indigo-500" />
            Application Results by Month
          </h4>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Compare your interviews, job offers, and unsuccessful
            applications over time.
          </p>
        </div>

        <div className="h-72 w-full text-[11px] font-semibold">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 10,
                right: 5,
                left: -25,
                bottom: 0,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                className="stroke-slate-100 dark:stroke-slate-900"
              />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                className="fill-slate-400 dark:fill-slate-500"
                dy={8}
              />

              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                className="fill-slate-400 dark:fill-slate-500"
              />

              <Tooltip content={<CustomTooltip />} />

              <Line
                type="monotone"
                dataKey="interviews"
                name="interviews"
                stroke="#f59e0b"
                strokeWidth={3}
                dot={{
                  stroke: "#f59e0b",
                  strokeWidth: 2,
                  r: 3,
                  fill: "#ffffff",
                }}
                activeDot={{
                  r: 5,
                  strokeWidth: 0,
                }}
              />

              <Line
                type="monotone"
                dataKey="offers"
                name="job offers"
                stroke="#10b981"
                strokeWidth={3}
                dot={{
                  stroke: "#10b981",
                  strokeWidth: 2,
                  r: 3,
                  fill: "#ffffff",
                }}
                activeDot={{
                  r: 5,
                  strokeWidth: 0,
                }}
              />

              <Line
                type="monotone"
                dataKey="rejections"
                name="not selected"
                stroke="#f43f5e"
                strokeWidth={3}
                dot={{
                  stroke: "#f43f5e",
                  strokeWidth: 2,
                  r: 3,
                  fill: "#ffffff",
                }}
                activeDot={{
                  r: 5,
                  strokeWidth: 0,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

export default ApplicationChart;