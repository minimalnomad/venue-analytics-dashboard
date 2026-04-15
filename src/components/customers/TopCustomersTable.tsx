import type { Customer } from "../../types/venue";
import { formatCurrency } from "../../utils/formatCurrency";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Skeleton from "../ui/Skeleton";
import { formatDate } from "../../utils/formatData";

interface TopCustomersTableProps {
  customers: Customer[];
  loading?: boolean;
}

export default function TopCustomersTable({
  customers,
  loading = false,
}: TopCustomersTableProps) {
  if (loading) {
    return (
      <Card padding="lg">
        <Skeleton width="130px" height="20px" className="mb-4" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} width="100%" height="48px" className="mb-2" />
        ))}
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <p
        className="text-sm font-medium mb-4"
        style={{ color: "var(--color-text-primary)" }}
      >
        Top Customers
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr
              style={{
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              {["Name", "Visits", "Total Spend", "Last Visit"].map((header) => (
                <th
                  key={header}
                  className="text-left py-2 px-3 font-medium"
                  style={{ color: "var(--color-text-tertiary)" }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, i) => (
              <tr
                key={customer.id}
                className="transition-colors"
                style={{
                  borderBottom: "1px solid var(--color-border)",
                }}
              >
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium"
                      style={{
                        backgroundColor: "var(--color-accent-bg)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {i + 1}
                    </div>
                    <span style={{ color: "var(--color-text-primary)" }}>
                      {customer.name}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-3">
                  <Badge
                    variant={customer.totalVisits > 5 ? "success" : "default"}
                  >
                    {customer.totalVisits} visits
                  </Badge>
                </td>
                <td
                  className="py-3 px-3 font-medium"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {formatCurrency(customer.totalSpend)}
                </td>
                <td
                  className="py-3 px-3"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {formatDate(customer.lastVisit)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
