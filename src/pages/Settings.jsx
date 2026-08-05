import { useRef, useState } from "react";
import { FiDownload, FiRefreshCw, FiUpload } from "react-icons/fi";
import ConfirmModal from "../components/ConfirmModal.jsx";
import { useFinance } from "../context/FinanceContext.jsx";

function downloadJson(content) {
  const blob = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "finvault-backup.json";
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function Settings() {
  const { settings, setSettings, exportJson, importJson, resetAll, notify } = useFinance();
  const [pendingReset, setPendingReset] = useState(false);
  const inputRef = useRef(null);

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16 lg:pb-0">
      <section className="panel">
        <p className="text-sm font-semibold text-emerald-500">Preferences</p>
        <h2 className="text-2xl font-black">FinVault Settings</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">Theme
            <select className="input" value={settings.theme} onChange={(event) => setSettings((value) => ({ ...value, theme: event.target.value }))}>
              <option value="light">Light Theme</option>
              <option value="dark">Dark Theme</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">Currency
            <select className="input" value={settings.currency} onChange={(event) => setSettings((value) => ({ ...value, currency: event.target.value }))}>
              {["INR", "USD", "EUR", "GBP"].map((currency) => <option key={currency}>{currency}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel">
          <h2 className="text-lg font-black">Data Portability</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Export a complete localStorage backup or import one from another browser.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => downloadJson(exportJson())}><FiDownload /> Export JSON</button>
            <button className="btn-secondary" onClick={() => inputRef.current?.click()}><FiUpload /> Import JSON</button>
            <input
              ref={inputRef}
              className="hidden"
              type="file"
              accept="application/json"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                try {
                  importJson(await file.text());
                } catch {
                  notify("Import failed", "warning");
                }
                event.target.value = "";
              }}
            />
          </div>
        </div>

        <div className="panel">
          <h2 className="text-lg font-black">Reset Workspace</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Clear transactions, budgets, savings goals, recurring payments, and cached predictions.</p>
          <button className="btn-secondary mt-5 border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/10" onClick={() => setPendingReset(true)}>
            <FiRefreshCw /> Reset All Data
          </button>
        </div>
      </section>

      <section className="panel">
        <h2 className="text-lg font-black">About Project</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          FinVault is a frontend-only React personal finance dashboard built with Vite, Tailwind CSS, React Router, Context API, localStorage, Recharts, React Icons, and jsPDF.
        </p>
      </section>

      <ConfirmModal
        open={pendingReset}
        title="Reset all FinVault data?"
        message="This clears the locally stored finance workspace in this browser."
        onCancel={() => setPendingReset(false)}
        onConfirm={() => {
          resetAll();
          setPendingReset(false);
        }}
      />
    </div>
  );
}
