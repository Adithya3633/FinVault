export default function DashboardCard({ title, value, icon: Icon, accent = "emerald", detail }) {
  const accents = {
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300",
    cyan: "bg-cyan-50 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300",
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300",
    slate: "bg-slate-100 text-slate-600 dark:bg-[#1a342d] dark:text-slate-200",
  };
  return (
    <article className="panel">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-black">{value}</p>
          {detail && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{detail}</p>}
        </div>
        {Icon && (
          <div className={`grid h-11 w-11 place-items-center rounded-xl ${accents[accent]}`}>
            <Icon />
          </div>
        )}
      </div>
    </article>
  );
}
