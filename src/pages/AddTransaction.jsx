import { useNavigate } from "react-router-dom";
import TransactionForm from "../components/TransactionForm.jsx";
import { useFinance } from "../context/FinanceContext.jsx";

export default function AddTransaction() {
  const { addTransaction } = useFinance();
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-4xl pb-16 lg:pb-0">
      <TransactionForm
        onSubmit={(data) => {
          addTransaction(data);
          navigate("/transactions");
        }}
        submitLabel="Add Transaction"
      />
    </div>
  );
}
