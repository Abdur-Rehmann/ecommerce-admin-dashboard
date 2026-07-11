"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isLoggedIn, setLoggedIn } from "@/lib/storage";
import { classNames } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/dashboard/products", label: "Products", icon: "📦" },
  { href: "/dashboard/orders", label: "Orders", icon: "🧾" },
  { href: "/dashboard/customers", label: "Customers", icon: "👥" },
  { href: "/dashboard/inventory", label: "Inventory", icon: "🏷️" },
  { href: "/dashboard/coupons", label: "Coupons", icon: "🎟️" },
  { href: "/dashboard/analytics", label: "Analytics", icon: "📈" },
  { href: "/dashboard/settings", label: "Settings", icon: "⚙️" }
];

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === href;
  return pathname.startsWith(href);
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/");
      return;
    }
    setReady(true);
  }, [router]);

  const logout = () => {
    setLoggedIn(false);
    router.replace("/");
  };

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="card px-8 py-6 text-sm font-semibold text-slate-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <aside
        className={classNames(
          "fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white px-5 py-6 transition-transform lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between">
          <Link className="flex items-center gap-3" href="/dashboard">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-xl text-white">🛍️</span>
            <span>
              <span className="block text-lg font-bold text-slate-950">Commerce</span>
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Admin</span>
            </span>
          </Link>
          <button className="rounded-xl border border-slate-200 px-3 py-2 text-sm lg:hidden" onClick={() => setSidebarOpen(false)} type="button">
            ✕
          </button>
        </div>

        <nav className="mt-9 space-y-1">
          {navItems.map((item) => (
            <Link
              className={classNames(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
                isActive(pathname, item.href) ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              )}
              href={item.href}
              key={item.href}
              onClick={() => setSidebarOpen(false)}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-6 left-5 right-5 rounded-3xl bg-slate-950 p-5 text-white">
          <p className="text-sm font-semibold">Demo Admin</p>
          <p className="mt-1 text-xs text-slate-300">admin@demo.com</p>
          <button className="mt-4 w-full rounded-2xl bg-white px-4 py-3 text-sm font-bold text-slate-950" onClick={logout} type="button">
            Logout
          </button>
        </div>
      </aside>

      {sidebarOpen && <button aria-label="Close sidebar" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setSidebarOpen(false)} type="button" />}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex h-20 items-center justify-between gap-4 px-5 lg:px-8">
            <button className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold lg:hidden" onClick={() => setSidebarOpen(true)} type="button">
              ☰ Menu
            </button>
            <div className="hidden flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 md:flex">
              <span>🔎</span>
              Search products, orders, customers...
            </div>
            <div className="flex items-center gap-3">
              <Link className="btn-secondary hidden sm:inline-flex" href="/dashboard/products">
                Add Product
              </Link>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">FM</div>
            </div>
          </div>
        </header>
        <main className="px-5 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
