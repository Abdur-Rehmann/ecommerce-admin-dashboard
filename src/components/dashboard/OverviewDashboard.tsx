"use client";

import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getDashboardState } from "@/lib/storage";
import type { DashboardState } from "@/lib/types";
import { formatCurrency, formatDate, getMonthlyRevenue, getStockStatus } from "@/lib/utils";

export function OverviewDashboard() {
  const [state, setState] = useState<DashboardState | null>(null);

  useEffect(() => {
    setState(getDashboardState());
  }, []);

  const stats = useMemo(() => {
    if (!state) return null;
    const revenue = state.orders.filter((order) => order.paymentStatus === "Paid").reduce((sum, order) => sum + order.total, 0);
    const pendingOrders = state.orders.filter((order) => order.status === "Pending" || order.status === "Processing").length;
    const lowStock = state.products.filter((product) => getStockStatus(product, state.settings.lowStockThreshold) !== "In Stock").length;

    return { revenue, pendingOrders, lowStock };
  }, [state]);

  if (!state || !stats) return null;

  const monthly = getMonthlyRevenue(state.orders).filter((item) => item.revenue > 0);
  const maxRevenue = Math.max(...monthly.map((item) => item.revenue), 1);
  const recentOrders = [...state.orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
  const lowStockProducts = state.products.filter((product) => getStockStatus(product, state.settings.lowStockThreshold) !== "In Stock").slice(0, 5);

  return (
    <>
      <PageHeader
        title="Dashboard Overview"
        description="Track sales, orders, product stock, and recent store activity in one place."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Revenue" value={formatCurrency(stats.revenue, state.settings.currency)} helper="Paid orders only" icon="💰" />
        <StatCard title="Orders" value={String(state.orders.length)} helper={`${stats.pendingOrders} need attention`} icon="🧾" />
        <StatCard title="Products" value={String(state.products.length)} helper={`${stats.lowStock} stock alerts`} icon="📦" />
        <StatCard title="Customers" value={String(state.customers.length)} helper="Active customer base" icon="👥" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-950">Revenue Trend</h2>
              <p className="mt-1 text-sm text-slate-500">Monthly revenue from paid orders.</p>
            </div>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">2026</span>
          </div>
          <div className="mt-8 flex h-72 items-end gap-4 overflow-x-auto pb-2">
            {monthly.map((item) => (
              <div className="flex min-w-16 flex-1 flex-col items-center justify-end gap-3" key={item.month}>
                <div className="w-full rounded-t-2xl bg-brand-600 transition-all" style={{ height: `${Math.max((item.revenue / maxRevenue) * 220, 30)}px` }} />
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-700">{item.month}</p>
                  <p className="text-xs text-slate-400">{formatCurrency(item.revenue, state.settings.currency)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold text-slate-950">Recent Activity</h2>
          <div className="mt-5 space-y-4">
            {state.activities.map((activity) => (
              <div className="flex gap-3" key={activity.id}>
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-sm">
                  {activity.type === "order" ? "🧾" : activity.type === "product" ? "📦" : activity.type === "payment" ? "💳" : "👤"}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-950">{activity.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{activity.description}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="card overflow-hidden">
          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-950">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4">Order</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-6 py-4 font-bold text-slate-950">{order.id}</td>
                    <td className="px-6 py-4 text-slate-600">{order.customerName}</td>
                    <td className="px-6 py-4 text-slate-600">{formatDate(order.date)}</td>
                    <td className="px-6 py-4"><StatusBadge status={order.status} /></td>
                    <td className="px-6 py-4 text-right font-bold text-slate-950">{formatCurrency(order.total, state.settings.currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card overflow-hidden">
          <div className="border-b border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-950">Stock Alerts</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {lowStockProducts.map((product) => (
              <div className="flex items-center justify-between gap-4 p-5" key={product.id}>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl">{product.image}</div>
                  <div>
                    <p className="font-bold text-slate-950">{product.name}</p>
                    <p className="text-sm text-slate-500">SKU: {product.sku}</p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={getStockStatus(product, state.settings.lowStockThreshold)} />
                  <p className="mt-2 text-sm font-bold text-slate-950">{product.stock} left</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
