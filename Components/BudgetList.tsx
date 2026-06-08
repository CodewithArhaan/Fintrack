"use client";

import { useMonth, useOpenBudget, useRefresh } from "@/context/context";
import { useEffect, useState } from "react";
import BudgetForm from "@/Components/BudgetForm";
import AddTransactionForm from "./TransactionForm";
import { Plus } from "lucide-react";

const BudgetProgress = () => {
  interface Category {
    category: string;
    limit: number;
    totalspend: number;
  }

  const [category, setcategory] = useState<Category[]>([]);
  const { Month } = useMonth();
  const { refreshkey } = useRefresh();
  const { setIsBudgetOpen } = useOpenBudget();

  useEffect(() => {
    async function FetchingCategory() {
      const a = await fetch(`/api/displaybudgets?Date=${Month}`);
      const res = await a.json();
      setcategory(res.data ?? []);
    }
    FetchingCategory();
  }, [Month, refreshkey]);

  return (
    <div className="px-4 sm:px-6 py-4">
      <div className="bg-[#16161a] border border-[#242428] rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#1e1e24] flex items-center justify-between">
          <div>
            <h2 className="text-zinc-100 text-[14px] font-semibold">Budget Limits</h2>
            <p className="text-zinc-600 text-xs mt-0.5">Track your spending limits</p>
          </div>
          <button
            onClick={() => setIsBudgetOpen(true)}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-all duration-150 shadow-lg shadow-indigo-600/20 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Set Budgets
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          {category.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-zinc-800/60 flex items-center justify-center mb-4">
                <span className="text-3xl">💰</span>
              </div>
              <p className="text-zinc-400 text-sm font-semibold">No budgets configured</p>
              <p className="text-zinc-700 text-xs mt-1.5 max-w-[200px]">
                Click &quot;Set Budgets&quot; to create spending limits for your categories
              </p>
              <button
                onClick={() => setIsBudgetOpen(true)}
                className="mt-5 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-600/20"
              >
                <Plus className="w-4 h-4" />
                Set Budgets
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {category.map((item, index) => {
                const percentage = item.limit > 0 ? (item.totalspend / item.limit) * 100 : 0;
                const width = Math.min(percentage, 100);
                const isOver = item.totalspend > item.limit;
                const isAtLimit = item.totalspend === item.limit;
                const OverBudget = item.totalspend - item.limit;

                let barColor = "bg-emerald-500";
                let textColor = "text-emerald-400";
                if (isOver) {
                  barColor = "bg-rose-500";
                  textColor = "text-rose-400";
                } else if (isAtLimit || percentage > 80) {
                  barColor = "bg-amber-500";
                  textColor = "text-amber-400";
                }

                return (
                  <div
                    key={index}
                    className="animate-fadeIn"
                    style={{ animationDelay: `${index * 50}ms`, animationFillMode: "both" }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-zinc-200 text-sm font-semibold capitalize">
                        {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold ${textColor}`}>
                          {Math.round(percentage)}%
                        </span>
                        <span className="text-zinc-500 text-xs tabular-nums">
                          ₹{item.totalspend.toLocaleString()}{" "}
                          <span className="text-zinc-700">/ ₹{item.limit.toLocaleString()}</span>
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-zinc-800/60 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full progress-bar-fill ${barColor}`}
                        style={{ width: `${width}%` }}
                      />
                    </div>
                    {isOver && (
                      <p className="text-rose-500 text-[11px] mt-1.5 font-medium">
                        ⚠ Over by ₹{OverBudget.toLocaleString()}
                      </p>
                    )}
                    {isAtLimit && !isOver && (
                      <p className="text-amber-500 text-[11px] mt-1.5 font-medium">
                        Budget limit reached
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <BudgetForm />
      <AddTransactionForm />
    </div>
  );
};

export default BudgetProgress;
