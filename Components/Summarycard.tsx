"use client";
import { useEffect, useState } from "react";
import { useMonth, useRefresh } from "../context/context";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

const SummaryCards = () => {
  const { Month } = useMonth();
  const [TotalExpense, setTotalExpense] = useState<number>(0);
  const [TotalIncome, setTotalIncome] = useState<number>(0);
  const { refreshkey } = useRefresh();

  useEffect(() => {
    const FetchTransaction = async () => {
      const a = await fetch(`/api/transaction?Date=${Month}`);
      const res = await a.json();
      if (!a.ok) return;
      setTotalExpense(res.Expensetotal ?? 0);
      setTotalIncome(res.Incometotal ?? 0);
    };
    FetchTransaction();
  }, [Month, refreshkey]);

  const net = TotalIncome - TotalExpense;
  const savingsRate = TotalIncome > 0 ? Math.round((net / TotalIncome) * 100) : 0;

  const cards = [
    {
      id: "income",
      label: "Total Income",
      value: TotalIncome,
      icon: TrendingUp,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-400",
      valueColor: "text-emerald-400",
      borderAccent: "border-t-emerald-500/40",
      glow: "hover:shadow-emerald-500/10",
      badge: null,
    },
    {
      id: "expense",
      label: "Total Spent",
      value: TotalExpense,
      icon: TrendingDown,
      iconBg: "bg-rose-500/10",
      iconColor: "text-rose-400",
      valueColor: "text-rose-400",
      borderAccent: "border-t-rose-500/40",
      glow: "hover:shadow-rose-500/10",
      badge: null,
    },
    {
      id: "balance",
      label: "Left to Spend",
      value: net,
      icon: Wallet,
      iconBg: "bg-indigo-500/10",
      iconColor: "text-indigo-400",
      valueColor: net >= 0 ? "text-zinc-100" : "text-rose-400",
      borderAccent: "border-t-indigo-500/40",
      glow: "hover:shadow-indigo-500/10",
      badge: savingsRate > 0 ? `${savingsRate}% saved` : null,
    },
  ];

  return (
    <div className="px-4 sm:px-6 pt-6 pb-2">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {cards.map(({ id, label, value, icon: Icon, iconBg, iconColor, valueColor, borderAccent, glow, badge }, i) => (
          <div
            key={id}
            className={`
              relative bg-[#16161a] border border-[#242428] border-t-2 ${borderAccent}
              rounded-2xl p-5 transition-all duration-200 cursor-default
              hover:bg-[#1c1c21] hover:shadow-xl ${glow}
              animate-fadeIn
            `}
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-xl ${iconBg}`}>
                <Icon className={`w-4 h-4 ${iconColor}`} />
              </div>
              {badge && (
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full">
                  {badge}
                </span>
              )}
            </div>
            <p className="text-zinc-500 text-[11px] font-semibold uppercase tracking-widest mb-1.5">
              {label}
            </p>
            <p className={`text-[26px] font-bold tracking-tight leading-none ${valueColor}`}>
              ₹{Math.abs(value).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SummaryCards;
