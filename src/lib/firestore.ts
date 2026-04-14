import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  Timestamp,
  type DocumentData,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Order, Customer, Deal } from "../types/venue";

const VENUE_ID = "demo-venue";

// ========================================
// Orders
// ========================================

export function subscribeToOrders(
  startDate: Date,
  endDate: Date,
  callback: (orders: Order[]) => void,
) {
  const ordersRef = collection(db, "venues", VENUE_ID, "orders");
  const q = query(
    ordersRef,
    where("timestamp", ">=", Timestamp.fromDate(startDate)),
    where("timestamp", "<=", Timestamp.fromDate(endDate)),
    orderBy("timestamp", "desc"),
  );

  return onSnapshot(q, (snapshot) => {
    const orders: Order[] = snapshot.docs.map((doc) => {
      const data = doc.data() as DocumentData;
      return {
        id: doc.id,
        timestamp: data.timestamp.toDate(),
        items: data.items,
        total: data.total,
        covers: data.covers,
        customerId: data.customerId,
        dealId: data.dealId,
      };
    });
    callback(orders);
  });
}

// ========================================
// Customers
// ========================================

export function subscribeToCustomers(
  callback: (customers: Customer[]) => void,
) {
  const customersRef = collection(db, "venues", VENUE_ID, "customers");
  const q = query(customersRef, orderBy("totalSpend", "desc"));

  return onSnapshot(q, (snapshot) => {
    const customers: Customer[] = snapshot.docs.map((doc) => {
      const data = doc.data() as DocumentData;
      return {
        id: doc.id,
        name: data.name,
        email: data.email,
        firstVisit: data.firstVisit.toDate(),
        lastVisit: data.lastVisit.toDate(),
        totalVisits: data.totalVisits,
        totalSpend: data.totalSpend,
      };
    });
    callback(customers);
  });
}

// ========================================
// Deals
// ========================================

export function subscribeToDeals(callback: (deals: Deal[]) => void) {
  const dealsRef = collection(db, "venues", VENUE_ID, "deals");

  return onSnapshot(dealsRef, (snapshot) => {
    const deals: Deal[] = snapshot.docs.map((doc) => {
      const data = doc.data() as DocumentData;
      return {
        id: doc.id,
        name: data.name,
        discountPercent: data.discountPercent,
        startDate: data.startDate.toDate(),
        endDate: data.endDate.toDate(),
        maxRedemptions: data.maxRedemptions,
        currentRedemptions: data.currentRedemptions,
        isActive: data.isActive,
      };
    });
    callback(deals);
  });
}
