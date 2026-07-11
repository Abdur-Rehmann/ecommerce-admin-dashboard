import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="card max-w-lg p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">404</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">Page not found</h1>
        <p className="mt-3 text-slate-600">The admin page you are looking for does not exist.</p>
        <Link className="btn-primary mt-7" href="/dashboard">
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}
