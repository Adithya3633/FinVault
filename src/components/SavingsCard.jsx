import { FiAward, FiEdit2, FiTrash2 } from "react-icons/fi";
import { useFinance } from "../context/FinanceContext.jsx";
import { daysUntil, formatCurrency } from "../utils/calculations.js";

export default function SavingsCard({ goal, onEdit, onDelete }) {
  const { settings } = useFinance();
  const percent = Math.min((Number(goal.current) / Number(goal.target || 1)) * 100, 100);
  const remaining = Number(goal.target) - Number(goal.current);
  const done = percent >= 100;
  return (
    <article className="panel">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{goal.category}</p>
          <h3 className="text-xl font-black">{goal.name}</h3>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary h-10 w-10 px-0" onClick={() => onEdit(goal)} aria-label="Edit goal" title="Edit"><FiEdit2 /></button>
          <button className="btn-secondary h-10 w-10 px-0" onClick={() => onDelete(goal.id)} aria-label="Delete goal" title="Delete"><FiTrash2 /></button>
        </div>
      </div>
      <div className="my-6 grid place-items-center">
        <div className="grid h-32 w-32 place-items-center rounded-full" style={{ background: `conic-gradient(#10b981 ${percent}%, ${settings.theme === "dark" ? "#29443b" : "#e2e8f0"} 0)` }}>
          <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-center dark:bg-[#122721]">
            <span className="text-2xl font-black">{Math.round(percent)}%</span>
          </div>
        </div>
      </div>
      <div className="grid gap-2 text-sm text-slate-500 dark:text-slate-400">
        <p><b className="text-slate-900 dark:text-white">{formatCurrency(goal.current, settings.currency)}</b> saved of {formatCurrency(goal.target, settings.currency)}</p>
        <p>{done ? "Achievement badge unlocked" : `${formatCurrency(remaining, settings.currency)} remaining · ${Math.max(daysUntil(goal.deadline), 0)} days left`}</p>
        {done && <p className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 font-bold text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-300"><FiAward /> Goal completed</p>}
      </div>
    </article>
  );
}
