# FinVault

FinVault is a personal finance dashboard for tracking income, expenses, budgets, recurring payments, and savings goals. Review your finances in one place with interactive charts, simple forecasts, and downloadable reports.

The app runs entirely in your browser. Your finance data is stored in local storage; there is no account, backend, or bank connection.

## Screenshots

<p align="center">
  <img src="./assets/screenshots/dashboard-light.png" alt="FinVault dashboard in light theme" width="49%">
  <img src="./assets/screenshots/dashboard-dark.png" alt="FinVault dashboard in dark theme" width="49%">
</p>
<p align="center"><em>Dashboard in light and dark themes</em></p>

<p align="center">
  <img src="./assets/screenshots/transactions-light.png" alt="FinVault transaction search, filters, and transaction list" width="49%">
  <img src="./assets/screenshots/reports-light.png" alt="FinVault finance report summary and export actions" width="49%">
</p>
<p align="center"><em>Transaction management and report exports</em></p>

## Features

- **Dashboard:** View your balance, income, expenses, budget position, spending trends, expense breakdown, financial-health estimate, savings progress, and upcoming recurring items.
- **Transactions:** Add, edit, and delete entries. Search by transaction details, filter by type/category/payment method/date range, and sort the results.
- **Budgets:** Set category limits and review current-month spending, remaining amounts, utilization, and overspending warnings.
- **Recurring items:** Keep track of scheduled income and expenses with a frequency and next date. These are reminders; they do not automatically create transactions.
- **Savings goals:** Set targets and deadlines, update saved amounts, and track progress.
- **Analytics:** Explore income and expense trends, savings trends, category spending, budget utilization, daily spending, and summary indicators.
- **Reports:** Download a PDF summary or export transaction rows as CSV.
- **Settings:** Switch between light and dark themes, choose a display currency, import or export a JSON backup, and reset finance data.

## Technology

- React 18 and React Router
- Vite 6
- Tailwind CSS 3
- Recharts
- React Icons
- jsPDF
- Browser local storage

## Getting started

### Requirements

- Node.js 18 or newer
- npm

### Install and run

```bash
git clone https://github.com/Adithya3633/FinVault.git
cd FinVault
npm ci
npm run dev
```

Open the local URL printed by Vite. Run the app through the Vite server; opening `index.html` directly is not a supported way to run the JSX source.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Preview the production bundle locally. |
| `npm run lint` | Run ESLint. |

## Application pages

| Route | Page |
| --- | --- |
| `/` | Dashboard |
| `/transactions` | Transaction search, filters, sorting, and management |
| `/transactions/new` | Add a transaction |
| `/budgets` | Category budgets and recurring items |
| `/savings` | Savings goals |
| `/analytics` | Charts and financial indicators |
| `/reports` | PDF and CSV exports |
| `/settings` | Theme, currency, backup, restore, and reset |

## Data, privacy, and limitations

- Transactions, budgets, savings goals, recurring items, settings, and cached predictions are kept in this browser profile's local storage.
- Data is not sent to a FinVault server, synchronized across devices, encrypted by the app, or connected to a bank. Anyone with access to the same browser profile may be able to access it. Avoid entering sensitive credentials or account details.
- Sample records are provided when a dataset has not been stored in the browser yet. Resetting the workspace clears the finance records; it does not restore the samples.
- Changing the currency changes how values are displayed; it does not convert the underlying amounts or apply exchange rates.
- Forecasts and the financial-health score are simple indicators based on transaction history, not financial advice.
- Recurring items are stored and displayed as reminders. The app does not automatically post transactions when they are due.
- PDF reports contain a summary and a limited number of budget, goal, and transaction entries. CSV export contains transaction data.

## Project structure

```text
index.html
src/
  main.jsx
  App.jsx
  context/
    FinanceContext.jsx
  hooks/
    useLocalStorage.js
  components/
    AnalyticsCard.jsx
    BudgetCard.jsx
    ConfirmModal.jsx
    DashboardCard.jsx
    EmptyState.jsx
    FilterBar.jsx
    Navbar.jsx
    SavingsCard.jsx
    SearchBar.jsx
    Sidebar.jsx
    TransactionCard.jsx
    TransactionForm.jsx
  pages/
    AddTransaction.jsx
    Analytics.jsx
    Budgets.jsx
    Dashboard.jsx
    Reports.jsx
    Savings.jsx
    Settings.jsx
    Transactions.jsx
  utils/
    calculations.js
    pdfExport.js
    predictions.js
```

Root-level configuration includes `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, and `eslint.config.js`.

## License

This repository does not currently include a license file. Contact the repository owner before redistributing or reusing the project.
