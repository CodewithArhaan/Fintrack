import BudgetSummaryCard from "@/Components/BudgetSummaryCard";
import BudgetList from "@/Components/BudgetList";

const BudgetsPage = () => {
  return (
    <div className="pb-8">
      <BudgetSummaryCard />
      <BudgetList />
    </div>
  );
};

export default BudgetsPage;
