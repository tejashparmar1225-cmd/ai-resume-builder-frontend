import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Layers3,
  HelpCircle,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const normalizePercentage = (value) => {
  const number = Number(value || 0);

  if (number < 0) return 0;
  if (number > 100) return 100;

  return number;
};

const normalizeStringArray = (value = []) => {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => {
      if (typeof item === "string") return item;

      return item?.name || item?.skill || "";
    })
    .filter(Boolean);
};

const normalizeTrendingSkills = (value = []) => {
  if (!Array.isArray(value)) return [];

  return value.map((skill, index) => {
    if (typeof skill === "string") {
      return {
        skill,
        demand: 0,
      };
    }

    return {
      skill:
        skill?.name ||
        skill?.skill ||
        `Skill ${index + 1}`,
      demand: Number(
        skill?.demand ||
          skill?.count ||
          0
      ),
    };
  });
};

const normalizeRecommendations = (value = []) => {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => {
      if (typeof item === "string") return item;

      return (
        item?.text ||
        item?.message ||
        item?.title ||
        ""
      );
    })
    .filter(Boolean);
};

const SkillInsights = ({
  skillMatch = 0,
  missingSkills = [],
  trendingSkills = [],
  recommendations = [],
}) => {
  const safeSkillMatch =
    normalizePercentage(skillMatch);

  const safeMissingSkills =
    normalizeStringArray(missingSkills);

  const chartData =
    normalizeTrendingSkills(trendingSkills);

  const safeRecommendations =
    normalizeRecommendations(recommendations);

  const pieData = [
    {
      name: "Matched Skills",
      value: safeSkillMatch,
    },
    {
      name: "Skills to Improve",
      value: 100 - safeSkillMatch,
    },
  ];

  const getMatchTierProperties = (score) => {
    if (score >= 85) {
      return {
        text:
          "text-emerald-600 dark:text-emerald-400",
        badge:
          "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        fill: "#10b981",
      };
    }

    if (score >= 70) {
      return {
        text:
          "text-indigo-600 dark:text-indigo-400",
        badge:
          "border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
        fill: "#6366f1",
      };
    }

    return {
      text:
        "text-amber-600 dark:text-amber-400",
      badge:
        "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
      fill: "#f59e0b",
    };
  };

  const tier =
    getMatchTierProperties(safeSkillMatch);

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Skill summary */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
        {/* Skill match */}
        <Card className="relative min-h-[128px] overflow-hidden border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1 pr-12">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Skill Match
            </p>

            <h3
              className={`text-3xl font-black tracking-tight ${tier.text}`}
            >
              {safeSkillMatch}%
            </h3>
          </div>

          <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        </Card>

        {/* Missing skills */}
        <Card className="relative min-h-[128px] overflow-hidden border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1 pr-12">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Missing Skills
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {safeMissingSkills.length}
            </h3>
          </div>

          <div
            className={`absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border ${
              safeMissingSkills.length > 0
                ? "border-rose-500/20 bg-rose-500/10 text-rose-500"
                : "border-slate-200/20 bg-slate-100 text-slate-400 dark:border-slate-800/20 dark:bg-slate-900"
            }`}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
        </Card>

        {/* Trending skills */}
        <Card className="relative min-h-[128px] overflow-hidden border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
          <div className="space-y-1 pr-12">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Trending Skills
            </p>

            <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
              {chartData.length}
            </h3>
          </div>

          <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-500">
            <TrendingUp className="h-5 w-5" />
          </div>
        </Card>
      </div>

      <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-5">
        <div className="min-w-0 space-y-6 lg:col-span-2">
          {/* Skill match overview */}
          <Card className="min-w-0 space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
            <div className="space-y-1">
              <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                <Layers3 className="h-4 w-4 text-primary" />
                Skill Match Overview
              </h4>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                See how closely your skills match the selected job or target profile.
              </p>
            </div>

            <div className="relative flex h-48 min-h-48 w-full min-w-0 items-center justify-center">
              <ResponsiveContainer
                width="100%"
                height="100%"
                minWidth={0}
              >
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    startAngle={90}
                    endAngle={-270}
                  >
                    <Cell
                      fill={tier.fill}
                      stroke="transparent"
                    />

                    <Cell
                      fill="currentColor"
                      className="text-slate-100 dark:text-slate-900"
                      stroke="transparent"
                    />
                  </Pie>

                  <Tooltip
                    cursor={{
                      fill: "transparent",
                    }}
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      borderRadius: "8px",
                      border: "none",
                      fontSize: "11px",
                      fontWeight: "600",
                      color: "#fff",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-slate-900 dark:text-slate-50">
                  {safeSkillMatch}%
                </span>

                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Skill Match
                </span>
              </div>
            </div>
          </Card>

          {/* Missing skills */}
          <Card className="space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
            <div className="space-y-1">
              <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                <AlertTriangle className="h-4 w-4 text-rose-500" />
                Missing Skills
              </h4>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Skills that may be useful to add or improve for the selected job.
              </p>
            </div>

            {safeMissingSkills.length > 0 ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {safeMissingSkills.map(
                  (skill, index) => (
                    <Badge
                      key={`${skill}-${index}`}
                      variant="outline"
                      className="rounded-md border-rose-500/20 bg-rose-500/5 px-2.5 py-0.5 text-xs font-semibold text-rose-600 shadow-none dark:bg-rose-500/10 dark:text-rose-400"
                    >
                      {skill}
                    </Badge>
                  )
                )}
              </div>
            ) : (
              <p className="pt-1 text-xs font-semibold leading-normal text-slate-400 dark:text-slate-500">
                No missing skills found for the selected job or target profile.
              </p>
            )}
          </Card>
        </div>

  {/* Trending skills chart */}
  <Card className="flex min-w-0 flex-col space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950 lg:col-span-3">
    <div className="space-y-1">
      <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
        <Cpu className="h-4 w-4 text-indigo-500" />
        Trending Skills
      </h4>

      <p className="text-xs text-slate-500 dark:text-slate-400">
        Popular skills found in the compared jobs or selected dataset.
      </p>
    </div>

    <div className="h-[295px] min-h-[295px] w-full min-w-0 pt-2">
      {chartData.length > 0 ? (
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={0}
        >
          <BarChart
            data={chartData}
            margin={{
              top: 10,
              right: 10,
              left: -25,
              bottom: 0,
            }}
          >
            <CartesianGrid
              stroke="currentColor"
              className="opacity-[0.06] dark:opacity-[0.04]"
              vertical={false}
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="skill"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "currentColor",
                fontSize: 10,
                fontWeight: 500,
              }}
              className="text-slate-400 dark:text-slate-500"
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "currentColor",
                fontSize: 10,
                fontWeight: 500,
              }}
              className="text-slate-400 dark:text-slate-500"
            />

            <Tooltip
              cursor={{
                fill: "currentColor",
                className: "text-slate-50/50 dark:text-slate-900/40",
              }}
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                borderRadius: "8px",
                border: "none",
                fontSize: "11px",
                color: "#fff",
              }}
            />

            <Bar
              dataKey="demand"
              name="Demand"
              fill="currentColor"
              className="text-indigo-500 dark:text-indigo-600"
              radius={[4, 4, 0, 0]}
              maxBarSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-full min-h-[240px] items-center justify-center rounded-xl border border-dashed border-slate-200/60 text-center dark:border-slate-800/60">
          <p className="max-w-xs text-xs font-medium text-slate-400 dark:text-slate-500">
            Trending skill data will appear here after analysis is available.
          </p>
        </div>
      )}
    </div>
  </Card>
