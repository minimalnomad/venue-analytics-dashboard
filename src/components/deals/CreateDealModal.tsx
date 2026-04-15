import { useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";

interface CreateDealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: {
    name: string;
    discountPercent: number;
    startDate: Date;
    endDate: Date;
    maxRedemptions: number;
  }) => Promise<void>;
}

export default function CreateDealModal({
  isOpen,
  onClose,
  onCreate,
}: CreateDealModalProps) {
  const [name, setName] = useState("");
  const [discount, setDiscount] = useState(20);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [maxRedemptions, setMaxRedemptions] = useState(100);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setError("");

    if (!name.trim()) {
      setError("Deal name is required");
      return;
    }
    if (!startDate || !endDate) {
      setError("Start and end dates are required");
      return;
    }
    if (new Date(endDate) <= new Date(startDate)) {
      setError("End date must be after start date");
      return;
    }

    setIsSubmitting(true);
    try {
      await onCreate({
        name: name.trim(),
        discountPercent: discount,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        maxRedemptions,
      });
      // Reset form
      setName("");
      setDiscount(20);
      setStartDate("");
      setEndDate("");
      setMaxRedemptions(100);
      onClose();
    } catch {
      setError("Failed to create deal. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    backgroundColor: "var(--color-bg-secondary)",
    border: "1px solid var(--color-border)",
    color: "var(--color-text-primary)",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md">
        <Card padding="lg">
          <h3
            className="text-lg font-semibold mb-4"
            style={{ color: "var(--color-text-primary)" }}
          >
            Create New Deal
          </h3>

          <div className="space-y-4">
            {/* Deal Name */}
            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Deal Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Happy Hour — 30% off drinks"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={inputStyle}
              />
            </div>

            {/* Discount */}
            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Discount: {discount}%
              </label>
              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
                className="w-full"
              />
              <div
                className="flex justify-between text-xs mt-1"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                <span>5%</span>
                <span>50%</span>
              </div>
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                  style={inputStyle}
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Max Redemptions */}
            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Max Redemptions
              </label>
              <input
                type="number"
                value={maxRedemptions}
                onChange={(e) => setMaxRedemptions(Number(e.target.value))}
                min="1"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={inputStyle}
              />
            </div>

            {/* Error */}
            {error && (
              <p
                className="text-sm px-3 py-2 rounded-lg"
                style={{
                  backgroundColor: "var(--color-danger-bg)",
                  color: "var(--color-danger)",
                }}
              >
                {error}
              </p>
            )}

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <Button variant="secondary" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? "Creating..." : "Create Deal"}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
