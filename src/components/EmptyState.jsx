import { FiInbox } from "react-icons/fi";

export default function EmptyState({ title = "Nothing here yet", message = "Add your first item to start tracking." }) {
  return (
    <div className="panel grid place-items-center py-12 text-center">
      <FiInbox className="text-4xl text-slate-300 dark:text-slate-600" />
      <p className="mt-3 text-lg font-black">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{message}</p>
    </div>
  );
}
