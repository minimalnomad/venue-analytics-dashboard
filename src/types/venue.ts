export interface Venue {
  id: string;
  name: string;
  location: string;
  ownerId: string;
  createdAt: Date;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  timestamp: Date;
  items: OrderItem[];
  total: number;
  covers: number;
  customerId: string;
  dealId: string | null;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  firstVisit: Date;
  lastVisit: Date;
  totalVisits: number;
  totalSpend: number;
}

export interface Deal {
  id: string;
  name: string;
  discountPercent: number;
  startDate: Date;
  endDate: Date;
  maxRedemptions: number;
  currentRedemptions: number;
  isActive: boolean;
}

export interface KPIData {
  value: number;
  previousValue: number;
  changePercent: number;
}

export interface DashboardData {
  revenue: KPIData;
  orders: KPIData;
  covers: KPIData;
  avgSpend: KPIData;
}
