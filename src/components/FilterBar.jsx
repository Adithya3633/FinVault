import { expenseCategories, incomeCategories, paymentMethods } from "../utils/calculations.js";

export default function FilterBar({ filters, setFilters }) {
  const categories = ["All", ...incomeCategories, ...expenseCategories.filter((item) => !incomeCategories.includes(item))];
  return (
    <div className="grid gap-3 md:grid-cols-5">
      <select className="input" value={filters.type} onChange={(event) => setFilters({ ...filters, type: event.target.value })}>
        <option>All</option>
        <option>Income</option>
        <option>Expense</option>
      </select>
      <select className="input" value={filters.category} onChange={(event) => setFilters({ ...filters, category: event.target.value })}>
        {categories.map((category) => <option key={category}>{category}</option>)}
      </select>
      <select className="input" value={filters.paymentMethod} onChange={(event) => setFilters({ ...filters, paymentMethod: event.target.value })}>
        <option>All</option>
        {paymentMethods.map((method) => <option key={method}>{method}</option>)}
      </select>
      <input className="input" type="date" value={filters.from} onChange={(event) => setFilters({ ...filters, from: event.target.value })} />
      <input className="input" type="date" value={filters.to} onChange={(event) => setFilters({ ...filters, to: event.target.value })} />
    </div>
  );
}
