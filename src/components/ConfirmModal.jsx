export default function ConfirmModal({ open, title, message, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-soft dark:border dark:border-[#213b32] dark:bg-[#122721]">
        <h2 className="text-xl font-black">{title}</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button className="btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn-primary bg-rose-500 hover:bg-rose-400" onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  );
}
