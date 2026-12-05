import { useRef, useState } from "react";
import { FiCheck, FiDownload, FiMoon, FiRefreshCw, FiSun, FiUpload } from "react-icons/fi";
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
        <h2 className="text-2xl font-bold tracking-tight">Make FinVault yours</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Choose how your workspace looks and how amounts are displayed.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <fieldset className="grid gap-2 text-sm font-semibold">
            <legend>Appearance</legend>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "light", label: "Light", icon: FiSun, preview: "bg-[#f5f7f6]" },
                { value: "dark", label: "Dark", icon: FiMoon, preview: "bg-[#10231f]" },
              ].map(({ value, label, icon: Icon, preview }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={settings.theme === value}
                  onClick={() => setSettings((current) => ({ ...current, theme: value }))}
                  className={`rounded-xl border p-3 text-left transition ${settings.theme === value ? "border-emerald-600 ring-2 ring-emerald-100 dark:border-emerald-400 dark:ring-emerald-400/20" : "border-slate-200 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20"}`}
                >
                  <span className={`mb-3 block h-12 rounded-lg border border-black/5 ${preview}`} />
                  <span className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><Icon />{label}</span>
                    {settings.theme === value && <FiCheck className="text-emerald-600 dark:text-emerald-400" aria-label="Selected" />}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <label className="grid gap-2 text-sm font-semibold">Currency
            <select className="input" value={settings.currency} onChange={(event) => setSettings((value) => ({ ...value, currency: event.target.value }))}>
              {["INR", "USD", "EUR", "GBP"].map((currency) => <option key={currency}>{currency}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Data portability</p>
          <h2 className="mt-1 text-lg font-bold">Back up your workspace</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">JSON keeps your transactions, budgets, and goals in a restorable backup. Use the Reports page for a shareable PDF summary.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => downloadJson(exportJson())}><FiDownload /> Download backup</button>
            <button className="btn-secondary" onClick={() => inputRef.current?.click()}><FiUpload /> Restore backup</button>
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
          <p className="text-sm font-semibold text-rose-500">Danger zone</p>
          <h2 className="mt-1 text-lg font-bold">Reset workspace</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Clear transactions, budgets, savings goals, recurring payments, and cached predictions.</p>
          <button className="btn-secondary mt-5 border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/10" onClick={() => setPendingReset(true)}>
            <FiRefreshCw /> Reset All Data
          </button>
        </div>
      </section>

      <section className="panel">
        <h2 className="text-lg font-bold">About FinVault</h2>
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
