import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import AnalyticsCard from "../components/AnalyticsCard.jsx";
import DashboardCard from "../components/DashboardCard.jsx";
import { useFinance } from "../context/FinanceContext.jsx";
import {
  averageDailySpending,
  averageMonthlySavings,
  budgetUtilization,
  categoryExpenses,
  dailySpendingHeatmap,
  formatCurrency,
  monthlyTrend,
  savingsTrend,
} from "../utils/calculations.js";
import { FiActivity, FiBarChart2, FiPieChart, FiTrendingUp } from "react-icons/fi";

const colors = ["#10b981", "#06b6d4", "#4f46e5", "#f43f5e", "#f59e0b", "#64748b", "#14b8a6"];

export default function Analytics() {
  const { transactions, budgets, savingsGoals, settings, health } = useFinance();
  const trends = monthlyTrend(transactions);
  const categories = categoryExpenses(transactions);
  const savings = savingsTrend(transactions);
  const utilization = budgetUtilization(transactions, budgets);
  const heatmap = dailySpendingHeatmap(transactions);
  const topGoal = [...savingsGoals].sort((a, b) => b.current / b.target - a.current / a.target)[0];
  const tooltipStyle = settings.theme === "dark"
    ? { backgroundColor: "#122721", border: "1px solid #29443b", borderRadius: 12, color: "#f1f5f9" }
    : { backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, color: "#0f172a" };

  return (
    <div className="space-y-6 pb-16 lg:pb-0">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard title="Avg Daily Spending" value={formatCurrency(averageDailySpending(transactions), settings.currency)} icon={FiActivity} accent="indigo" />
        <DashboardCard title="Avg Monthly Savings" value={formatCurrency(averageMonthlySavings(transactions), settings.currency)} icon={FiTrendingUp} accent="emerald" />
        <DashboardCard title="Financial Health" value={`${health.score}/100`} icon={FiPieChart} accent="cyan" />
        <DashboardCard title="Top Goal" value={topGoal ? topGoal.name : "No goals"} icon={FiBarChart2} accent="slate" />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <AnalyticsCard title="Monthly Income vs Expense">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trends}>
              <CartesianGrid strokeDasharray="3 3" stroke={settings.theme === "dark" ? "#29443b" : "#e2e8f0"} />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="expenses" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </AnalyticsCard>

        <AnalyticsCard title="Savings Growth">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={savings}>
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="cumulativeSavings" stroke="#10b981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </AnalyticsCard>

        <AnalyticsCard title="Category Wise Expenses">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categories} dataKey="value" nameKey="name" innerRadius={58} outerRadius={96} paddingAngle={3}>
                {categories.map((entry, index) => <Cell key={entry.name} fill={colors[index % colors.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </AnalyticsCard>

        <AnalyticsCard title="Budget Utilization">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={utilization}>
              <XAxis dataKey="category" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="percent" fill="#06b6d4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </AnalyticsCard>
      </section>

      <section className="panel">
        <h2 className="mb-4 text-lg font-black">Daily Spending Heatmap</h2>
        <div className="grid grid-cols-7 gap-2">
          {heatmap.map((day) => {
            const intensity = Math.min(1, day.amount / 10000);
            return (
              <div key={day.date} className="aspect-square rounded-lg border border-slate-200 p-2 text-[10px] dark:border-[#29443b]" style={{ backgroundColor: `rgba(16, 185, 129, ${0.12 + intensity * 0.65})` }}>
                <span className="font-bold">{new Date(day.date).getDate()}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
