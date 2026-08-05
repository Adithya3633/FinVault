import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { budgetUtilization, calculateHealthScore, calculateSummary } from "../utils/calculations.js";
import { buildPrediction } from "../utils/predictions.js";

const FinanceContext = createContext(null);

const seedTransactions = [
  { id: "t1", amount: 145000, type: "Income", category: "Salary", date: "2026-08-01", description: "Monthly salary", paymentMethod: "Bank Transfer", notes: "Primary income", recurring: true },
  { id: "t2", amount: 18000, type: "Expense", category: "Rent", date: "2026-08-02", description: "Apartment rent", paymentMethod: "Bank Transfer", notes: "Auto paid", recurring: true },
  { id: "t3", amount: 4200, type: "Expense", category: "Food", date: "2026-08-03", description: "Weekend dinners", paymentMethod: "Credit Card", notes: "Family outing", recurring: false },
  { id: "t4", amount: 7200, type: "Expense", category: "Groceries", date: "2026-07-28", description: "Monthly grocery run", paymentMethod: "UPI", notes: "", recurring: false },
  { id: "t5", amount: 16000, type: "Income", category: "Freelance", date: "2026-07-18", description: "Design system audit", paymentMethod: "Bank Transfer", notes: "", recurring: false },
  { id: "t6", amount: 5200, type: "Expense", category: "Shopping", date: "2026-07-13", description: "Workwear refresh", paymentMethod: "Debit Card", notes: "", recurring: false },
  { id: "t7", amount: 2500, type: "Expense", category: "Entertainment", date: "2026-06-20", description: "Concert tickets", paymentMethod: "Credit Card", notes: "", recurring: false },
  { id: "t8", amount: 12500, type: "Expense", category: "Travel", date: "2026-06-09", description: "Goa flights", paymentMethod: "Credit Card", notes: "Booked early", recurring: false },
  { id: "t9", amount: 9000, type: "Income", category: "Investment", date: "2026-06-01", description: "Dividend payout", paymentMethod: "Bank Transfer", notes: "", recurring: false },
];

const seedBudgets = [
  { id: "b1", category: "Food", amount: 10000 },
  { id: "b2", category: "Shopping", amount: 7000 },
  { id: "b3", category: "Travel", amount: 14000 },
  { id: "b4", category: "Bills", amount: 9000 },
  { id: "b5", category: "Groceries", amount: 9500 },
];

const seedGoals = [
  { id: "s1", name: "Emergency Fund", target: 300000, current: 142000, deadline: "2026-12-31", category: "Safety" },
  { id: "s2", name: "New Laptop", target: 180000, current: 76000, deadline: "2026-10-30", category: "Gear" },
  { id: "s3", name: "Vacation", target: 120000, current: 86000, deadline: "2026-11-15", category: "Travel" },
];

const seedRecurring = [
  { id: "r1", title: "Salary", amount: 145000, type: "Income", category: "Salary", frequency: "Monthly", nextDate: "2026-09-01" },
  { id: "r2", title: "Rent", amount: 18000, type: "Expense", category: "Rent", frequency: "Monthly", nextDate: "2026-09-02" },
  { id: "r3", title: "Netflix", amount: 649, type: "Expense", category: "Entertainment", frequency: "Monthly", nextDate: "2026-08-12" },
  { id: "r4", title: "SIP", amount: 15000, type: "Expense", category: "Investment", frequency: "Monthly", nextDate: "2026-08-10" },
];

const defaultSettings = { theme: "light", currency: "INR" };

