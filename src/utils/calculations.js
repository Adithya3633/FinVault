export const incomeCategories = ["Salary", "Freelance", "Investment", "Bonus", "Other"];
export const expenseCategories = ["Food", "Shopping", "Transport", "Bills", "Entertainment", "Health", "Education", "Travel", "Rent", "Groceries", "Other"];
export const paymentMethods = ["UPI", "Credit Card", "Debit Card", "Bank Transfer", "Cash", "Wallet"];

export const currencySymbols = {
  INR: "INR",
  USD: "$",
  EUR: "EUR",
  GBP: "GBP",
};

export function formatCurrency(amount, currency = "INR") {
  return `${currencySymbols[currency] || currency} ${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

export function monthKey(date = new Date()) {
  return new Date(date).toISOString().slice(0, 7);
}

export function daysUntil(date) {
  return Math.ceil((new Date(date) - new Date()) / 86400000);
}

export function calculateSummary(transactions, budgets, savingsGoals) {
  const income = transactions.filter((item) => item.type === "Income").reduce((sum, item) => sum + Number(item.amount), 0);
  const expenses = transactions.filter((item) => item.type === "Expense").reduce((sum, item) => sum + Number(item.amount), 0);
  const monthlyBudget = budgets.reduce((sum, item) => sum + Number(item.amount), 0);
  const totalSaved = savingsGoals.reduce((sum, item) => sum + Number(item.current), 0);
  return {
    balance: income - expenses,
    income,
    expenses,
    netSavings: income - expenses + totalSaved,
    monthlyBudget,
    budgetRemaining: monthlyBudget - expenses,
    totalSaved,
  };
}

export function categoryExpenses(transactions) {
  const grouped = {};
  transactions.filter((item) => item.type === "Expense").forEach((item) => {
    grouped[item.category] = (grouped[item.category] || 0) + Number(item.amount);
  });
  return Object.entries(grouped).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

export function monthlyTrend(transactions) {
  const grouped = {};
  transactions.forEach((item) => {
    const key = monthKey(item.date);
    grouped[key] ||= { month: key, income: 0, expenses: 0, savings: 0 };
    if (item.type === "Income") grouped[key].income += Number(item.amount);
    if (item.type === "Expense") grouped[key].expenses += Number(item.amount);
    grouped[key].savings = grouped[key].income - grouped[key].expenses;
  });
  return Object.values(grouped).sort((a, b) => a.month.localeCompare(b.month));
}

export function savingsTrend(transactions) {
  return monthlyTrend(transactions).map((item, index, items) => ({
    ...item,
    cumulativeSavings: items.slice(0, index + 1).reduce((sum, month) => sum + month.savings, 0),
  }));
}

export function budgetUtilization(transactions, budgets) {
  return budgets.map((budget) => {
    const spent = transactions
      .filter((item) => item.type === "Expense" && item.category === budget.category && monthKey(item.date) === monthKey())
      .reduce((sum, item) => sum + Number(item.amount), 0);
    const amount = Number(budget.amount);
    return { ...budget, spent, remaining: amount - spent, percent: amount ? Math.min((spent / amount) * 100, 999) : 0 };
  });
}

export function calculateHealthScore(transactions, budgets, savingsGoals) {
  const summary = calculateSummary(transactions, budgets, savingsGoals);
  const savingsRate = summary.income ? Math.max((summary.income - summary.expenses) / summary.income, 0) : 0;
  const budgetUse = summary.monthlyBudget ? summary.expenses / summary.monthlyBudget : 0.7;
  const goalCompletion = savingsGoals.length
    ? savingsGoals.reduce((sum, goal) => sum + Math.min(Number(goal.current) / Number(goal.target || 1), 1), 0) / savingsGoals.length
    : 0.45;
  const expenseRatio = summary.income ? summary.expenses / summary.income : 0.55;
  const score = Math.round(
    Math.min(100, savingsRate * 35 + (1 - Math.min(budgetUse, 1)) * 25 + goalCompletion * 25 + (1 - Math.min(expenseRatio, 1)) * 15)
  );
  const suggestions = [];
  if (budgetUse > 0.9) suggestions.push("Trim discretionary spending to keep this month inside budget.");
  if (savingsRate < 0.2) suggestions.push("Raise savings above 20% of income for stronger resilience.");
  if (goalCompletion < 0.35) suggestions.push("Add a weekly transfer toward your top savings goal.");
  if (!suggestions.length) suggestions.push("Your finances are balanced. Keep the current rhythm.");
  return { score, suggestions };
}

export function upcomingRecurring(recurring) {
  const now = new Date();
  return recurring
    .map((item) => ({ ...item, dueIn: daysUntil(item.nextDate) }))
    .filter((item) => item.dueIn >= -1)
    .sort((a, b) => new Date(a.nextDate) - new Date(b.nextDate))
    .slice(0, 6)
    .map((item) => ({ ...item, status: new Date(item.nextDate) <= now ? "Due" : `${item.dueIn} days` }));
}

export function averageDailySpending(transactions) {
  const expenses = transactions.filter((item) => item.type === "Expense");
  const dates = new Set(expenses.map((item) => item.date));
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  return dates.size ? Math.round(total / dates.size) : 0;
}

export function averageMonthlySavings(transactions) {
  const trends = monthlyTrend(transactions);
  return trends.length ? Math.round(trends.reduce((sum, item) => sum + item.savings, 0) / trends.length) : 0;
}

export function transactionTimeline(transactions) {
  return [...transactions].sort((a, b) => b.date.localeCompare(a.date));
}

export function dailySpendingHeatmap(transactions) {
  const grouped = {};
  transactions
    .filter((item) => item.type === "Expense")
    .forEach((item) => {
      grouped[item.date] = (grouped[item.date] || 0) + Number(item.amount);
    });
  return Object.entries(grouped)
    .map(([date, amount]) => ({ date, amount }))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-35);
}
