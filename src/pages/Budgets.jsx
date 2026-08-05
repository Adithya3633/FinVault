import { useMemo, useState } from "react";
import { FiPlus, FiRepeat } from "react-icons/fi";
import BudgetCard from "../components/BudgetCard.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useFinance } from "../context/FinanceContext.jsx";
import { expenseCategories, formatCurrency } from "../utils/calculations.js";

const blankBudget = { category: "Food", amount: "" };
const blankRecurring = { title: "", amount: "", type: "Expense", category: "Bills", frequency: "Monthly", nextDate: new Date().toISOString().slice(0, 10) };

export default function Budgets() {
  const { budgetStatus, recurring, settings, upsertBudget, deleteBudget, upsertRecurring, deleteRecurring } = useFinance();
  const [budgetForm, setBudgetForm] = useState(blankBudget);
  const [recurringForm, setRecurringForm] = useState(blankRecurring);
  const [pendingDelete, setPendingDelete] = useState(null);
  const totalRemaining = useMemo(() => budgetStatus.reduce((sum, item) => sum + item.remaining, 0), [budgetStatus]);

  return (
    <div className="space-y-6 pb-16 lg:pb-0">
      <section className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <form
          className="panel space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            upsertBudget(budgetForm);
            setBudgetForm(blankBudget);
          }}
        >
          <div>
            <p className="text-sm font-semibold text-emerald-500">Monthly Budget</p>
            <h2 className="text-2xl font-black">{formatCurrency(totalRemaining, settings.currency)} remaining</h2>
          </div>
          <label className="grid gap-2 text-sm font-semibold">Category
            <select className="input" value={budgetForm.category} onChange={(event) => setBudgetForm({ ...budgetForm, category: event.target.value })}>
              {expenseCategories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">Budget Amount
            <input className="input" type="number" min="1" required value={budgetForm.amount} onChange={(event) => setBudgetForm({ ...budgetForm, amount: event.target.value })} />
          </label>
          <button className="btn-primary" type="submit"><FiPlus /> {budgetForm.id ? "Update Budget" : "Create Budget"}</button>
        </form>

        <form
          className="panel space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            upsertRecurring(recurringForm);
            setRecurringForm(blankRecurring);
          }}
        >
          <div className="flex items-center gap-2">
            <FiRepeat className="text-emerald-500" />
            <h2 className="text-xl font-black">Recurring Transactions</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <input className="input" required placeholder="Netflix, Rent, Salary" value={recurringForm.title} onChange={(event) => setRecurringForm({ ...recurringForm, title: event.target.value })} />
            <input className="input" type="number" min="1" required placeholder="Amount" value={recurringForm.amount} onChange={(event) => setRecurringForm({ ...recurringForm, amount: event.target.value })} />
            <select className="input" value={recurringForm.type} onChange={(event) => setRecurringForm({ ...recurringForm, type: event.target.value })}><option>Expense</option><option>Income</option></select>
            <select className="input" value={recurringForm.frequency} onChange={(event) => setRecurringForm({ ...recurringForm, frequency: event.target.value })}>{["Daily", "Weekly", "Monthly", "Yearly"].map((item) => <option key={item}>{item}</option>)}</select>
            <input className="input" type="date" value={recurringForm.nextDate} onChange={(event) => setRecurringForm({ ...recurringForm, nextDate: event.target.value })} />
            <button className="btn-primary" type="submit"><FiPlus /> Save</button>
          </div>
        </form>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {budgetStatus.map((budget) => <BudgetCard key={budget.id} budget={budget} onEdit={setBudgetForm} onDelete={(id) => setPendingDelete({ type: "budget", id })} />)}
        {!budgetStatus.length && <EmptyState title="No budgets yet" message="Create category budgets to track monthly limits." />}
      </section>

      <section className="panel">
        <h2 className="mb-4 text-lg font-black">Upcoming Recurring Payments</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {recurring.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-black">{item.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.frequency} - {item.nextDate}</p>
                </div>
                <button className="text-sm font-bold text-rose-500" onClick={() => setPendingDelete({ type: "recurring", id: item.id })}>Delete</button>
              </div>
              <p className="mt-3 text-xl font-black">{formatCurrency(item.amount, settings.currency)}</p>
            </div>
          ))}
        </div>
      </section>

      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete item?"
        message="This removes it from localStorage."
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete.type === "budget") deleteBudget(pendingDelete.id);
          if (pendingDelete.type === "recurring") deleteRecurring(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
