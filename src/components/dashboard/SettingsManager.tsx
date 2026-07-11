"use client";

import { FormEvent, useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getDashboardState, resetDashboardState, saveSettings } from "@/lib/storage";
import type { StoreSettings } from "@/lib/types";

export function SettingsManager() {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setSettings(getDashboardState().settings);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!settings) return;
    saveSettings(settings);
    setMessage("Settings saved successfully.");
    setTimeout(() => setMessage(""), 2500);
  };

  const handleReset = () => {
    const state = resetDashboardState();
    setSettings(state.settings);
    setMessage("Demo data has been reset.");
    setTimeout(() => setMessage(""), 2500);
  };

  if (!settings) return null;

  return (
    <>
      <PageHeader title="Settings" description="Configure store name, currency, tax rate, shipping fee, and stock threshold." />

      <div className="grid gap-8 xl:grid-cols-[1fr_0.75fr]">
        <section className="card p-6">
          <h2 className="text-xl font-bold text-slate-950">Store Settings</h2>
          <form className="mt-6 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
            <label className="text-sm font-semibold text-slate-700">Store Name<input className="input-field mt-2" onChange={(event) => setSettings({ ...settings, storeName: event.target.value })} value={settings.storeName} /></label>
            <label className="text-sm font-semibold text-slate-700">Support Email<input className="input-field mt-2" onChange={(event) => setSettings({ ...settings, supportEmail: event.target.value })} type="email" value={settings.supportEmail} /></label>
            <label className="text-sm font-semibold text-slate-700">Currency<select className="input-field mt-2" onChange={(event) => setSettings({ ...settings, currency: event.target.value })} value={settings.currency}><option>USD</option><option>GBP</option><option>EUR</option><option>PKR</option><option>AED</option></select></label>
            <label className="text-sm font-semibold text-slate-700">Low Stock Threshold<input className="input-field mt-2" min="1" onChange={(event) => setSettings({ ...settings, lowStockThreshold: Number(event.target.value) })} type="number" value={settings.lowStockThreshold} /></label>
            <label className="text-sm font-semibold text-slate-700">Tax Rate %<input className="input-field mt-2" min="0" onChange={(event) => setSettings({ ...settings, taxRate: Number(event.target.value) })} type="number" value={settings.taxRate} /></label>
            <label className="text-sm font-semibold text-slate-700">Shipping Fee<input className="input-field mt-2" min="0" onChange={(event) => setSettings({ ...settings, shippingFee: Number(event.target.value) })} type="number" value={settings.shippingFee} /></label>
            <button className="btn-primary md:col-span-2" type="submit">Save Settings</button>
          </form>
          {message && <p className="mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{message}</p>}
        </section>

        <section className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-bold text-slate-950">Demo Admin Account</h2>
            <div className="mt-5 rounded-3xl bg-slate-50 p-5 text-sm text-slate-600">
              <p><strong>Email:</strong> admin@demo.com</p>
              <p className="mt-2"><strong>Password:</strong> password123</p>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-bold text-slate-950">Reset Demo Data</h2>
            <p className="mt-2 text-sm text-slate-500">This will reset products, orders, customers, coupons, activities, and settings to the original demo data.</p>
            <button className="mt-5 rounded-2xl bg-rose-600 px-5 py-3 text-sm font-bold text-white hover:bg-rose-700" onClick={handleReset} type="button">Reset All Demo Data</button>
          </div>
        </section>
      </div>
    </>
  );
}
