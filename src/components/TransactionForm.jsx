import { useEffect, useState } from "react";
import { expenseCategories, incomeCategories, paymentMethods } from "../utils/calculations.js";

const initial = {
  amount: "",
  type: "Expense",
  category: "Food",
  date: new Date().toISOString().slice(0, 10),
  description: "",
  paymentMethod: "UPI",
  notes: "",
  recurring: false,
};

export default function TransactionForm({ transaction, onSubmit, submitLabel = "Save Transaction" }) {
  const [form, setForm] = useState(transaction || initial);
  const categories = form.type === "Income" ? incomeCategories : expenseCategories;

  useEffect(() => {
    setForm(transaction || initial);
  }, [transaction]);

  useEffect(() => {
    if (!categories.includes(form.category)) setForm((value) => ({ ...value, category: categories[0] }));
  }, [categories, form.category]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <form
      className="panel grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(form);
        if (!transaction) setForm(initial);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">Amount<input className="input" type="number" min="1" required value={form.amount} onChange={(event) => update("amount", event.target.value)} /></label>
        <label className="grid gap-2 text-sm font-semibold">Type<select className="input" value={form.type} onChange={(event) => update("type", event.target.value)}><option>Income</option><option>Expense</option></select></label>
        <label className="grid gap-2 text-sm font-semibold">Category<select className="input" value={form.category} onChange={(event) => update("category", event.target.value)}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label className="grid gap-2 text-sm font-semibold">Date<input className="input" type="date" required value={form.date} onChange={(event) => update("date", event.target.value)} /></label>
        <label className="grid gap-2 text-sm font-semibold">Payment Method<select className="input" value={form.paymentMethod} onChange={(event) => update("paymentMethod", event.target.value)}>{paymentMethods.map((method) => <option key={method}>{method}</option>)}</select></label>
        <label className="flex items-end gap-3 rounded-xl border border-slate-200 p-3 text-sm font-semibold dark:border-white/10">
          <input type="checkbox" checked={form.recurring} onChange={(event) => update("recurring", event.target.checked)} />
          Recurring transaction
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold">Description<input className="input" required value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="Coffee, salary, rent..." /></label>
      <label className="grid gap-2 text-sm font-semibold">Notes<textarea className="input min-h-24" value={form.notes} onChange={(event) => update("notes", event.target.value)} placeholder="Optional details" /></label>
      <button className="btn-primary justify-self-start" type="submit">{submitLabel}</button>
    </form>
  );
}
