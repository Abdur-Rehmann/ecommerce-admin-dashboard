"use client";

import { useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getDashboardState, updateOrder } from "@/lib/storage";
import type { Order, OrderStatus, PaymentStatus, StoreSettings } from "@/lib/types";
import { formatCurrency, formatDate, getOrderItemCount } from "@/lib/utils";

const orderStatuses: OrderStatus[] = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled", "Refunded"];
const paymentStatuses: PaymentStatus[] = ["Paid", "Pending", "Failed", "Refunded"];

export function OrdersManager() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const refresh = () => {
    const state = getDashboardState();
    setOrders(state.orders);
    setSettings(state.settings);
    if (selectedOrder) {
      const updated = state.orders.find((order) => order.id === selectedOrder.id) ?? null;
      setSelectedOrder(updated);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch = `${order.id} ${order.customerName} ${order.customerEmail} ${order.city}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === "All" || order.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [orders, query, status]);

  const handleStatusChange = (order: Order, nextStatus: OrderStatus) => {
    updateOrder({ ...order, status: nextStatus });
    refresh();
  };

  const handlePaymentChange = (order: Order, nextStatus: PaymentStatus) => {
    updateOrder({ ...order, paymentStatus: nextStatus });
    refresh();
  };

  return (
    <>
      <PageHeader title="Orders" description="Review orders, inspect order items, and update fulfillment or payment status." />

      <section className="card overflow-hidden">
        <div className="grid gap-4 border-b border-slate-200 p-5 md:grid-cols-[1fr_220px]">
          <input className="input-field" onChange={(event) => setQuery(event.target.value)} placeholder="Search orders, customers, email, city..." value={query} />
          <select className="input-field" onChange={(event) => setStatus(event.target.value)} value={status}>
            <option>All</option>
            {orderStatuses.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="p-6"><EmptyState title="No orders found" description="Try changing the order search or status filter." /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1080px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4">Order</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Items</th>
                  <th className="px-6 py-4">Order Status</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4 text-right">Total</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-6 py-4 font-bold text-slate-950">{order.id}</td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-950">{order.customerName}</p>
                      <p className="text-xs text-slate-500">{order.customerEmail}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{formatDate(order.date)}</td>
                    <td className="px-6 py-4 text-slate-600">{getOrderItemCount(order)}</td>
                    <td className="px-6 py-4"><StatusBadge status={order.status} /></td>
                    <td className="px-6 py-4"><StatusBadge status={order.paymentStatus} /></td>
                    <td className="px-6 py-4 text-right font-bold text-slate-950">{formatCurrency(order.total, settings?.currency)}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="btn-secondary px-4 py-2" onClick={() => setSelectedOrder(order)} type="button">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <section className="card max-h-[90vh] w-full max-w-3xl overflow-y-auto p-6">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Order Details</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-950">{selectedOrder.id}</h2>
                <p className="mt-1 text-sm text-slate-500">{selectedOrder.customerName} · {selectedOrder.customerEmail}</p>
              </div>
              <button className="btn-secondary px-4 py-2" onClick={() => setSelectedOrder(null)} type="button">Close</button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold text-slate-700">
                Order Status
                <select className="input-field mt-2" onChange={(event) => handleStatusChange(selectedOrder, event.target.value as OrderStatus)} value={selectedOrder.status}>
                  {orderStatuses.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                Payment Status
                <select className="input-field mt-2" onChange={(event) => handlePaymentChange(selectedOrder, event.target.value as PaymentStatus)} value={selectedOrder.paymentStatus}>
                  {paymentStatuses.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200">
              {selectedOrder.items.map((item) => (
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 p-5 last:border-b-0" key={`${selectedOrder.id}-${item.productId}`}>
                  <div>
                    <p className="font-bold text-slate-950">{item.name}</p>
                    <p className="text-sm text-slate-500">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-slate-950">{formatCurrency(item.price * item.quantity, settings?.currency)}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between rounded-3xl bg-slate-50 p-5 font-bold text-slate-950">
              <span>Total</span>
              <span>{formatCurrency(selectedOrder.total, settings?.currency)}</span>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