</div>

      {/* Recommendations */}
      <Card className="space-y-4 border-slate-200/60 bg-white p-6 shadow-sm dark:border-slate-800/60 dark:bg-slate-950">
        <div className="space-y-1">
          <h4 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
            <Brain className="h-4 w-4 text-primary" />
            Skill Recommendations
          </h4>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Suggested next steps based on your current skill match.
          </p>
        </div>

        <div className="pt-1">
          {safeRecommendations.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {safeRecommendations.map(
                (recommendation, index) => (
                  <div
                    key={`${recommendation}-${index}`}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/40 p-3.5 transition-colors duration-200 hover:border-slate-200/80 dark:border-slate-900 dark:bg-slate-900/10 dark:hover:border-slate-800/80"
                  >
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-[10px] font-black text-primary">
                      {index + 1}
                    </div>

                    <p className="pt-0.5 text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-400">
                      {recommendation}
                    </p>
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-dashed border-slate-200/60 p-10 text-center dark:border-slate-800/60">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900">
                <HelpCircle className="h-4 w-4" />
              </div>

              <div className="space-y-0.5">
                <h5 className="text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  No Recommendations Yet
                </h5>

                <p className="mx-auto max-w-xs text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  Recommendations will appear after skill analysis is available.
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default SkillInsights;