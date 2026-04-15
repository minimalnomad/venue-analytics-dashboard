import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { DailyData } from "../../utils/chartData";
import Card from "../ui/Card";
import Skeleton from "../ui/Skeleton";

interface OrdersChartProps {
  data: DailyData[];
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
      <p style={{ color: "#3b82f6" }}>{payload[0].value} orders</p>
    </div>
  );
}

export default function OrdersChart({
  data,
  loading = false,
}: OrdersChartProps) {
  if (loading) {
    return (
      <Card padding="lg">
        <Skeleton width="100px" height="20px" className="mb-4" />
        <Skeleton width="100%" height="256px" />
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <p
        className="text-sm font-medium mb-4"
        style={{ color: "var(--color-text-primary)" }}
      >
        Daily Orders
      </p>
      <ResponsiveContainer width="100%" height={256}>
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
            dataKey="date"
            tick={{ fontSize: 11, fill: "var(--color-text-tertiary)" }}
            tickLine={false}
            axisLine={{ stroke: "var(--color-border)" }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--color-text-tertiary)" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="orders"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
