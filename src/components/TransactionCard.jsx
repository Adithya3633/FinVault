import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { formatCurrency } from "../utils/calculations.js";
import { useFinance } from "../context/FinanceContext.jsx";

export default function TransactionCard({ transaction, onEdit, onDelete }) {
  const { settings } = useFinance();
  const isIncome = transaction.type === "Income";
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#213b32] dark:bg-[#172d26] sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className={`grid h-12 w-12 place-items-center rounded-xl font-black ${isIncome ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300" : "bg-indigo-100 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300"}`}>
          {transaction.category.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="font-bold">{transaction.description}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {transaction.category} · {transaction.paymentMethod} · {transaction.date}
          </p>
          {transaction.notes && <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{transaction.notes}</p>}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <p className={`text-lg font-black ${isIncome ? "text-emerald-500" : "text-rose-500"}`}>
          {isIncome ? "+" : "-"}{formatCurrency(transaction.amount, settings.currency)}
        </p>
        {onEdit && (
          <button className="btn-secondary h-10 w-10 px-0" onClick={() => onEdit(transaction)} aria-label="Edit transaction" title="Edit">
            <FiEdit2 />
          </button>
        )}
        {onDelete && (
          <button className="btn-secondary h-10 w-10 px-0" onClick={() => onDelete(transaction.id)} aria-label="Delete transaction" title="Delete">
            <FiTrash2 />
          </button>
        )}
      </div>
    </div>
  );
}
