import { useState } from "react";
import { useDealsData } from "../../hooks/useDealsData";
import DealCard from "./DealCard";
import CreateDealModal from "./CreateDealModal";
import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";
import Card from "../ui/Card";

export default function DealsPage() {
  const { activeDeals, pastDeals, loading, createDeal } = useDealsData();
  const [showModal, setShowModal] = useState(false);

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} padding="md">
            <Skeleton width="60%" height="20px" className="mb-3" />
            <Skeleton width="40%" height="32px" className="mb-3" />
            <Skeleton width="100%" height="8px" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2
          className="text-lg font-semibold"
          style={{ color: "var(--color-text-primary)" }}
        >
          Deals & Promotions
        </h2>
        <Button onClick={() => setShowModal(true)}>+ New Deal</Button>
      </div>

      {/* Active Deals */}
      <div>
        <p
          className="text-sm font-medium mb-3"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Active ({activeDeals.length})
        </p>
        {activeDeals.length === 0 ? (
          <Card padding="md">
            <p
              className="text-sm text-center py-4"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              No active deals. Create one to attract more customers!
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        )}
      </div>

      {/* Past Deals */}
      {pastDeals.length > 0 && (
        <div>
          <p
            className="text-sm font-medium mb-3"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Past ({pastDeals.length})
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pastDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </div>
      )}

      {/* Create Deal Modal */}
      <CreateDealModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onCreate={createDeal}
      />
    </div>
  );
}
