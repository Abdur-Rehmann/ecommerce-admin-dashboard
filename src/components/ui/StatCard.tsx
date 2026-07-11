export function StatCard({ title, value, helper, icon }: { title: string; value: string; helper: string; icon: string }) {
  return (
    <article className="card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{value}</h3>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-2xl">{icon}</div>
      </div>
      <p className="mt-4 text-sm text-emerald-600">{helper}</p>
    </article>
  );
}
