import { useState, useEffect } from "react";
import { subscribeToOrders } from "../lib/firestore";
import {
  calculateRevenue,
  calculateCovers,
  calculateAvgSpend,
  calculateChangePercent,
  getStartOfDay,
  getEndOfDay,
} from "../utils/calculateMetrics";
import type { Order, DashboardData } from "../types/venue";

export function useVenueData() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Subscribe to orders
  useEffect(() => {
    const now = new Date();
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(now.getDate() - 90);
    ninetyDaysAgo.setHours(0, 0, 0, 0);

    const unsubscribe = subscribeToOrders(
      ninetyDaysAgo,
      getEndOfDay(now),
      (fetchedOrders) => {
        setOrders(fetchedOrders);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, []);

  // Calculate KPIs
  const getDashboardData = (): DashboardData => {
    const today = new Date();
    const todayStart = getStartOfDay(today);
    const todayEnd = getEndOfDay(today);

    const lastWeekSameDay = new Date(today);
    lastWeekSameDay.setDate(today.getDate() - 7);
    const lastWeekStart = getStartOfDay(lastWeekSameDay);
    const lastWeekEnd = getEndOfDay(lastWeekSameDay);

    const todayOrders = orders.filter(
      (o) => o.timestamp >= todayStart && o.timestamp <= todayEnd,
    );
    const lastWeekOrders = orders.filter(
      (o) => o.timestamp >= lastWeekStart && o.timestamp <= lastWeekEnd,
    );

    const todayRevenue = calculateRevenue(todayOrders);
    const lastWeekRevenue = calculateRevenue(lastWeekOrders);

    const todayCovers = calculateCovers(todayOrders);
    const lastWeekCovers = calculateCovers(lastWeekOrders);

    const todayAvgSpend = calculateAvgSpend(todayOrders);
    const lastWeekAvgSpend = calculateAvgSpend(lastWeekOrders);

    return {
      revenue: {
        value: todayRevenue,
        previousValue: lastWeekRevenue,
        changePercent: calculateChangePercent(todayRevenue, lastWeekRevenue),
      },
      orders: {
        value: todayOrders.length,
        previousValue: lastWeekOrders.length,
        changePercent: calculateChangePercent(
          todayOrders.length,
          lastWeekOrders.length,
        ),
      },
      covers: {
        value: todayCovers,
        previousValue: lastWeekCovers,
        changePercent: calculateChangePercent(todayCovers, lastWeekCovers),
      },
      avgSpend: {
        value: todayAvgSpend,
        previousValue: lastWeekAvgSpend,
        changePercent: calculateChangePercent(todayAvgSpend, lastWeekAvgSpend),
      },
    };
  };

  return {
    orders,
    loading,
    getDashboardData,
  };
}
