import PropTypes from "prop-types";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import EmptyState from "@/components/common/EmptyState";

// High-fidelity tooltip custom renderer
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-xl shadow-lg shadow-black/5">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">{label}</p>
        <p className="text-lg font-black text-primary">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const ATSChart = ({
  data = [],
  title = "ATS Score Trend",
  description = "Track how your resume ATS score improves over time.",
}) => {
  if (!data.length) {
    return (
      <EmptyState
        title="No ATS Data Available"
        description="Resume score history will appear here once analyses are generated."
      />
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 p-6 shadow-sm w-full">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
          {title}
        </h2>
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">
          {description}
        </p>
      </div>

      {/* Chart Canvas */}
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid 
              strokeDasharray="4 4" 
              vertical={false} 
              stroke="currentColor" 
              className="text-slate-100 dark:text-slate-800" 
            />
            
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "currentColor" }}
              className="text-slate-400 dark:text-slate-600"
              dy={10}
            />
            
            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "currentColor" }}
              className="text-slate-400 dark:text-slate-600"
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "var(--primary)", strokeWidth: 1, strokeDasharray: "4 4" }} />
            
            <Line
              type="monotone"
              dataKey="score"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              dot={{ r: 4, fill: "hsl(var(--primary))", strokeWidth: 2, stroke: "white" }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

ATSChart.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      month: PropTypes.string.isRequired,
      score: PropTypes.number.isRequired,
    })
  ),
};

export default ATSChart;