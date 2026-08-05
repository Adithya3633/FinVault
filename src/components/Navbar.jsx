import { Link, useLocation } from "react-router-dom";
import { FiBell, FiMoon, FiPlus, FiSun } from "react-icons/fi";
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

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-slate-50/85 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-vault-navy/85 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-500">FinVault</p>
          <h1 className="text-2xl font-bold">{titles[pathname] || "Dashboard"}</h1>
        </div>
        <div className="flex items-center gap-2">
          {toast && (
            <div className="hidden rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200 sm:block">
              {toast.message}
            </div>
          )}
          <button className="btn-secondary h-11 w-11 px-0" aria-label="Notifications" title="Notifications">
            <FiBell />
          </button>
          <button
            className="btn-secondary h-11 w-11 px-0"
            onClick={() => setSettings((value) => ({ ...value, theme: nextTheme }))}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {settings.theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <Link to="/transactions/new" className="btn-primary">
            <FiPlus /> <span className="hidden sm:inline">Quick Add</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
