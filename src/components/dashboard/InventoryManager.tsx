"use client";

import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getDashboardState, upsertProduct } from "@/lib/storage";
import type { Product, StoreSettings } from "@/lib/types";
import { getStockStatus } from "@/lib/utils";

export function InventoryManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [filter, setFilter] = useState("All");

  const refresh = () => {
    const state = getDashboardState();
    setProducts(state.products);
    setSettings(state.settings);
  };

  useEffect(() => {
    refresh();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => filter === "All" || getStockStatus(product, settings?.lowStockThreshold ?? 10) === filter);
  }, [filter, products, settings]);

  const updateStock = (product: Product, nextStock: number) => {
    upsertProduct({ ...product, stock: Math.max(0, nextStock) });
    refresh();
  };

  const totalStockValue = products.reduce((sum, product) => sum + product.stock * product.cost, 0);
  const lowStockCount = products.filter((product) => getStockStatus(product, settings?.lowStockThreshold ?? 10) === "Low Stock").length;
  const outOfStockCount = products.filter((product) => getStockStatus(product, settings?.lowStockThreshold ?? 10) === "Out of Stock").length;

  return (
    <>
      <PageHeader title="Inventory" description="Monitor product quantities, stock value, low-stock items, and restock requirements." />

      <div className="mb-8 grid gap-5 md:grid-cols-3">
        <div className="card p-6"><p className="text-sm font-medium text-slate-500">Total Stock Value</p><h3 className="mt-3 text-3xl font-bold text-slate-950">${totalStockValue.toLocaleString()}</h3></div>
        <div className="card p-6"><p className="text-sm font-medium text-slate-500">Low Stock</p><h3 className="mt-3 text-3xl font-bold text-amber-600">{lowStockCount}</h3></div>
        <div className="card p-6"><p className="text-sm font-medium text-slate-500">Out of Stock</p><h3 className="mt-3 text-3xl font-bold text-rose-600">{outOfStockCount}</h3></div>
      </div>

      <section className="card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-bold text-slate-950">Stock Control</h2>
          <select className="input-field md:max-w-60" onChange={(event) => setFilter(event.target.value)} value={filter}>
            <option>All</option>
            <option>In Stock</option>
            <option>Low Stock</option>
            <option>Out of Stock</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Stock</th>
                <th className="px-6 py-4 text-right">Restock</th>
                <th className="px-6 py-4 text-right">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => {
                const stockStatus = getStockStatus(product, settings?.lowStockThreshold ?? 10);
                return (
                  <tr key={product.id}>
                    <td className="px-6 py-4"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-xl">{product.image}</span><span className="font-bold text-slate-950">{product.name}</span></div></td>
                    <td className="px-6 py-4 text-slate-600">{product.sku}</td>
                    <td className="px-6 py-4"><StatusBadge status={stockStatus} /></td>
                    <td className="px-6 py-4 text-right font-bold text-slate-950">{product.stock}</td>
                    <td className="px-6 py-4 text-right text-slate-600">{stockStatus === "In Stock" ? "Not needed" : `Add ${Math.max((settings?.lowStockThreshold ?? 10) + 10 - product.stock, 10)} units`}</td>
                    <td className="px-6 py-4 text-right"><div className="flex justify-end gap-2"><button className="btn-secondary px-4 py-2" onClick={() => updateStock(product, product.stock + 10)} type="button">+10</button><button className="btn-secondary px-4 py-2" onClick={() => updateStock(product, product.stock - 1)} type="button">-1</button></div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
