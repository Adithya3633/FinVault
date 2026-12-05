import { NavLink } from "react-router-dom";
import { FiActivity, FiBarChart2, FiCreditCard, FiFileText, FiGrid, FiPieChart, FiSettings, FiTarget } from "react-icons/fi";

const navItems = [
  { to: "/", label: "Dashboard", icon: FiGrid },
  { to: "/transactions", label: "Transactions", icon: FiCreditCard },
  { to: "/budgets", label: "Budgets", icon: FiPieChart },
  { to: "/savings", label: "Savings", icon: FiTarget },
  { to: "/analytics", label: "Analytics", icon: FiBarChart2 },
  { to: "/reports", label: "Reports", icon: FiFileText },
  { to: "/settings", label: "Settings", icon: FiSettings },
];

export default function Sidebar() {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200/80 bg-white p-5 text-slate-900 transition-colors dark:border-[#1e382f] dark:bg-[#10231f] dark:text-slate-100 lg:block">
        <div className="mb-9 flex items-center gap-3 px-1">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-400 text-lg font-black text-[#10231f] shadow-[0_8px_20px_rgba(52,211,153,0.16)]">FV</div>
          <div>
            <p className="text-base font-bold tracking-tight">FinVault</p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Personal finance, clearly.</p>
          </div>
        </div>
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">Workspace</p>
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-100 text-emerald-900 shadow-sm dark:bg-emerald-400 dark:text-[#10231f]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                }`
              }
            >
              <item.icon className="text-[17px]" /> {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/[0.08] dark:bg-white/[0.04]">
          <div className="mb-2 flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
            <FiActivity /> <span className="text-sm font-semibold">Your data stays yours</span>
          </div>
          <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">Your finances are stored locally on this device and update as you go.</p>
        </div>
      </aside>
      <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-7 border-t border-slate-200/80 bg-white/95 px-1 py-2 backdrop-blur dark:border-[#1e382f] dark:bg-[#10231f] lg:hidden">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `grid place-items-center gap-1 text-[10px] ${isActive ? "text-emerald-700 dark:text-emerald-300" : "text-slate-500 dark:text-slate-400"}`}>
            <item.icon className="text-lg" />
            <span>{item.label.split(" ")[0]}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
