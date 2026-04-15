import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { SpendBucket } from "../../hooks/useCustomerData";
import Card from "../ui/Card";
import Skeleton from "../ui/Skeleton";

interface SpendDistributionChartProps {
  data: SpendBucket[];
  loading?: boolean;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="px-3 py-2 rounded-lg text-sm"
      style={{
        backgroundColor: "var(--color-bg-elevated)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <p
        className="font-medium mb-1"
        style={{ color: "var(--color-text-primary)" }}
      >
        {label}
      </p>
      <p style={{ color: "#22c55e" }}>{payload[0].value} customers</p>
    </div>
  );
}

export default function SpendDistributionChart({
  data,
  loading = false,
}: SpendDistributionChartProps) {
  if (loading) {
    return (
      <Card padding="lg">
        <Skeleton width="150px" height="20px" className="mb-4" />
        <Skeleton width="100%" height="200px" />
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <p
        className="text-sm font-medium mb-4"
        style={{ color: "var(--color-text-primary)" }}
      >
        Spend Distribution
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--color-border)"
            vertical={false}
          />
          <XAxis
            dataKey="range"
            tick={{ fontSize: 11, fill: "var(--color-text-tertiary)" }}
            tickLine={false}
            axisLine={{ stroke: "var(--color-border)" }}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--color-text-tertiary)" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="count"
            fill="#22c55e"
            radius={[4, 4, 0, 0]}
            maxBarSize={50}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
