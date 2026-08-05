import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { useFinance } from "../context/FinanceContext.jsx";
import { formatCurrency } from "../utils/calculations.js";

export default function BudgetCard({ budget, onEdit, onDelete }) {
  const { settings } = useFinance();
  const exceeded = budget.spent > budget.amount;
  return (
    <article className="panel">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Category Budget</p>
          <h3 className="text-xl font-black">{budget.category}</h3>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary h-10 w-10 px-0" onClick={() => onEdit(budget)} aria-label="Edit budget" title="Edit"><FiEdit2 /></button>
          <button className="btn-secondary h-10 w-10 px-0" onClick={() => onDelete(budget.id)} aria-label="Delete budget" title="Delete"><FiTrash2 /></button>
        </div>
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div className={`h-full rounded-full ${exceeded ? "bg-rose-500" : "bg-emerald-500"}`} style={{ width: `${Math.min(budget.percent, 100)}%` }} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
        <span><b>{Math.round(budget.percent)}%</b><br />used</span>
        <span><b>{formatCurrency(budget.remaining, settings.currency)}</b><br />left</span>
        <span><b>{formatCurrency(budget.spent, settings.currency)}</b><br />spent</span>
      </div>
      {exceeded && <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">Budget exceeded warning</p>}
    </article>
  );
}
