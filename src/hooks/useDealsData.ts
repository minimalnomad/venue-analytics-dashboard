import { useState, useEffect } from "react";
import { subscribeToDeals } from "../lib/firestore";
import { doc, setDoc, Timestamp, collection } from "firebase/firestore";
import { db } from "../lib/firebase";
import type { Deal } from "../types/venue";

const VENUE_ID = "demo-venue";

export function useDealsData() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToDeals((fetched) => {
      setDeals(fetched);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const createDeal = async (dealData: {
    name: string;
    discountPercent: number;
    startDate: Date;
    endDate: Date;
    maxRedemptions: number;
  }) => {
    const dealsRef = collection(db, "venues", VENUE_ID, "deals");
    const newDealRef = doc(dealsRef);

    await setDoc(newDealRef, {
      name: dealData.name,
      discountPercent: dealData.discountPercent,
      startDate: Timestamp.fromDate(dealData.startDate),
      endDate: Timestamp.fromDate(dealData.endDate),
      maxRedemptions: dealData.maxRedemptions,
      currentRedemptions: 0,
      isActive: dealData.endDate > new Date(),
    });
  };

  const activeDeals = deals.filter((d) => d.isActive);
  const pastDeals = deals.filter((d) => !d.isActive);

  return {
    deals,
    activeDeals,
    pastDeals,
    loading,
    createDeal,
  };
}
