"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Rectangle,
  RectangleProps,
} from "recharts";

interface CategoryData {
  totalspend: number;
  category: string;
  limit: number;
}

interface SpendingChartProps {
  categoryData: CategoryData[];
}

interface FormattedDataItem {
  name: string;
  spent: number;
  percentage: number;
  limit: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: FormattedDataItem;
  }>;
}

type BarShapeProps = RectangleProps & {
  payload?: FormattedDataItem;
};

// 💡 Custom Tooltip component to show your percentage and currency on hover
const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-zinc-800 border border-zinc-700/60 p-3 rounded-xl shadow-xl font-sans">
        <p className="text-zinc-100 font-semibold text-sm mb-1">{data.name}</p>
        <p className="text-zinc-300 text-xs">
          Spent:{" "}
          <span className="text-zinc-100 font-medium">
            ₹{data.spent.toLocaleString()}
          </span>
        </p>
        <p className="text-red-400 text-xs font-medium mt-0.5 target-percentage">
          {data.percentage}% of budget
        </p>
      </div>
    );
  }
  return null;
};
const SpendingChart = ({ categoryData }: SpendingChartProps) => {


  const maxSpentValue = Math.max(
    ...categoryData.map((item) => Math.max(item.totalspend, item.limit)),
    0,
  );

  // 💡 Format data so Recharts can read it cleanly and calculate percentages
  const formattedData = categoryData.map((item) => {
    const percentage = item.limit > 0 ? (item.totalspend / item.limit) * 100 : 0;
    return {
      name: item.category.charAt(0).toUpperCase() + item.category.slice(1),
      spent: item.totalspend,
      percentage: Math.round(percentage),
      limit: item.limit,
    };
  });

  return (
    <div className="h-[280px] w-full mt-4 min-w-0 min-h-0">
      <ResponsiveContainer >
        <BarChart
          data={formattedData}
          margin={{ top: 24, right: 1, left: 5, bottom: 0 }}
        >
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#71717a", fontSize: 11, fontWeight: 500 }}
          />
          <YAxis hide domain={[0, maxSpentValue]} />

          <Tooltip
            content={<CustomTooltip />}
            cursor={false}
          />

          <Bar
            dataKey="spent"
            maxBarSize={32}
            // 💡 We use the 'shape' property to return a custom colored SVG Rectangle
            shape={(props: BarShapeProps) => {
              const { payload, ...rest } = props;
              const isExactLimit = (payload?.spent ?? 0) === (payload?.limit ?? 0);
              const isOverBudget = (payload?.spent ?? 0) > (payload?.limit ?? 0);
              const barColor = isOverBudget
                ? "rgba(239, 68, 68, 0.95)"
                : isExactLimit
                ? "rgba(249, 115, 22, 0.95)"
                : "rgba(52, 211, 153, 0.9)";

              return (
                <Rectangle
                  {...rest}
                  fill={barColor}
                  radius={[8, 8, 0, 0]}
                  style={{ pointerEvents: "none" }}
                />
              );
            }}
          />
        </BarChart>
      </ResponsiveContainer>
      </div>
    );
  };

export default SpendingChart;
