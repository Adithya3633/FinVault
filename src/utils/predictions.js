import { monthKey } from "./calculations.js";

export function buildPrediction(transactions, budgets) {
  const expenses = transactions.filter((item) => item.type === "Expense");
  const income = transactions.filter((item) => item.type === "Income");
  const recentMonths = [...new Set(expenses.map((item) => monthKey(item.date)))].sort().slice(-3);
  const monthTotals = recentMonths.map((key) =>
    expenses.filter((item) => monthKey(item.date) === key).reduce((sum, item) => sum + Number(item.amount), 0)
  );
  const weeklyAverage = expenses.reduce((sum, item) => sum + Number(item.amount), 0) / Math.max(1, Math.ceil(expenses.length / 7));
  const predictedExpenses = Math.round(monthTotals.length ? monthTotals.reduce((a, b) => a + b, 0) / monthTotals.length : weeklyAverage * 4);
  const incomeMonths = new Set(income.map((item) => monthKey(item.date))).size;
  const averageIncome = income.length ? income.reduce((sum, item) => sum + Number(item.amount), 0) / Math.max(1, incomeMonths) : 0;
  const budgetTotal = budgets.reduce((sum, item) => sum + Number(item.amount), 0);
  const categoryTotals = expenses.reduce((grouped, item) => {
    grouped[item.category] = (grouped[item.category] || 0) + Number(item.amount);
    return grouped;
  }, {});
  const confidence = Math.min(96, 45 + Math.min(expenses.length, 30) + recentMonths.length * 7);
  return {
    predictedExpenses,
    predictedSavings: Math.round(averageIncome - predictedExpenses),
    expectedBudgetUsage: budgetTotal ? Math.round((predictedExpenses / budgetTotal) * 100) : 0,
    confidence,
    topProjectedCategory: Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]?.[0] || "None",
  };
}
