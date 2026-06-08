"use client";
import { useEffect, useState } from "react";
import { useMonth, useRefresh } from "../context/context";
import { PiggyBank, BarChart3, Minus } from "lucide-react";

const SummaryCards = () => {
  const { Month } = useMonth();
  const [TotalBudget, setTotalBudget] = useState<number>(0);
  const [UsedBudget, setUsedBudget] = useState<number>(0);
  const { refreshkey } = useRefresh();

  useEffect(() => {
    const FetchTransaction = async () => {
      const a = await fetch(`/api/displaybudgets?Date=${Month}`);
      const res = await a.json();
      setTotalBudget(res.TotalBudget ?? 0);
      setUsedBudget(res.UsedBudget ?? 0);
    };
    FetchTransaction();
  }, [Month, refreshkey]);

  const remaining = TotalBudget - UsedBudget;
  const usagePercent = TotalBudget > 0 ? Math.round((UsedBudget / TotalBudget) * 100) : 0;

  const cards = [
    {
      id: "budget",
      label: "Total Budget",
      value: TotalBudget,
      icon: PiggyBank,
      iconBg: "bg-indigo-500/10",
      iconColor: "text-indigo-400",
      valueColor: "text-zinc-100",
      borderAccent: "border-t-indigo-500/40",
      badge: null,
    },
    {
      id: "used",
      label: "Used",
      value: UsedBudget,
      icon: BarChart3,
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-400",
      valueColor: "text-amber-400",
      borderAccent: "border-t-amber-500/40",
      badge: TotalBudget > 0 ? `${usagePercent}% used` : null,
    },
    {
      id: "remaining",
      label: "Remaining",
      value: remaining,
      icon: Minus,
      iconBg: remaining >= 0 ? "bg-emerald-500/10" : "bg-rose-500/10",
      iconColor: remaining >= 0 ? "text-emerald-400" : "text-rose-400",
      valueColor: remaining >= 0 ? "text-emerald-400" : "text-rose-400",
      borderAccent: remaining >= 0 ? "border-t-emerald-500/40" : "border-t-rose-500/40",
      badge: null,
    },
  ];

  return (
    <div className="px-4 sm:px-6 pt-6 pb-2">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {cards.map(({ id, label, value, icon: Icon, iconBg, iconColor, valueColor, borderAccent, badge }, i) => (
          <div
            key={id}
            className={`
              relative bg-[#16161a] border border-[#242428] border-t-2 ${borderAccent}
              rounded-2xl p-5 transition-all duration-200 cursor-default
              hover:bg-[#1c1c21] hover:shadow-xl
              animate-fadeIn
            `}
            style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-xl ${iconBg}`}>
                <Icon className={`w-4 h-4 ${iconColor}`} />
              </div>
              {badge && (
                <span className="text-[10px] font-semibold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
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
