"use client";

import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDashboardState } from "@/lib/storage";
import type { DashboardState } from "@/lib/types";
import { formatCurrency, getMonthlyRevenue } from "@/lib/utils";

export function AnalyticsDashboard() {
  const [state, setState] = useState<DashboardState | null>(null);

  useEffect(() => {
    setState(getDashboardState());
  }, []);

  const analytics = useMemo(() => {
    if (!state) return null;
    const revenue = state.orders.filter((order) => order.paymentStatus === "Paid").reduce((sum, order) => sum + order.total, 0);
    const cost = state.products.reduce((sum, product) => sum + product.cost * product.stock, 0);
    const avgOrder = state.orders.length ? revenue / state.orders.length : 0;
    const conversion = 4.8;
    const categorySales = state.products.reduce<Record<string, number>>((acc, product) => {
      acc[product.category] = (acc[product.category] ?? 0) + product.price * Math.max(product.stock, 1);
      return acc;
    }, {});
    return { revenue, cost, avgOrder, conversion, categorySales };
  }, [state]);

  if (!state || !analytics) return null;

  const monthly = getMonthlyRevenue(state.orders);
  const maxRevenue = Math.max(...monthly.map((item) => item.revenue), 1);
  const categoryEntries = Object.entries(analytics.categorySales).sort((a, b) => b[1] - a[1]);
  const maxCategory = Math.max(...categoryEntries.map((item) => item[1]), 1);

  return (
    <>
      <PageHeader title="Analytics" description="View revenue, category performance, order volume, average order value, and conversion metrics." />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div className="card p-6"><p className="text-sm font-medium text-slate-500">Net Revenue</p><h3 className="mt-3 text-3xl font-bold text-slate-950">{formatCurrency(analytics.revenue, state.settings.currency)}</h3><p className="mt-3 text-sm text-emerald-600">+18% vs last period</p></div>
        <div className="card p-6"><p className="text-sm font-medium text-slate-500">Avg. Order Value</p><h3 className="mt-3 text-3xl font-bold text-slate-950">{formatCurrency(analytics.avgOrder, state.settings.currency)}</h3><p className="mt-3 text-sm text-emerald-600">Healthy basket size</p></div>
        <div className="card p-6"><p className="text-sm font-medium text-slate-500">Conversion Rate</p><h3 className="mt-3 text-3xl font-bold text-slate-950">{analytics.conversion}%</h3><p className="mt-3 text-sm text-emerald-600">+0.7% improved</p></div>
        <div className="card p-6"><p className="text-sm font-medium text-slate-500">Inventory Cost</p><h3 className="mt-3 text-3xl font-bold text-slate-950">{formatCurrency(analytics.cost, state.settings.currency)}</h3><p className="mt-3 text-sm text-slate-500">Current stock cost</p></div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="card p-6">
          <h2 className="text-xl font-bold text-slate-950">Monthly Revenue & Orders</h2>
          <div className="mt-8 flex h-80 items-end gap-3 overflow-x-auto pb-2">
            {monthly.map((item) => (
              <div className="flex min-w-14 flex-1 flex-col items-center justify-end gap-3" key={item.month}>
                <div className="w-full rounded-t-2xl bg-brand-600" style={{ height: `${Math.max((item.revenue / maxRevenue) * 240, 8)}px` }} />
                <div className="text-center"><p className="text-xs font-bold text-slate-700">{item.month}</p><p className="text-[10px] text-slate-400">{item.orders} orders</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-xl font-bold text-slate-950">Category Performance</h2>
          <div className="mt-6 space-y-5">
            {categoryEntries.map(([category, value]) => (
              <div key={category}>
                <div className="mb-2 flex justify-between text-sm"><span className="font-semibold text-slate-700">{category}</span><span className="font-bold text-slate-950">{formatCurrency(value, state.settings.currency)}</span></div>
                <div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-brand-600" style={{ width: `${Math.max((value / maxCategory) * 100, 5)}%` }} /></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="card mt-8 p-6">
        <h2 className="text-xl font-bold text-slate-950">Sales Funnel</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            ["Visitors", "18,450", "100%"],
            ["Product Views", "9,860", "53%"],
            ["Add to Cart", "1,340", "7.2%"],
            ["Purchases", "886", "4.8%"]
          ].map(([label, value, rate]) => (
            <div className="rounded-3xl bg-slate-50 p-5" key={label}>
              <p className="text-sm text-slate-500">{label}</p>
              <h3 className="mt-2 text-2xl font-black text-slate-950">{value}</h3>
              <p className="mt-2 text-sm font-semibold text-brand-600">{rate}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
