import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  writeBatch,
  Timestamp,
} from "firebase/firestore";
import "dotenv/config";

// Firebase config
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const MENU_ITEMS = [
  // Mains
  { name: "Grilled Barramundi", price: 34 },
  { name: "Wagyu Burger", price: 28 },
  { name: "Salt & Pepper Squid", price: 22 },
  { name: "Chicken Parmigiana", price: 26 },
  { name: "Lamb Cutlets", price: 38 },
  { name: "Fish & Chips", price: 24 },
  { name: "Mushroom Risotto", price: 25 },
  { name: "Steak Sandwich", price: 23 },
  // Starters
  { name: "Bruschetta", price: 16 },
  { name: "Garlic Bread", price: 10 },
  { name: "Soup of the Day", price: 14 },
  { name: "Arancini Balls", price: 15 },
  // Drinks
  { name: "House Wine (glass)", price: 12 },
  { name: "Craft Beer", price: 10 },
  { name: "Espresso Martini", price: 18 },
  { name: "Soft Drink", price: 5 },
  { name: "Sparkling Water", price: 6 },
  // Desserts
  { name: "Sticky Date Pudding", price: 16 },
  { name: "Pavlova", price: 15 },
  { name: "Affogato", price: 12 },
];

const FIRST_NAMES = [
  "James",
  "Emma",
  "Liam",
  "Olivia",
  "Noah",
  "Charlotte",
  "Jack",
  "Amelia",
  "William",
  "Mia",
  "Oliver",
  "Isla",
  "Thomas",
  "Grace",
  "Harry",
  "Chloe",
  "Lucas",
  "Sophie",
  "Henry",
  "Ella",
  "Leo",
  "Ava",
  "Ethan",
  "Lily",
  "Mason",
  "Zoe",
  "Alexander",
  "Ruby",
  "Daniel",
  "Harper",
];

const LAST_NAMES = [
  "Smith",
  "Jones",
  "Williams",
  "Brown",
  "Wilson",
  "Taylor",
  "Johnson",
  "White",
  "Martin",
  "Anderson",
  "Thompson",
  "Garcia",
  "Lee",
  "Walker",
  "Hall",
  "Allen",
  "Young",
  "King",
  "Wright",
  "Scott",
];

const DEAL_TEMPLATES = [
  {
    name: "Happy Hour — 30% off drinks",
    discountPercent: 30,
    category: "drinks",
  },
  {
    name: "Early Bird — 20% off before 6pm",
    discountPercent: 20,
    category: "early",
  },
  {
    name: "Tuesday Special — 25% off mains",
    discountPercent: 25,
    category: "mains",
  },
  { name: "Lunch Deal — 15% off", discountPercent: 15, category: "lunch" },
  { name: "Weekend Brunch — 10% off", discountPercent: 10, category: "brunch" },
];

// ========================================
// Helper functions
// ========================================

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomChoices<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Day of week order volume weight
function getDayWeight(dayOfWeek: number): number {
  const weights: Record<number, number> = {
    0: 0.6, // Sunday
    1: 0.5, // Monday
    2: 0.6, // Tuesday
    3: 0.7, // Wednesday
    4: 0.8, // Thursday
    5: 1.0, // Friday
    6: 1.0, // Saturday
  };
  return weights[dayOfWeek] ?? 0.7;
}

// Hour of day order probability
function getHourWeight(hour: number): number {
  if (hour >= 11 && hour <= 14) return 0.8; // Lunch
  if (hour >= 17 && hour <= 21) return 1.0; // Dinner
  if (hour >= 15 && hour <= 16) return 0.3; // Afternoon lull
  return 0.1; // Off hours
}

// ========================================
// Main seed function
// ========================================

