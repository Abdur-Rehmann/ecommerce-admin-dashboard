import type { Order, Product, StockStatus } from "./types";

export function formatCurrency(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}

export function getStockStatus(product: Product, lowStockThreshold = 10): StockStatus {
  if (product.stock <= 0) return "Out of Stock";
  if (product.stock <= lowStockThreshold) return "Low Stock";
  return "In Stock";
}

export function getOrderItemCount(order: Order) {
  return order.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getMonthlyRevenue(orders: Order[]) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const data = months.map((month) => ({ month, revenue: 0, orders: 0 }));

  orders.forEach((order) => {
    const date = new Date(order.date);
    const index = date.getMonth();
    if (order.status !== "Cancelled" && order.paymentStatus !== "Failed") {
      data[index].revenue += order.total;
      data[index].orders += 1;
    }
  });

  return data;
}

export function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
}

export function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
