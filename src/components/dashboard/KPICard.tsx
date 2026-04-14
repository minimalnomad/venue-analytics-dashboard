import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Skeleton from "../ui/Skeleton";

interface KPICardProps {
  label: string;
  value: string;
  changePercent: number;
  loading?: boolean;
}

export default function KPICard({
  label,
  value,
  changePercent,
  loading = false,
}: KPICardProps) {
  if (loading) {
    return (
      <Card padding="md">
        <Skeleton width="60%" height="14px" className="mb-2" />
        <Skeleton width="80%" height="32px" className="mb-2" />
        <Skeleton width="50%" height="20px" />
      </Card>
    );
  }

  const isPositive = changePercent >= 0;
  const changeText = `${isPositive ? "+" : ""}${changePercent.toFixed(1)}%`;

  return (
    <Card padding="md">
      <p
        className="text-xs font-medium mb-1"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {label}
      </p>
      <p
        className="text-2xl font-semibold mb-1.5"
        style={{ color: "var(--color-text-primary)" }}
      >
        {value}
      </p>
      <Badge variant={isPositive ? "success" : "danger"}>
        {changeText} vs last week
      </Badge>
    </Card>
  );
}
