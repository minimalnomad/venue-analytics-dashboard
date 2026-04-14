import { useVenueData } from "../../hooks/useVenueData";
import {
  formatCurrency,
  formatCurrencyDecimal,
} from "../../utils/formatCurrency";
import KPICard from "./KPICard";
import Card from "../ui/Card";

export default function OverviewPage() {
  const { loading, getDashboardData } = useVenueData();
  const data = getDashboardData();

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Today's Revenue"
          value={formatCurrency(data.revenue.value)}
          changePercent={data.revenue.changePercent}
          loading={loading}
        />
        <KPICard
          label="Orders"
          value={String(data.orders.value)}
          changePercent={data.orders.changePercent}
          loading={loading}
        />
        <KPICard
          label="Covers"
          value={String(data.covers.value)}
          changePercent={data.covers.changePercent}
          loading={loading}
        />
        <KPICard
          label="Avg Spend"
          value={formatCurrencyDecimal(data.avgSpend.value)}
          changePercent={data.avgSpend.changePercent}
          loading={loading}
        />
      </div>

      {/* Placeholder for charts (Day 3) */}
      <Card padding="lg">
        <p
          className="text-sm font-medium mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          📈 Revenue Trend
        </p>
        <div
          className="h-64 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: "var(--color-bg-secondary)" }}
        >
          <span style={{ color: "var(--color-text-tertiary)" }}>
            Chart coming in Day 3
          </span>
        </div>
      </Card>

      <Card padding="lg">
        <p
          className="text-sm font-medium mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          🔥 Peak Hours
        </p>
        <div
          className="h-48 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: "var(--color-bg-secondary)" }}
        >
          <span style={{ color: "var(--color-text-tertiary)" }}>
            Heatmap coming in Day 3
          </span>
        </div>
      </Card>
    </div>
  );
}
