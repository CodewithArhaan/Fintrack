"use client";

import { useMonth, useRefresh } from "@/context/context";
import { useEffect, useState } from "react";
import SpendingChart from "./SpendingChart";

const BudgetProgress = () => {
  interface Category {
    totalspend: number;
    category: string;
    limit: number;
  }

  const [category, setcategory] = useState<Category[]>([]);
  const { Month } = useMonth();
  const { refreshkey } = useRefresh();

  useEffect(() => {
    async function FetchingCategory() {
      const a = await fetch(`/api/categories?Date=${Month}`);
      const res = await a.json();
      setcategory(res.categories);
    }
    FetchingCategory();
  }, [Month, refreshkey]);

  return (
    <div className="px-4 sm:px-6 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Budget Progress Card */}
        <div className="bg-[#16161a] border border-[#242428] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1e1e24] flex items-center justify-between">
            <div>
              <h2 className="text-zinc-100 text-[14px] font-semibold">Budget Progress</h2>
              <p className="text-zinc-600 text-xs mt-0.5">Spending vs limits this month</p>
            </div>
            {category.length > 0 && (
              <span className="text-[11px] font-medium text-zinc-500 bg-zinc-800/60 px-2.5 py-1 rounded-full border border-zinc-800">
                {category.length} categories
              </span>
            )}
          </div>

          <div className="p-5">
            {category.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-12 h-12 rounded-2xl bg-zinc-800/60 flex items-center justify-center mb-3">
                  <span className="text-2xl">📊</span>
                </div>
                <p className="text-zinc-500 text-sm font-medium">No budgets set</p>
                <p className="text-zinc-700 text-xs mt-1">Set budgets to track spending</p>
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
                  } else if (isAtLimit) {
                    barColor = "bg-amber-500";
                    textColor = "text-amber-400";
                  } else if (percentage > 80) {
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

        {/* Spending Chart Card */}
        <div className="bg-[#16161a] border border-[#242428] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#1e1e24]">
            <h2 className="text-zinc-100 text-[14px] font-semibold">Spending Overview</h2>
            <p className="text-zinc-600 text-xs mt-0.5">Category breakdown this month</p>
          </div>
          <div className="p-5">
            {category.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-12 h-12 rounded-2xl bg-zinc-800/60 flex items-center justify-center mb-3">
                  <span className="text-2xl">📈</span>
                </div>
                <p className="text-zinc-500 text-sm font-medium">No data yet</p>
                <p className="text-zinc-700 text-xs mt-1">Add transactions to see chart</p>
              </div>
            ) : (
              <SpendingChart
                categoryData={category}
                key={`chart-${Month}-${category.length}-${refreshkey}`}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetProgress;
