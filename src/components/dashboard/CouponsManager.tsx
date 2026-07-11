"use client";

import { FormEvent, useEffect, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getDashboardState, upsertCoupon } from "@/lib/storage";
import type { Coupon, CouponStatus } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const blankCoupon: Coupon = {
  id: "",
  code: "",
  discountType: "Percentage",
  value: 10,
  usageLimit: 100,
  used: 0,
  expiryDate: new Date(new Date().setMonth(new Date().getMonth() + 3)).toISOString().slice(0, 10),
  status: "Active"
};

export function CouponsManager() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [form, setForm] = useState<Coupon>(blankCoupon);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const refresh = () => {
    const state = getDashboardState();
    setCoupons(state.coupons);
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    upsertCoupon({ ...form, id: form.id || `CPN-${Math.floor(100 + Math.random() * 900)}`, code: form.code.toUpperCase() });
    setForm(blankCoupon);
    setIsFormOpen(false);
    refresh();
  };

  return (
    <>
      <PageHeader title="Coupons" description="Create and manage discount codes, usage limits, expiry date, and coupon status." action={<button className="btn-primary" onClick={() => { setForm(blankCoupon); setIsFormOpen(true); }} type="button">Create Coupon</button>} />

      {isFormOpen && (
        <section className="card mb-8 p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-950">{form.id ? "Edit Coupon" : "Create Coupon"}</h2>
            <button className="btn-secondary" onClick={() => setIsFormOpen(false)} type="button">Close</button>
          </div>
          <form className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" onSubmit={handleSubmit}>
            <input className="input-field uppercase" onChange={(event) => setForm({ ...form, code: event.target.value })} placeholder="Coupon code" required value={form.code} />
            <select className="input-field" onChange={(event) => setForm({ ...form, discountType: event.target.value as Coupon["discountType"] })} value={form.discountType}>
              <option>Percentage</option>
              <option>Fixed</option>
            </select>
            <input className="input-field" min="0" onChange={(event) => setForm({ ...form, value: Number(event.target.value) })} placeholder="Value" required type="number" value={form.value} />
            <input className="input-field" min="0" onChange={(event) => setForm({ ...form, usageLimit: Number(event.target.value) })} placeholder="Usage limit" required type="number" value={form.usageLimit} />
            <input className="input-field" onChange={(event) => setForm({ ...form, expiryDate: event.target.value })} type="date" value={form.expiryDate} />
            <select className="input-field" onChange={(event) => setForm({ ...form, status: event.target.value as CouponStatus })} value={form.status}>
              <option>Active</option>
              <option>Paused</option>
              <option>Expired</option>
            </select>
            <button className="btn-primary md:col-span-2" type="submit">Save Coupon</button>
          </form>
        </section>
      )}

      <section className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {coupons.map((coupon) => {
          const percentageUsed = Math.min((coupon.used / coupon.usageLimit) * 100, 100);
          return (
            <article className="card p-6" key={coupon.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Coupon</p>
                  <h2 className="mt-2 text-2xl font-black text-slate-950">{coupon.code}</h2>
                </div>
                <StatusBadge status={coupon.status} />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-slate-500">Discount</p><p className="mt-1 font-bold text-slate-950">{coupon.discountType === "Percentage" ? `${coupon.value}%` : `$${coupon.value}`}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-slate-500">Expiry</p><p className="mt-1 font-bold text-slate-950">{formatDate(coupon.expiryDate)}</p></div>
              </div>
              <div className="mt-6">
                <div className="flex justify-between text-sm"><span className="text-slate-500">Usage</span><span className="font-bold text-slate-950">{coupon.used}/{coupon.usageLimit}</span></div>
                <div className="mt-3 h-3 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-600" style={{ width: `${percentageUsed}%` }} /></div>
              </div>
              <button className="btn-secondary mt-6 w-full" onClick={() => { setForm(coupon); setIsFormOpen(true); }} type="button">Edit Coupon</button>
            </article>
          );
        })}
      </section>
    </>
  );
}