function makeId(prefix) {
  const randomId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  return `${prefix}-${randomId}`;
}

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useLocalStorage("finvault.transactions", seedTransactions);
  const [budgets, setBudgets] = useLocalStorage("finvault.budgets", seedBudgets);
  const [savingsGoals, setSavingsGoals] = useLocalStorage("finvault.savingsGoals", seedGoals);
  const [recurring, setRecurring] = useLocalStorage("finvault.recurring", seedRecurring);
  const [settings, setSettings] = useLocalStorage("finvault.settings", defaultSettings);
  const [predictionCache, setPredictionCache] = useLocalStorage("finvault.predictions", {});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", settings.theme === "dark");
  }, [settings.theme]);

  const notify = (message, tone = "success") => {
    setToast({ message, tone, id: Date.now() });
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(null), 3200);
  };

  const summary = useMemo(() => calculateSummary(transactions, budgets, savingsGoals), [transactions, budgets, savingsGoals]);
  const health = useMemo(() => calculateHealthScore(transactions, budgets, savingsGoals), [transactions, budgets, savingsGoals]);
  const budgetStatus = useMemo(() => budgetUtilization(transactions, budgets), [transactions, budgets]);
  const prediction = useMemo(() => buildPrediction(transactions, budgets), [transactions, budgets]);

  useEffect(() => {
    setPredictionCache({ ...prediction, generatedAt: new Date().toISOString() });
  }, [prediction, setPredictionCache]);

  const addTransaction = (data) => {
    setTransactions((items) => [{ ...data, id: makeId("t"), amount: Number(data.amount) }, ...items]);
    notify("Transaction added");
    if (data.type === "Expense") {
      const budget = budgetStatus.find((item) => item.category === data.category);
      if (budget && budget.spent + Number(data.amount) > budget.amount) notify("Budget exceeded", "warning");
    }
  };

  const updateTransaction = (id, data) => {
    setTransactions((items) => items.map((item) => (item.id === id ? { ...item, ...data, amount: Number(data.amount) } : item)));
    notify("Transaction updated");
  };

  const deleteTransaction = (id) => {
    setTransactions((items) => items.filter((item) => item.id !== id));
    notify("Transaction deleted", "info");
  };

  const upsertBudget = (data) => {
    if (data.id) {
      setBudgets((items) => items.map((item) => (item.id === data.id ? { ...item, ...data, amount: Number(data.amount) } : item)));
      notify("Budget updated");
    } else {
      setBudgets((items) => [{ ...data, id: makeId("b"), amount: Number(data.amount) }, ...items]);
      notify("Budget created");
    }
  };

  const deleteBudget = (id) => {
    setBudgets((items) => items.filter((item) => item.id !== id));
    notify("Budget deleted", "info");
  };

  const upsertSavingsGoal = (data) => {
    const normalized = { ...data, target: Number(data.target), current: Number(data.current) };
    if (data.id) {
      setSavingsGoals((items) => items.map((item) => (item.id === data.id ? normalized : item)));
      notify("Savings goal updated");
    } else {
      setSavingsGoals((items) => [{ ...normalized, id: makeId("s") }, ...items]);
      notify(Number(data.current) >= Number(data.target) ? "Goal completed" : "Savings goal created");
    }
  };

  const deleteSavingsGoal = (id) => {
    setSavingsGoals((items) => items.filter((item) => item.id !== id));
    notify("Savings goal deleted", "info");
  };

  const upsertRecurring = (data) => {
    const normalized = { ...data, amount: Number(data.amount) };
    if (data.id) {
      setRecurring((items) => items.map((item) => (item.id === data.id ? normalized : item)));
      notify("Recurring payment updated");
    } else {
      setRecurring((items) => [{ ...normalized, id: makeId("r") }, ...items]);
      notify("Recurring payment created");
    }
  };

  const deleteRecurring = (id) => {
    setRecurring((items) => items.filter((item) => item.id !== id));
    notify("Recurring payment deleted", "info");
  };

  const exportJson = () => JSON.stringify({ transactions, budgets, savingsGoals, recurring, settings, predictionCache }, null, 2);

  const exportCsv = () => {
    const header = ["Date", "Type", "Category", "Description", "Amount", "Payment Method", "Recurring", "Notes"];
    const rows = transactions.map((item) =>
      [item.date, item.type, item.category, item.description, item.amount, item.paymentMethod, item.recurring ? "Yes" : "No", item.notes || ""]
        .map((value) => `"${String(value).replaceAll('"', '""')}"`)
        .join(",")
    );
    return [header.join(","), ...rows].join("\n");
  };

  const importJson = (raw) => {
    const data = JSON.parse(raw);
    if (Array.isArray(data.transactions)) setTransactions(data.transactions);
    if (Array.isArray(data.budgets)) setBudgets(data.budgets);
    if (Array.isArray(data.savingsGoals)) setSavingsGoals(data.savingsGoals);
    if (Array.isArray(data.recurring)) setRecurring(data.recurring);
    if (data.settings) setSettings({ ...defaultSettings, ...data.settings });
    notify("Data imported successfully");
  };

  const resetAll = () => {
    setTransactions([]);
    setBudgets([]);
    setSavingsGoals([]);
    setRecurring([]);
    setPredictionCache({});
    notify("All FinVault data reset", "warning");
  };

  const value = {
    transactions,
    budgets,
    savingsGoals,
    recurring,
    settings,
    setSettings,
    summary,
    health,
    budgetStatus,
    prediction,
    predictionCache,
    toast,
    notify,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    upsertBudget,
    deleteBudget,
    upsertSavingsGoal,
    deleteSavingsGoal,
    upsertRecurring,
    deleteRecurring,
    exportJson,
    exportCsv,
    importJson,
    resetAll,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error("useFinance must be used inside FinanceProvider");
  return context;
}
