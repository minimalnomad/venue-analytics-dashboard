import { useState } from "react";
import { useVenueData } from "../../hooks/useVenueData";
import {
  formatCurrency,
  formatCurrencyDecimal,
} from "../../utils/formatCurrency";
import { aggregateByDay, aggregateByHour } from "../../utils/chartData";
import KPICard from "./KPICard";
import TimeRangeSelector from "./TimeRangeSelector";
import RevenueChart from "../charts/RevenueChart";

import PeakHoursHeatmap from "../charts/PeakHoursHeatmap";
import OrdersChart from "../charts/OrdersChart";

export default function OverviewPage() {
  const { orders, loading, getDashboardData } = useVenueData();
  const [timeRange, setTimeRange] = useState(30);

  const data = getDashboardData();
  const dailyData = aggregateByDay(orders, timeRange);
  const hourlyData = aggregateByHour(orders);

  return (
    <div className="space-y-6">
      {/* Header + Time Range */}
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-lg font-semibold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Overview
          </h2>
          <p
            className="text-sm mt-0.5"
            style={{ color: "var(--color-text-secondary)" }}
          >
            The Golden Wattle — Fortitude Valley, Brisbane
          </p>
        </div>
        <TimeRangeSelector value={timeRange} onChange={setTimeRange} />
      </div>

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

      {/* Charts */}
      <RevenueChart data={dailyData} loading={loading} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <OrdersChart data={dailyData} loading={loading} />
        <PeakHoursHeatmap data={hourlyData} loading={loading} />
      </div>
    </div>
  );
}
