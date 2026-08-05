import { Link } from "react-router-dom";
import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FiArrowDownCircle, FiArrowUpCircle, FiCreditCard, FiShield, FiTrendingUp } from "react-icons/fi";
import DashboardCard from "../components/DashboardCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import TransactionCard from "../components/TransactionCard.jsx";
import { useFinance } from "../context/FinanceContext.jsx";
import { categoryExpenses, formatCurrency, monthlyTrend, upcomingRecurring } from "../utils/calculations.js";

const colors = ["#10b981", "#06b6d4", "#4f46e5", "#f43f5e", "#f59e0b", "#64748b"];

export default function Dashboard() {
  const { transactions, recurring, savingsGoals, summary, health, prediction, settings } = useFinance();
  const trends = monthlyTrend(transactions);
  const categories = categoryExpenses(transactions);
  const upcoming = upcomingRecurring(recurring);

  return (
    <div className="space-y-6 pb-16 lg:pb-0">
      <section className="overflow-hidden rounded-3xl bg-vault-navy p-6 text-white shadow-soft">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-emerald-300">Current Balance</p>
            <h2 className="mt-2 text-4xl font-black sm:text-5xl">{formatCurrency(summary.balance, settings.currency)}</h2>
            <p className="mt-3 max-w-xl text-slate-300">Your premium personal finance command center for spending, budgets, savings goals, and next-month forecasts.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-xs text-slate-300">Health</p><p className="text-2xl font-black">{health.score}/100</p></div>
            <div className="rounded-2xl bg-white/10 p-4"><p className="text-xs text-slate-300">Forecast</p><p className="text-2xl font-black">{prediction.confidence}%</p></div>
            <Link className="grid place-items-center rounded-2xl bg-emerald-400 p-4 font-black text-vault-navy" to="/transactions/new">Quick Add</Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard title="Total Income" value={formatCurrency(summary.income, settings.currency)} icon={FiArrowUpCircle} accent="emerald" />
        <DashboardCard title="Total Expenses" value={formatCurrency(summary.expenses, settings.currency)} icon={FiArrowDownCircle} accent="indigo" />
        <DashboardCard title="Net Savings" value={formatCurrency(summary.netSavings, settings.currency)} icon={FiTrendingUp} accent="cyan" />
        <DashboardCard title="Budget Remaining" value={formatCurrency(summary.budgetRemaining, settings.currency)} icon={FiCreditCard} accent="slate" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="panel">
          <h2 className="mb-4 text-lg font-black">Monthly Spending Trend</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends}>
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} />
                <Line type="monotone" dataKey="expenses" stroke="#4f46e5" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel">
          <h2 className="mb-4 text-lg font-black">Expense Breakdown</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categories} dataKey="value" nameKey="name" innerRadius={62} outerRadius={96} paddingAngle={3}>
                  {categories.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="panel xl:col-span-2">
          <h2 className="mb-4 text-lg font-black">Recent Transactions</h2>
          <div className="space-y-3">
            {transactions.slice(0, 4).map((transaction) => <TransactionCard key={transaction.id} transaction={transaction} />)}
            {!transactions.length && <EmptyState title="No transactions yet" />}
          </div>
        </div>
        <div className="space-y-6">
          <div className="panel">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-black"><FiShield /> Financial Health</h2>
            <div className="text-5xl font-black text-emerald-500">{health.score}<span className="text-xl text-slate-400">/100</span></div>
            <div className="mt-4 space-y-2">{health.suggestions.map((item) => <p key={item} className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800">{item}</p>)}</div>
          </div>
          <div className="panel">
            <h2 className="mb-4 text-lg font-black">Monthly Prediction</h2>
            <p className="text-3xl font-black">{formatCurrency(prediction.predictedExpenses, settings.currency)}</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Expected expenses · {prediction.expectedBudgetUsage}% budget usage · {prediction.confidence}% confidence</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel">
          <h2 className="mb-4 text-lg font-black">Savings Goals</h2>
          <div className="space-y-3">{savingsGoals.slice(0, 3).map((goal) => <div key={goal.id} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><div className="flex justify-between text-sm font-bold"><span>{goal.name}</span><span>{Math.round((goal.current / goal.target) * 100)}%</span></div><div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }} /></div></div>)}</div>
        </div>
        <div className="panel">
          <h2 className="mb-4 text-lg font-black">Upcoming Recurring Payments</h2>
          <div className="space-y-3">{upcoming.map((item) => <div key={item.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800"><span className="font-bold">{item.title}</span><span className="text-sm text-slate-500">{item.status}</span></div>)}</div>
        </div>
      </section>
    </div>
  );
}
