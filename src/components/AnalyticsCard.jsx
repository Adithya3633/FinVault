export default function AnalyticsCard({ title, children, action }) {
  return (
    <section className="panel">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-black">{title}</h2>
        {action}
      </div>
      <div className="h-72">{children}</div>
    </section>
  );
}
