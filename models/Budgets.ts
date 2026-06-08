import mongoose from "mongoose";

const BudgetSchema = new mongoose.Schema({
  budgets: [
    {
      category: { type: String, required: true },
      limit: { type: Number, required: true },
    },
  ],
  date: { type: Date, required: true },
  userId: { type: String, required: true },
  userName: { type: String },
});

const Budget = mongoose.models.Budget || mongoose.model("Budget", BudgetSchema);

export default Budget;
