import { useMemo, useState } from "react";
import ConfirmModal from "../components/ConfirmModal.jsx";
import EmptyState from "../components/EmptyState.jsx";
import FilterBar from "../components/FilterBar.jsx";
import SearchBar from "../components/SearchBar.jsx";
import TransactionCard from "../components/TransactionCard.jsx";
import TransactionForm from "../components/TransactionForm.jsx";
import { useFinance } from "../context/FinanceContext.jsx";

const defaultFilters = { type: "All", category: "All", paymentMethod: "All", from: "", to: "" };

export default function Transactions() {
  const { transactions, updateTransaction, deleteTransaction } = useFinance();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [sort, setSort] = useState("Newest");
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const visible = useMemo(() => {
    const needle = query.toLowerCase();
    return transactions
      .filter((item) => [item.category, item.description, item.amount, item.date, item.paymentMethod].join(" ").toLowerCase().includes(needle))
      .filter((item) => filters.type === "All" || item.type === filters.type)
      .filter((item) => filters.category === "All" || item.category === filters.category)
      .filter((item) => filters.paymentMethod === "All" || item.paymentMethod === filters.paymentMethod)
      .filter((item) => !filters.from || item.date >= filters.from)
      .filter((item) => !filters.to || item.date <= filters.to)
      .sort((a, b) => {
        if (sort === "Oldest") return a.date.localeCompare(b.date);
        if (sort === "Highest Amount") return b.amount - a.amount;
        if (sort === "Lowest Amount") return a.amount - b.amount;
        if (sort === "Category") return a.category.localeCompare(b.category);
        if (sort === "Alphabetical") return a.description.localeCompare(b.description);
        return b.date.localeCompare(a.date);
      });
  }, [transactions, query, filters, sort]);

  return (
    <div className="space-y-6 pb-16 lg:pb-0">
      <div className="panel space-y-4">
        <SearchBar value={query} onChange={setQuery} />
        <FilterBar filters={filters} setFilters={setFilters} />
        <select className="input max-w-xs" value={sort} onChange={(event) => setSort(event.target.value)}>
          {["Newest", "Oldest", "Highest Amount", "Lowest Amount", "Category", "Alphabetical"].map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      {editing && (
        <TransactionForm
          transaction={editing}
          submitLabel="Update Transaction"
          onSubmit={(data) => {
            updateTransaction(editing.id, data);
            setEditing(null);
          }}
        />
      )}

      <div className="space-y-3">
        {visible.map((transaction) => <TransactionCard key={transaction.id} transaction={transaction} onEdit={setEditing} onDelete={setPendingDelete} />)}
        {!visible.length && <EmptyState title="No matching transactions" message="Try a different search, filter, or date range." />}
      </div>
      <ConfirmModal
        open={Boolean(pendingDelete)}
        title="Delete transaction?"
        message="This removes the transaction from localStorage."
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          deleteTransaction(pendingDelete);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
