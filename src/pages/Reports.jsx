import { FiDownload, FiFileText } from "react-icons/fi";
import DashboardCard from "../components/DashboardCard.jsx";
import TransactionCard from "../components/TransactionCard.jsx";
import { useFinance } from "../context/FinanceContext.jsx";
import { exportFinancePdf } from "../utils/pdfExport.js";
import { formatCurrency } from "../utils/calculations.js";

function downloadText(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function Reports() {
  const { summary, transactions, budgets, savingsGoals, prediction, settings, health, exportCsv, notify } = useFinance();

  return (
    <div className="space-y-6 pb-16 lg:pb-0">
      <section className="panel flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Your finances at a glance</p>
          <h2 className="text-2xl font-bold tracking-tight">Reports &amp; exports</h2>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">Download a polished PDF for sharing or a CSV to explore your transaction data in a spreadsheet.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            className="btn-primary"
            onClick={() => {
              exportFinancePdf({ summary, transactions, budgets, savingsGoals, prediction, currency: settings.currency, health });
              notify("Export successful");
            }}
          >
            <FiFileText /> Download PDF report
          </button>
          <button className="btn-secondary" onClick={() => downloadText("finvault-transactions.csv", exportCsv(), "text/csv")}><FiDownload /> Export CSV</button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard title="Balance" value={formatCurrency(summary.balance, settings.currency)} />
        <DashboardCard title="Income" value={formatCurrency(summary.income, settings.currency)} />
        <DashboardCard title="Expenses" value={formatCurrency(summary.expenses, settings.currency)} />
        <DashboardCard title="Forecast" value={formatCurrency(prediction.predictedExpenses, settings.currency)} />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="panel">
          <h2 className="mb-4 text-lg font-black">Budget Summary</h2>
          <div className="space-y-3">{budgets.map((budget) => <div key={budget.id} className="flex justify-between rounded-xl bg-slate-50 p-3 text-sm dark:bg-[#1a342d]"><span>{budget.category}</span><b>{formatCurrency(budget.amount, settings.currency)}</b></div>)}</div>
        </div>
        <div className="panel">
          <h2 className="mb-4 text-lg font-black">Savings Summary</h2>
          <div className="space-y-3">{savingsGoals.map((goal) => <div key={goal.id} className="flex justify-between rounded-xl bg-slate-50 p-3 text-sm dark:bg-[#1a342d]"><span>{goal.name}</span><b>{Math.round((goal.current / goal.target) * 100)}%</b></div>)}</div>
        </div>
      </section>

      <section className="panel">
        <h2 className="mb-4 text-lg font-black">Transaction List</h2>
        <div className="space-y-3">{transactions.slice(0, 8).map((item) => <TransactionCard key={item.id} transaction={item} />)}</div>
      </section>
    </div>
  );
}
