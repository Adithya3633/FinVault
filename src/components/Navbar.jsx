import { Link, useLocation } from "react-router-dom";
import { FiMoon, FiPlus, FiSun } from "react-icons/fi";
import { useFinance } from "../context/FinanceContext.jsx";

const titles = {
  "/": "Dashboard",
  "/transactions": "Transactions",
  "/transactions/new": "Add Transaction",
  "/budgets": "Budgets",
  "/savings": "Savings",
  "/analytics": "Analytics",
  "/reports": "Reports",
  "/settings": "Settings",
};

export default function Navbar() {
  const { pathname } = useLocation();
  const { settings, setSettings, toast } = useFinance();
  const nextTheme = settings.theme === "dark" ? "light" : "dark";
  const today = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-[#f3f6f4]/90 px-4 py-4 backdrop-blur-xl dark:border-[#1e382f] dark:bg-[#091512]/90 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">FinVault <span className="px-1 text-slate-300">/</span> Workspace</p>
          <h1 className="mt-0.5 text-xl font-bold tracking-tight sm:text-2xl">{titles[pathname] || "Dashboard"}</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-sm font-medium text-slate-500 dark:text-slate-400 md:block">{today}</span>
          {toast && (
            <div className="hidden rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200 sm:block">
              {toast.message}
            </div>
          )}
          <button
            className="btn-secondary h-10 w-10 px-0"
            onClick={() => setSettings((value) => ({ ...value, theme: nextTheme }))}
            aria-label="Toggle theme"
            title={`Switch to ${nextTheme} theme`}
          >
            {settings.theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <Link to="/transactions/new" className="btn-primary h-10 px-3 sm:px-4">
            <FiPlus /> <span className="hidden sm:inline">Quick Add</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
