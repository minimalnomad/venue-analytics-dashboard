import type { Order } from "../types/venue";

export function calculateRevenue(orders: Order[]): number {
  return orders.reduce((sum, order) => sum + order.total, 0);
}

export function calculateCovers(orders: Order[]): number {
  return orders.reduce((sum, order) => sum + order.covers, 0);
}

export function calculateAvgSpend(orders: Order[]): number {
  const covers = calculateCovers(orders);
  if (covers === 0) return 0;
  return calculateRevenue(orders) / covers;
}

export function calculateChangePercent(
  current: number,
  previous: number,
): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

export function filterOrdersByDateRange(
  orders: Order[],
  startDate: Date,
  endDate: Date,
): Order[] {
  return orders.filter(
    (order) => order.timestamp >= startDate && order.timestamp <= endDate,
  );
}

export function getStartOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function getEndOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
}
