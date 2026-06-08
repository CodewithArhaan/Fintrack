export interface TransactionRequestBody {
  type: "expense" | "income";
  amount: number;
  category: string;
  account: string;
  date: string;
  note: string;
}

export interface BudgetFormat {
  category: string;
  limit: number;
}
