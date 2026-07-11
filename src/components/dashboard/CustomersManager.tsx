"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getDashboardState, upsertCustomer } from "@/lib/storage";
import type { Customer, StoreSettings } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

const blankCustomer: Customer = {
  id: "",
  name: "",
  email: "",
  phone: "",
  city: "",
  orders: 0,
  totalSpent: 0,
  status: "New",
  joinedAt: new Date().toISOString().slice(0, 10)
};

export function CustomersManager() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<Customer>(blankCustomer);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const refresh = () => {
    const state = getDashboardState();
    setCustomers(state.customers);
    setSettings(state.settings);
  };

  useEffect(() => {
    refresh();
  }, []);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => `${customer.name} ${customer.email} ${customer.phone} ${customer.city}`.toLowerCase().includes(query.toLowerCase()));
  }, [customers, query]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const customer: Customer = {
      ...form,
      id: form.id || `CUS-${Math.floor(100 + Math.random() * 900)}`,
      orders: Number(form.orders),
      totalSpent: Number(form.totalSpent),
      joinedAt: form.joinedAt || new Date().toISOString().slice(0, 10)
    };
    upsertCustomer(customer);
    setForm(blankCustomer);
    setIsFormOpen(false);
    refresh();
  };

  return (
    <>
      <PageHeader
        title="Customers"
        description="Manage customer information, spending history, city, status, and contact details."
        action={<button className="btn-primary" onClick={() => { setForm(blankCustomer); setIsFormOpen(true); }} type="button">Add Customer</button>}
      />

      {isFormOpen && (
        <section className="card mb-8 p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-950">{form.id ? "Edit Customer" : "Add Customer"}</h2>
            <button className="btn-secondary" onClick={() => setIsFormOpen(false)} type="button">Close</button>
          </div>
          <form className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" onSubmit={handleSubmit}>
            <input className="input-field" onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" required value={form.name} />
            <input className="input-field" onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" required type="email" value={form.email} />
            <input className="input-field" onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone" value={form.phone} />
            <input className="input-field" onChange={(event) => setForm({ ...form, city: event.target.value })} placeholder="City" value={form.city} />
            <input className="input-field" min="0" onChange={(event) => setForm({ ...form, orders: Number(event.target.value) })} placeholder="Orders" type="number" value={form.orders} />
            <input className="input-field" min="0" onChange={(event) => setForm({ ...form, totalSpent: Number(event.target.value) })} placeholder="Total spent" type="number" value={form.totalSpent} />
            <select className="input-field" onChange={(event) => setForm({ ...form, status: event.target.value as Customer["status"] })} value={form.status}>
              <option>New</option>
              <option>Active</option>
              <option>VIP</option>
            </select>
            <button className="btn-primary" type="submit">Save Customer</button>
          </form>
        </section>
      )}

      <section className="card overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <input className="input-field" onChange={(event) => setQuery(event.target.value)} placeholder="Search customer name, email, phone, city..." value={query} />
        </div>

        {filteredCustomers.length === 0 ? (
          <div className="p-6"><EmptyState title="No customers found" description="Try changing the customer search keyword." /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">City</th>
                  <th className="px-6 py-4">Joined</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Orders</th>
                  <th className="px-6 py-4 text-right">Spent</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-950">{customer.name}</p>
                      <p className="text-xs text-slate-500">{customer.email}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{customer.phone}</td>
                    <td className="px-6 py-4 text-slate-600">{customer.city}</td>
                    <td className="px-6 py-4 text-slate-600">{formatDate(customer.joinedAt)}</td>
                    <td className="px-6 py-4"><StatusBadge status={customer.status} /></td>
                    <td className="px-6 py-4 text-right font-bold text-slate-950">{customer.orders}</td>
                    <td className="px-6 py-4 text-right font-bold text-slate-950">{formatCurrency(customer.totalSpent, settings?.currency)}</td>
                    <td className="px-6 py-4 text-right"><button className="btn-secondary px-4 py-2" onClick={() => { setForm(customer); setIsFormOpen(true); }} type="button">Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
