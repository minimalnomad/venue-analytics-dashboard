import { useState, useEffect } from "react";
import { subscribeToCustomers } from "../lib/firestore";
import type { Customer } from "../types/venue";

export interface CustomerSegment {
  label: string;
  value: number;
  color: string;
}

export interface SpendBucket {
  range: string;
  count: number;
}

export function useCustomerData() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToCustomers((fetched) => {
      setCustomers(fetched);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // New vs returning ratio
  const getSegments = (): CustomerSegment[] => {
    const newCustomers = customers.filter((c) => c.totalVisits <= 1).length;
    const returning = customers.filter((c) => c.totalVisits > 1).length;

    return [
      { label: "New", value: newCustomers, color: "#3b82f6" },
      { label: "Returning", value: returning, color: "#f59e0b" },
    ];
  };

  // Spend distribution buckets
  const getSpendBuckets = (): SpendBucket[] => {
    const buckets = [
      { range: "$0–50", min: 0, max: 50, count: 0 },
      { range: "$50–200", min: 50, max: 200, count: 0 },
      { range: "$200–500", min: 200, max: 500, count: 0 },
      { range: "$500–1k", min: 500, max: 1000, count: 0 },
      { range: "$1k+", min: 1000, max: Infinity, count: 0 },
    ];

    customers.forEach((c) => {
      const bucket = buckets.find(
        (b) => c.totalSpend >= b.min && c.totalSpend < b.max,
      );
      if (bucket) bucket.count += 1;
    });

    return buckets.map(({ range, count }) => ({ range, count }));
  };

  // Top 10 by total spend
  const getTopCustomers = (limit = 10): Customer[] => {
    return [...customers]
      .sort((a, b) => b.totalSpend - a.totalSpend)
      .slice(0, limit);
  };

  return {
    customers,
    loading,
    totalCustomers: customers.length,
    getSegments,
    getSpendBuckets,
    getTopCustomers,
  };
}
