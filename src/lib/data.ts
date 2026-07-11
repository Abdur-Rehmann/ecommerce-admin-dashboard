import type { Activity, Coupon, Customer, DashboardState, Order, Product, StoreSettings } from "./types";

export const initialProducts: Product[] = [
  {
    id: "PRD-1001",
    name: "Aurora Smart Watch",
    sku: "AUR-SW-42",
    category: "Electronics",
    price: 149,
    cost: 82,
    stock: 48,
    status: "Active",
    featured: true,
    image: "⌚",
    createdAt: "2026-01-08"
  },
  {
    id: "PRD-1002",
    name: "Minimal Desk Lamp",
    sku: "MIN-LMP-02",
    category: "Home Decor",
    price: 64,
    cost: 31,
    stock: 12,
    status: "Active",
    featured: false,
    image: "💡",
    createdAt: "2026-02-14"
  },
  {
    id: "PRD-1003",
    name: "Urban Travel Backpack",
    sku: "URB-BAG-18",
    category: "Accessories",
    price: 89,
    cost: 44,
    stock: 7,
    status: "Active",
    featured: true,
    image: "🎒",
    createdAt: "2026-03-03"
  },
  {
    id: "PRD-1004",
    name: "Classic Cotton Hoodie",
    sku: "CLS-HOD-BLK",
    category: "Apparel",
    price: 58,
    cost: 25,
    stock: 0,
    status: "Draft",
    featured: false,
    image: "🧥",
    createdAt: "2026-03-28"
  },
  {
    id: "PRD-1005",
    name: "Ceramic Dinner Set",
    sku: "CER-DIN-12",
    category: "Kitchen",
    price: 116,
    cost: 63,
    stock: 24,
    status: "Active",
    featured: true,
    image: "🍽️",
    createdAt: "2026-04-10"
  },
  {
    id: "PRD-1006",
    name: "Noise Control Headphones",
    sku: "NCH-PRO-01",
    category: "Electronics",
    price: 199,
    cost: 109,
    stock: 16,
    status: "Active",
    featured: true,
    image: "🎧",
    createdAt: "2026-05-01"
  },
  {
    id: "PRD-1007",
    name: "Reusable Water Bottle",
    sku: "ECO-BTL-750",
    category: "Fitness",
    price: 29,
    cost: 11,
    stock: 94,
    status: "Active",
    featured: false,
    image: "🥤",
    createdAt: "2026-05-18"
  },
  {
    id: "PRD-1008",
    name: "Wireless Charging Pad",
    sku: "WCP-QI-15",
    category: "Electronics",
    price: 39,
    cost: 16,
    stock: 5,
    status: "Active",
    featured: false,
    image: "🔋",
    createdAt: "2026-06-04"
  }
];

export const initialOrders: Order[] = [
  {
    id: "ORD-9001",
    customerName: "Sarah Khan",
    customerEmail: "sarah@example.com",
    city: "London",
    date: "2026-01-12",
    items: [
      { productId: "PRD-1001", name: "Aurora Smart Watch", quantity: 1, price: 149 },
      { productId: "PRD-1008", name: "Wireless Charging Pad", quantity: 2, price: 39 }
    ],
    total: 227,
    status: "Delivered",
    paymentStatus: "Paid"
  },
  {
    id: "ORD-9002",
    customerName: "Adam Smith",
    customerEmail: "adam@example.com",
    city: "New York",
    date: "2026-02-03",
    items: [{ productId: "PRD-1006", name: "Noise Control Headphones", quantity: 1, price: 199 }],
    total: 199,
    status: "Delivered",
    paymentStatus: "Paid"
  },
  {
    id: "ORD-9003",
    customerName: "Mina Patel",
    customerEmail: "mina@example.com",
    city: "Manchester",
    date: "2026-03-19",
    items: [
      { productId: "PRD-1003", name: "Urban Travel Backpack", quantity: 1, price: 89 },
      { productId: "PRD-1007", name: "Reusable Water Bottle", quantity: 2, price: 29 }
    ],
    total: 147,
    status: "Shipped",
    paymentStatus: "Paid"
  },
  {
    id: "ORD-9004",
    customerName: "James Wilson",
    customerEmail: "james@example.com",
    city: "Birmingham",
    date: "2026-04-26",
    items: [{ productId: "PRD-1005", name: "Ceramic Dinner Set", quantity: 1, price: 116 }],
    total: 116,
    status: "Processing",
    paymentStatus: "Paid"
  },
  {
    id: "ORD-9005",
    customerName: "Olivia Brown",
    customerEmail: "olivia@example.com",
    city: "Leeds",
    date: "2026-05-09",
    items: [{ productId: "PRD-1002", name: "Minimal Desk Lamp", quantity: 2, price: 64 }],
    total: 128,
    status: "Pending",
    paymentStatus: "Pending"
  },
  {
    id: "ORD-9006",
    customerName: "Zain Ali",
    customerEmail: "zain@example.com",
    city: "Karachi",
    date: "2026-06-21",
    items: [
      { productId: "PRD-1001", name: "Aurora Smart Watch", quantity: 1, price: 149 },
      { productId: "PRD-1006", name: "Noise Control Headphones", quantity: 1, price: 199 }
    ],
    total: 348,
    status: "Cancelled",
    paymentStatus: "Refunded"
  },
  {
    id: "ORD-9007",
    customerName: "Grace Taylor",
    customerEmail: "grace@example.com",
    city: "Dubai",
    date: "2026-07-05",
    items: [{ productId: "PRD-1003", name: "Urban Travel Backpack", quantity: 2, price: 89 }],
    total: 178,
    status: "Processing",
    paymentStatus: "Paid"
  }
];

