import jsPDF from "jspdf";
import { formatCurrency } from "./calculations.js";

export function exportFinancePdf({ summary, transactions, budgets, savingsGoals, prediction, currency }) {
  const doc = new jsPDF();
  const line = (label, value, y) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, 16, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(value), 82, y);
  };

  doc.setFillColor(7, 17, 31);
  doc.rect(0, 0, 210, 36, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text("FinVault Financial Report", 16, 23);
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(12);
  line("Current Balance", formatCurrency(summary.balance, currency), 52);
  line("Total Income", formatCurrency(summary.income, currency), 62);
  line("Total Expenses", formatCurrency(summary.expenses, currency), 72);
  line("Predicted Expenses", formatCurrency(prediction.predictedExpenses, currency), 82);
  line("Budget Usage Forecast", `${prediction.expectedBudgetUsage}%`, 92);

  doc.setFont("helvetica", "bold");
  doc.text("Budgets", 16, 110);
  doc.setFont("helvetica", "normal");
  budgets.slice(0, 8).forEach((budget, index) => {
    doc.text(`${budget.category}: ${formatCurrency(budget.amount, currency)}`, 18, 120 + index * 7);
  });

  doc.setFont("helvetica", "bold");
  doc.text("Savings Goals", 112, 110);
  doc.setFont("helvetica", "normal");
  savingsGoals.slice(0, 8).forEach((goal, index) => {
    doc.text(`${goal.name}: ${formatCurrency(goal.current, currency)} / ${formatCurrency(goal.target, currency)}`, 114, 120 + index * 7);
  });

  doc.addPage();
  doc.setFont("helvetica", "bold");
  doc.text("Transactions", 16, 20);
  doc.setFont("helvetica", "normal");
  const headers = ["Date", "Type", "Category", "Amount", "Description"];
  const cols = [16, 46, 86, 136, 162];
  headers.forEach((text, index) => doc.text(text, cols[index], 24));
  doc.setFontSize(10);
  transactions.slice(0, 20).forEach((item, index) => {
    const y = 32 + index * 8;
    doc.text(item.date, cols[0], y);
    doc.text(item.type, cols[1], y);
    doc.text(item.category, cols[2], y);
    doc.text(formatCurrency(item.amount, currency), cols[3], y);
    const description = item.description || "-";
    const splitDesc = doc.splitTextToSize(description, 42);
    doc.text(splitDesc, cols[4], y);
  });
  doc.save("finvault-report.pdf");
}
