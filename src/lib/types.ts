export type ProductStatus = "Active" | "Draft" | "Archived";
export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";
export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled" | "Refunded";
export type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded";
export type CouponStatus = "Active" | "Paused" | "Expired";

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  status: ProductStatus;
  featured: boolean;
  image: string;
  createdAt: string;
};

export type OrderItem = {
  productId: string;
  name: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  customerName: string;
  customerEmail: string;
  city: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  orders: number;
  totalSpent: number;
  status: "Active" | "VIP" | "New";
  joinedAt: string;
};

export type Coupon = {
  id: string;
  code: string;
  discountType: "Percentage" | "Fixed";
  value: number;
  usageLimit: number;
  used: number;
  expiryDate: string;
  status: CouponStatus;
};

export type Activity = {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "order" | "product" | "customer" | "payment";
};

export type StoreSettings = {
  storeName: string;
  supportEmail: string;
  currency: string;
  lowStockThreshold: number;
  taxRate: number;
  shippingFee: number;
};

export type DashboardState = {
  products: Product[];
  orders: Order[];
  customers: Customer[];
  coupons: Coupon[];
  activities: Activity[];
  settings: StoreSettings;
};