async function seed() {
  console.log("🌱 Starting data seed...\n");

  const VENUE_ID = "demo-venue";
  const DAYS_TO_SEED = 90;
  const BASE_ORDERS_PER_DAY = 45; // 평균

  // 1. Create venue document
  console.log("📍 Creating venue...");
  await setDoc(doc(db, "venues", VENUE_ID), {
    name: "The Golden Wattle",
    location: "Fortitude Valley, Brisbane",
    ownerId: "demo-user",
    createdAt: Timestamp.now(),
  });

  // 2. Create customers
  console.log("👥 Creating customers...");
  const customers: { id: string; name: string; email: string }[] = [];

  for (let i = 0; i < 50; i++) {
    const firstName = randomChoice(FIRST_NAMES);
    const lastName = randomChoice(LAST_NAMES);
    const id = `customer-${String(i + 1).padStart(3, "0")}`;
    const name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`;

    customers.push({ id, name, email });

    await setDoc(doc(db, "venues", VENUE_ID, "customers", id), {
      name,
      email,
      firstVisit: Timestamp.fromDate(
        new Date(Date.now() - randomInt(30, 90) * 86400000),
      ),
      lastVisit: Timestamp.fromDate(new Date()),
      totalVisits: 0,
      totalSpend: 0,
    });
  }

  // 3. Create deals
  console.log("🏷️ Creating deals...");
  const deals: {
    id: string;
    discountPercent: number;
    startDate: Date;
    endDate: Date;
  }[] = [];

  for (let i = 0; i < DEAL_TEMPLATES.length; i++) {
    const template = DEAL_TEMPLATES[i];
    const id = `deal-${String(i + 1).padStart(3, "0")}`;
    const startDate = new Date(Date.now() - randomInt(30, 80) * 86400000);
    const endDate = new Date(
      startDate.getTime() + randomInt(14, 60) * 86400000,
    );
    const isActive = endDate > new Date();

    deals.push({
      id,
      discountPercent: template.discountPercent,
      startDate,
      endDate,
    });

    await setDoc(doc(db, "venues", VENUE_ID, "deals", id), {
      name: template.name,
      discountPercent: template.discountPercent,
      startDate: Timestamp.fromDate(startDate),
      endDate: Timestamp.fromDate(endDate),
      maxRedemptions: randomInt(50, 200),
      currentRedemptions: 0,
      isActive,
    });
  }

  // 4. Create orders
  console.log("🧾 Creating orders (90 days)...");
  let totalOrders = 0;
  let batchCount = 0;
  let batch = writeBatch(db);
  let batchSize = 0;

  // Customer stats
  const customerStats: Record<
    string,
    { visits: number; spend: number; lastVisit: Date }
  > = {};

  // Deal redemptions
  const dealRedemptions: Record<string, number> = {};

  for (let dayOffset = DAYS_TO_SEED; dayOffset >= 0; dayOffset--) {
    const date = new Date();
    date.setDate(date.getDate() - dayOffset);
    date.setHours(0, 0, 0, 0);

    const dayOfWeek = date.getDay();
    const dayWeight = getDayWeight(dayOfWeek);

    // Randomness + day weight
    const ordersToday = Math.round(
      BASE_ORDERS_PER_DAY * dayWeight * (0.8 + Math.random() * 0.4),
    );

    for (let i = 0; i < ordersToday; i++) {
      // Random time based on weight
      let hour: number;
      const r = Math.random();
      if (r < 0.35) {
        hour = randomInt(11, 14); // Lunch
      } else if (r < 0.85) {
        hour = randomInt(17, 21); // Dinner
      } else {
        hour = randomInt(15, 16); // Afternoon
      }
      const minute = randomInt(0, 59);

      const orderDate = new Date(date);
      orderDate.setHours(hour, minute, randomInt(0, 59));

      // Random menu items
      const itemCount = randomInt(1, 5);
      const selectedItems = randomChoices(MENU_ITEMS, itemCount);
      const items = selectedItems.map((item) => ({
        name: item.name,
        quantity: randomInt(1, 2),
        price: item.price,
      }));

      let total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );

      // Apply deal 20% probability
      let dealId: string | null = null;
      const activeDeal = deals.find(
        (d) => orderDate >= d.startDate && orderDate <= d.endDate,
      );
      if (activeDeal && Math.random() < 0.2) {
        dealId = activeDeal.id;
        total = Math.round(total * (1 - activeDeal.discountPercent / 100));
        dealRedemptions[dealId] = (dealRedemptions[dealId] || 0) + 1;
      }

      const covers = randomInt(1, 4);
      const customer = randomChoice(customers);
      const orderId = `order-${dayOffset}-${String(i).padStart(3, "0")}`;

      // Customer stats
      if (!customerStats[customer.id]) {
        customerStats[customer.id] = {
          visits: 0,
          spend: 0,
          lastVisit: orderDate,
        };
      }
      customerStats[customer.id].visits += 1;
      customerStats[customer.id].spend += total;
      if (orderDate > customerStats[customer.id].lastVisit) {
        customerStats[customer.id].lastVisit = orderDate;
      }

      const orderRef = doc(db, "venues", VENUE_ID, "orders", orderId);
      batch.set(orderRef, {
        timestamp: Timestamp.fromDate(orderDate),
        items,
        total,
        covers,
        customerId: customer.id,
        dealId,
      });

      batchSize++;
      totalOrders++;

      // Firestore batch limit
      if (batchSize >= 450) {
        await batch.commit();
        batchCount++;
        console.log(
          `  📦 Batch ${batchCount} committed (${totalOrders} orders so far)`,
        );
        batch = writeBatch(db);
        batchSize = 0;
      }
    }
  }

  // Commit remaining batch
  if (batchSize > 0) {
    await batch.commit();
    batchCount++;
    console.log(
      `  📦 Batch ${batchCount} committed (${totalOrders} orders total)`,
    );
  }

  // 5. Update customer stats
  console.log("📊 Updating customer stats...");
  const statsBatch = writeBatch(db);
  let statsCount = 0;

  for (const [customerId, stats] of Object.entries(customerStats)) {
    const customerRef = doc(db, "venues", VENUE_ID, "customers", customerId);
    statsBatch.update(customerRef, {
      totalVisits: stats.visits,
      totalSpend: Math.round(stats.spend),
      lastVisit: Timestamp.fromDate(stats.lastVisit),
    });
    statsCount++;

    if (statsCount >= 450) {
      await statsBatch.commit();
      statsCount = 0;
    }
  }
  if (statsCount > 0) {
    await statsBatch.commit();
  }

  // 6. Update deal redemptions
  console.log("🎟️ Updating deal redemptions...");
  for (const [dealId, count] of Object.entries(dealRedemptions)) {
    await setDoc(
      doc(db, "venues", VENUE_ID, "deals", dealId),
      { currentRedemptions: count },
      { merge: true },
    );
  }

  console.log("\n✅ Seed complete!");
  console.log(`   📍 1 venue: The Golden Wattle`);
  console.log(`   👥 ${customers.length} customers`);
  console.log(`   🧾 ${totalOrders} orders (${DAYS_TO_SEED} days)`);
  console.log(`   🏷️ ${deals.length} deals`);
  console.log(`   📦 ${batchCount} Firestore batches`);
}

seed().catch(console.error);
