import type { CouponStatus, OrderStatus, PaymentStatus, ProductStatus, StockStatus } from "@/lib/types";
import { classNames } from "@/lib/utils";

type BadgeStatus = ProductStatus | StockStatus | OrderStatus | PaymentStatus | CouponStatus | "VIP" | "Active" | "New" | "Draft" | "Archived";

const colorMap: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  VIP: "bg-purple-50 text-purple-700 ring-purple-100",
  New: "bg-blue-50 text-blue-700 ring-blue-100",
  Draft: "bg-slate-100 text-slate-700 ring-slate-200",
  Archived: "bg-stone-100 text-stone-700 ring-stone-200",
  Paused: "bg-amber-50 text-amber-700 ring-amber-100",
  Expired: "bg-rose-50 text-rose-700 ring-rose-100",
  "In Stock": "bg-emerald-50 text-emerald-700 ring-emerald-100",
  "Low Stock": "bg-amber-50 text-amber-700 ring-amber-100",
  "Out of Stock": "bg-rose-50 text-rose-700 ring-rose-100",
  Pending: "bg-amber-50 text-amber-700 ring-amber-100",
  Processing: "bg-blue-50 text-blue-700 ring-blue-100",
  Shipped: "bg-indigo-50 text-indigo-700 ring-indigo-100",
  Delivered: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Cancelled: "bg-rose-50 text-rose-700 ring-rose-100",
  Refunded: "bg-slate-100 text-slate-700 ring-slate-200",
  Paid: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Failed: "bg-rose-50 text-rose-700 ring-rose-100"
};

export function StatusBadge({ status }: { status: BadgeStatus }) {
  return <span className={classNames("badge ring-1", colorMap[status] ?? "bg-slate-100 text-slate-700 ring-slate-200")}>{status}</span>;
}
