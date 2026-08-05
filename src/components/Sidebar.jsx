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
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 bg-vault-navy p-5 text-white lg:block">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-400 text-xl font-black text-vault-navy">FV</div>
          <div>
            <p className="text-lg font-black">FinVault</p>
            <p className="text-xs text-cyan-100/70">Premium money command</p>
          </div>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive ? "bg-white text-vault-navy shadow-glow" : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <item.icon /> {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-white/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-emerald-300">
            <FiActivity /> <span className="text-sm font-bold">Vault Pulse</span>
          </div>
          <p className="text-sm text-slate-200">Budget, goals, and upcoming payments refresh instantly from local data.</p>
        </div>
      </aside>
      <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-7 border-t border-slate-200 bg-white/95 px-1 py-2 backdrop-blur dark:border-white/10 dark:bg-slate-950/95 lg:hidden">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `grid place-items-center gap-1 text-[10px] ${isActive ? "text-emerald-500" : "text-slate-500"}`}>
            <item.icon className="text-lg" />
            <span>{item.label.split(" ")[0]}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
