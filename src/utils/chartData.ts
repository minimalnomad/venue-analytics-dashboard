import type { Order } from "../types/venue";

export interface DailyData {
  date: string; // "Jan 15"
  fullDate: string; // "2026-01-15"
  revenue: number;
  orders: number;
  covers: number;
}

export interface HourlyHeatmapData {
  day: number; // 0=Sun, 6=Sat
  hour: number; // 0-23
  value: number; // order count
}

export function aggregateByDay(orders: Order[], days: number): DailyData[] {
  const now = new Date();
  const result: DailyData[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    date.setHours(0, 0, 0, 0);

    const nextDate = new Date(date);
    nextDate.setDate(date.getDate() + 1);

    const dayOrders = orders.filter(
      (o) => o.timestamp >= date && o.timestamp < nextDate,
    );

    const dateLabel = new Intl.DateTimeFormat("en-AU", {
      day: "numeric",
      month: "short",
    }).format(date);

    const fullDate = date.toISOString().split("T")[0];

    result.push({
      date: dateLabel,
      fullDate,
      revenue: dayOrders.reduce((sum, o) => sum + o.total, 0),
      orders: dayOrders.length,
      covers: dayOrders.reduce((sum, o) => sum + o.covers, 0),
    });
  }

  return result;
}

export function aggregateByHour(orders: Order[]): HourlyHeatmapData[] {
  // 7 days x 24 hours grid
  const grid: HourlyHeatmapData[] = [];

  for (let day = 0; day < 7; day++) {
    for (let hour = 0; hour < 24; hour++) {
      grid.push({ day, hour, value: 0 });
    }
  }

  orders.forEach((order) => {
    const day = order.timestamp.getDay();
    const hour = order.timestamp.getHours();
    const cell = grid.find((g) => g.day === day && g.hour === hour);
    if (cell) cell.value += 1;
  });

  return grid;
}