export const initialCustomers: Customer[] = [
  { id: "CUS-101", name: "Sarah Khan", email: "sarah@example.com", phone: "+44 7700 900111", city: "London", orders: 7, totalSpent: 1420, status: "VIP", joinedAt: "2025-10-02" },
  { id: "CUS-102", name: "Adam Smith", email: "adam@example.com", phone: "+1 555 0192", city: "New York", orders: 4, totalSpent: 760, status: "Active", joinedAt: "2025-11-15" },
  { id: "CUS-103", name: "Mina Patel", email: "mina@example.com", phone: "+44 7700 900222", city: "Manchester", orders: 2, totalSpent: 289, status: "Active", joinedAt: "2026-01-23" },
  { id: "CUS-104", name: "James Wilson", email: "james@example.com", phone: "+44 7700 900333", city: "Birmingham", orders: 1, totalSpent: 116, status: "New", joinedAt: "2026-04-26" },
  { id: "CUS-105", name: "Olivia Brown", email: "olivia@example.com", phone: "+44 7700 900444", city: "Leeds", orders: 3, totalSpent: 391, status: "Active", joinedAt: "2026-02-17" },
  { id: "CUS-106", name: "Zain Ali", email: "zain@example.com", phone: "+92 300 1111111", city: "Karachi", orders: 5, totalSpent: 980, status: "VIP", joinedAt: "2025-12-05" }
];

export const initialCoupons: Coupon[] = [
  { id: "CPN-01", code: "WELCOME10", discountType: "Percentage", value: 10, usageLimit: 500, used: 182, expiryDate: "2026-12-31", status: "Active" },
  { id: "CPN-02", code: "FREESHIP", discountType: "Fixed", value: 12, usageLimit: 200, used: 74, expiryDate: "2026-09-30", status: "Active" },
  { id: "CPN-03", code: "VIP25", discountType: "Percentage", value: 25, usageLimit: 100, used: 39, expiryDate: "2026-08-15", status: "Paused" },
  { id: "CPN-04", code: "SPRING20", discountType: "Percentage", value: 20, usageLimit: 350, used: 350, expiryDate: "2026-05-30", status: "Expired" }
];

export const initialActivities: Activity[] = [
  { id: "ACT-01", title: "New order received", description: "Grace Taylor placed order ORD-9007 for $178.", time: "10 min ago", type: "order" },
  { id: "ACT-02", title: "Low stock alert", description: "Wireless Charging Pad has only 5 units left.", time: "35 min ago", type: "product" },
  { id: "ACT-03", title: "Payment confirmed", description: "Payment for ORD-9004 was successfully captured.", time: "1 hour ago", type: "payment" },
  { id: "ACT-04", title: "New customer registered", description: "James Wilson created a new customer account.", time: "3 hours ago", type: "customer" }
];

export const initialSettings: StoreSettings = {
  storeName: "A-Tech Commerce",
  supportEmail: "support@example.com",
  currency: "USD",
  lowStockThreshold: 10,
  taxRate: 8,
  shippingFee: 12
};

export const initialDashboardState: DashboardState = {
  products: initialProducts,
  orders: initialOrders,
  customers: initialCustomers,
  coupons: initialCoupons,
  activities: initialActivities,
  settings: initialSettings
};
