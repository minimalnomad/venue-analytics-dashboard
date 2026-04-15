import type { Deal } from "../../types/venue";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import { formatDate } from "../../utils/formatData";

interface DealCardProps {
  deal: Deal;
}

export default function DealCard({ deal }: DealCardProps) {
  const redemptionRate =
    deal.maxRedemptions > 0
      ? (deal.currentRedemptions / deal.maxRedemptions) * 100
      : 0;

  return (
    <Card padding="md">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p
            className="font-medium text-sm"
            style={{ color: "var(--color-text-primary)" }}
          >
            {deal.name}
          </p>
          <p
            className="text-xs mt-0.5"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {formatDate(deal.startDate)} — {formatDate(deal.endDate)}
          </p>
        </div>
        <Badge variant={deal.isActive ? "success" : "default"}>
          {deal.isActive ? "Active" : "Ended"}
        </Badge>
      </div>

      {/* Discount */}
      <div className="flex items-center gap-4 mb-3">
        <div
          className="text-2xl font-semibold"
          style={{ color: "var(--color-accent)" }}
        >
          {deal.discountPercent}% off
        </div>
      </div>

      {/* Redemption progress bar */}
      <div>
        <div className="flex justify-between text-xs mb-1">
          <span style={{ color: "var(--color-text-secondary)" }}>
            Redemptions
          </span>
          <span style={{ color: "var(--color-text-primary)" }}>
            {deal.currentRedemptions} / {deal.maxRedemptions}
          </span>
        </div>
        <div
          className="w-full h-2 rounded-full overflow-hidden"
          style={{ backgroundColor: "var(--color-bg-secondary)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${Math.min(redemptionRate, 100)}%`,
              backgroundColor:
                redemptionRate > 80
                  ? "var(--color-danger)"
                  : "var(--color-accent)",
            }}
          />
        </div>
      </div>
    </Card>
  );
}
