import AddTransactionForm from "@/Components/TransactionForm";
import BudgetProgress from "@/Components/BudgetProgress";
import SummaryCards from "@/Components/Summarycard";

export default function Home() {
  return (
    <div className="pb-8">
      <SummaryCards />
      <BudgetProgress />
      <AddTransactionForm />
    </div>
  );
}
