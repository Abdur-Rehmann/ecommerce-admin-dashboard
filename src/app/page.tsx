import { LoginForm } from "@/components/forms/LoginForm";

const features = [
  "Products CRUD",
  "Order status management",
  "Customer directory",
  "Inventory alerts",
  "Coupon management",
  "Analytics dashboard"
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.35),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.18),transparent_34%)]" />
      <section className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-[1fr_480px]">
        <div>
          <div className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur">
            Next.js + TypeScript + Tailwind CSS
          </div>
          <h1 className="mt-7 max-w-3xl text-5xl font-black tracking-tight md:text-7xl">
            eCommerce Admin Dashboard
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A complete portfolio-ready admin panel for online stores. Manage products, track orders, review customers, monitor stock, create coupons, and view sales analytics.
          </p>
          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-slate-100 backdrop-blur" key={feature}>
                ✓ {feature}
              </div>
            ))}
          </div>
        </div>
        <div className="text-slate-950">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
