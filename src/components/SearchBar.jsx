import { FiSearch } from "react-icons/fi";

export default function SearchBar({ value, onChange }) {
  return (
    <label className="relative block">
      <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
      <input className="input pl-10" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search category, description, amount, date, payment method" />
    </label>
  );
}
