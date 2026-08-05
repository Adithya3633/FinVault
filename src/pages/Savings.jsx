import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import ConfirmModal from "../components/ConfirmModal.jsx";
import EmptyState from "../components/EmptyState.jsx";
import SavingsCard from "../components/SavingsCard.jsx";
import { useFinance } from "../context/FinanceContext.jsx";

const blankGoal = { name: "", target: "", current: "", deadline: new Date().toISOString().slice(0, 10), category: "Emergency Fund" };
const categories = ["Vacation", "Emergency Fund", "New Laptop", "Bike", "Home", "Education", "Investment"];

export default function Savings() {
  const { savingsGoals, upsertSavingsGoal, deleteSavingsGoal } = useFinance();
  const [form, setForm] = useState(blankGoal);
  const [pendingDelete, setPendingDelete] = useState(null);

  return (
    <div className="space-y-6 pb-16 lg:pb-0">
      <form
        className="panel grid gap-4 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_0.7fr_auto] lg:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          upsertSavingsGoal(form);
          setForm(blankGoal);
        }}
      >
        <label className="grid gap-2 text-sm font-semibold">Goal Name<input className="input" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
        <label className="grid gap-2 text-sm font-semibold">Target<input className="input" type="number" min="1" required value={form.target} onChange={(event) => setForm({ ...form, target: event.target.value })} /></label>
        <label className="grid gap-2 text-sm font-semibold">Saved<input className="input" type="number" min="0" required value={form.current} onChange={(event) => setForm({ ...form, current: event.target.value })} /></label>
        <label className="grid gap-2 text-sm font-semibold">Deadline<input className="input" type="date" required value={form.deadline} onChange={(event) => setForm({ ...form, deadline: event.target.value })} /></label>
        <label className="grid gap-2 text-sm font-semibold">Category<select className="input" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <button className="btn-primary" type="submit"><FiPlus /> {form.id ? "Update" : "Create"}</button>
      </form>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {savingsGoals.map((goal) => <SavingsCard key={goal.id} goal={goal} onEdit={setForm} onDelete={setPendingDelete} />)}
        {!savingsGoals.length && <EmptyState title="No savings goals yet" message="Create a goal and track progress toward it." />}
      </section>

      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete savings goal?"
        message="This removes the goal from localStorage."
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          deleteSavingsGoal(pendingDelete);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
