import Card from "../ui/Card";
import Badge from "../ui/Badge";

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Today's Revenue", value: "$2,847", change: "+12.5%" },
          { label: "Orders", value: "64", change: "+8.2%" },
          { label: "Covers", value: "142", change: "+5.1%" },
          { label: "Avg Spend", value: "$20.05", change: "-2.3%" },
        ].map((kpi) => (
          <Card key={kpi.label} padding="md">
            <p
              className="text-xs font-medium mb-1"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {kpi.label}
            </p>
            <p
              className="text-2xl font-semibold"
              style={{ color: "var(--color-text-primary)" }}
            >
              {kpi.value}
            </p>
            <Badge variant={kpi.change.startsWith("+") ? "success" : "danger"}>
              {kpi.change} vs last week
            </Badge>
          </Card>
        ))}
      </div>

      {/* Placeholder for charts */}
      <Card padding="lg">
        <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
          📈 Revenue chart goes here (Day 3)
        </p>
        <div
          className="mt-4 h-64 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: "var(--color-bg-secondary)" }}
        >
          <span style={{ color: "var(--color-text-tertiary)" }}>
            Chart placeholder
          </span>
        </div>
      </Card>
    </div>
  );
}
