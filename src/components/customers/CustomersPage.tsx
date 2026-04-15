import { useCustomerData } from "../../hooks/useCustomerData";
import KPICard from "../dashboard/KPICard";
import CustomerSegmentChart from "./CustomerSegmentChart";
import SpendDistributionChart from "./SpendDistributionChart";
import TopCustomersTable from "./TopCustomersTable";

export default function CustomersPage() {
  const {
    loading,
    totalCustomers,
    getSegments,
    getSpendBuckets,
    getTopCustomers,
  } = useCustomerData();

  const segments = getSegments();
  const returning = segments.find((s) => s.label === "Returning")?.value || 0;
  const retentionRate =
    totalCustomers > 0 ? (returning / totalCustomers) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <h2
        className="text-lg font-semibold"
        style={{ color: "var(--color-text-primary)" }}
      >
        Customer Insights
      </h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <KPICard
          label="Total Customers"
          value={String(totalCustomers)}
          changePercent={0}
          loading={loading}
        />
        <KPICard
          label="Returning Rate"
          value={`${retentionRate.toFixed(0)}%`}
          changePercent={0}
          loading={loading}
        />
        <KPICard
          label="Avg Visits"
          value={
            totalCustomers > 0
              ? segments.reduce((sum, s) => sum + s.value, 0) > 0
                ? ((returning / totalCustomers) * 10).toFixed(1)
                : "0"
              : "0"
          }
          changePercent={0}
          loading={loading}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CustomerSegmentChart data={segments} loading={loading} />
        <SpendDistributionChart data={getSpendBuckets()} loading={loading} />
      </div>

      {/* Top Customers Table */}
      <TopCustomersTable customers={getTopCustomers()} loading={loading} />
    </div>
  );
}
