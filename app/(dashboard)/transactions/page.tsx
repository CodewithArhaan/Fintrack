"use client";
import { useEffect, useState } from "react";
import { useMonth } from "@/context/context";
import AddTransactionForm from "@/Components/TransactionForm";
import { useRefresh } from "@/context/context";
import {
  TrendingUp,
  TrendingDown,
  Search,
  X,
  SlidersHorizontal,
} from "lucide-react";

const FILTERS = [
  "All",
  "Income",
  "Expense",
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Others",
];

function formatAmount(type: string, amount: number) {
  const abs = Math.abs(amount).toLocaleString("en-IN");
  return type.toLowerCase() === "expense" ? `-₹${abs}` : `+₹${abs}`;
}

const CATEGORY_ICONS: Record<string, string> = {
  food: "🍽️",
  transport: "🚗",
  shopping: "🛍️",
  bills: "📄",
  health: "❤️",
  fun: "✨",
  salary: "💼",
  other: "⋯",
  others: "⋯",
};

interface TransactionFormat {
  type: string;
  amount: number;
  category: string;
  date: string;
  note: string;
  account: string;
}

export default function TransactionList() {
  const [search, setSearch] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [debouncedSearch, setdebouncedSearch] = useState<string>("");
  const { Month } = useMonth();
  const { refreshkey } = useRefresh();

  const [Transactions, setTransactions] = useState<TransactionFormat[]>([]);

  const filtered = Transactions.filter((t) => {
    const matchesFilter =
      activeFilter === "All" ||
      t.type.toLowerCase() === activeFilter.toLowerCase() ||
      t.category.toLowerCase().includes(activeFilter.toLowerCase());
    const matchesSearch =
      t.category.toLowerCase().includes(search.toLowerCase()) ||
      t.account.toLowerCase().includes(search.toLowerCase()) ||
      t.note.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalIncome = filtered
    .filter((t) => t.type.toLowerCase() === "income")
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = filtered
    .filter((t) => t.type.toLowerCase() === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const netAmount = totalIncome - totalExpense;

  useEffect(() => {
    const timer = setTimeout(() => setdebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    async function fetchTransactions() {
      const a = await fetch(`/api/transaction?Date=${Month}`);
      const res = await a.json();
      setTransactions(res.data ?? []);
    }
    fetchTransactions();
  }, [refreshkey, Month]);

  const displayMonth = Month
    ? new Date(Month + "-01").toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "This month";

  return (
    <div className="min-h-screen bg-[#0a0a0b] p-4 sm:p-6">
      {/* Summary strip */}
      {filtered.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-5 animate-fadeIn">
          {[
            { label: "Money In", value: `+₹${totalIncome.toLocaleString("en-IN")}`, color: "text-emerald-400", icon: TrendingUp, bg: "bg-emerald-500/10" },
            { label: "Money Out", value: `-₹${totalExpense.toLocaleString("en-IN")}`, color: "text-rose-400", icon: TrendingDown, bg: "bg-rose-500/10" },
            { label: "Net", value: `${netAmount >= 0 ? "+" : ""}₹${Math.abs(netAmount).toLocaleString("en-IN")}`, color: netAmount >= 0 ? "text-emerald-400" : "text-rose-400", icon: netAmount >= 0 ? TrendingUp : TrendingDown, bg: netAmount >= 0 ? "bg-emerald-500/10" : "bg-rose-500/10" },
          ].map(({ label, value, color, icon: Icon, bg }) => (
            <div key={label} className="bg-[#16161a] border border-[#242428] rounded-2xl p-4 flex items-center gap-3">
              <div className={`p-2 rounded-xl ${bg} shrink-0 hidden sm:flex`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-zinc-600 text-[10px] font-semibold uppercase tracking-wider">{label}</p>
                <p className={`text-sm sm:text-base font-bold tabular-nums truncate ${color}`}>{value}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Search + Filter Section */}
      <div className="bg-[#16161a] border border-[#242428] rounded-2xl overflow-hidden mb-4">
        {/* Search bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1e1e24]">
          <Search className="w-4 h-4 text-zinc-600 shrink-0" />
          <input
            type="text"
            placeholder="Search by note, category, account..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-zinc-300 placeholder-zinc-700 text-sm w-full outline-none"
          />
          {search && (
            <button
              aria-label="clear search"
              onClick={() => setSearch("")}
              className="text-zinc-600 hover:text-zinc-400 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 text-xs px-3.5 py-1.5 rounded-full border font-semibold tracking-wide transition-all duration-150 ${
                activeFilter === f
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20"
                  : "bg-transparent text-zinc-500 border-[#2a2a30] hover:border-zinc-600 hover:text-zinc-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-[#16161a] border border-[#242428] rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#1e1e24] flex items-center justify-between">
          <div>
            <h2 className="text-zinc-200 text-sm font-semibold">{displayMonth}</h2>
            <p className="text-zinc-600 text-xs mt-0.5">{filtered.length} transaction{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <SlidersHorizontal className="w-4 h-4 text-zinc-700" />
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-zinc-800/60 flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-zinc-600" />
            </div>
            <p className="text-zinc-400 text-sm font-medium">No transactions found</p>
            <p className="text-zinc-700 text-xs mt-1.5">Try a different filter or search term</p>
          </div>
        ) : (
          <ul>
            {filtered.map((t, i) => {
              const transactiondate = t.date ? new Date(t.date) : new Date();
              const formattedDate = transactiondate.toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
              });
              const emoji = CATEGORY_ICONS[t.category?.toLowerCase()] || "💳";
              const isExpense = t.type.toLowerCase() === "expense";

              return (
                <li
                  key={i}
                  className={`flex items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors duration-100 cursor-pointer animate-fadeIn ${
                    i !== filtered.length - 1 ? "border-b border-[#1e1e24]" : ""
                  }`}
                  style={{ animationDelay: `${i * 30}ms`, animationFillMode: "both" }}
                >
                  {/* Category icon */}
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                    isExpense ? "bg-rose-500/10" : "bg-emerald-500/10"
                  }`}>
                    {emoji}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-zinc-100 text-sm font-semibold truncate">{t.note}</p>
                    <p className="text-zinc-600 text-xs mt-0.5 truncate capitalize">
                      {t.category}
                      <span className="mx-1.5 text-zinc-800">·</span>
                      {t.account.replace(/-/g, " ")}
                    </p>
                  </div>

                  {/* Amount + Date */}
                  <div className="text-right shrink-0">
                    <p className={`text-sm font-bold tabular-nums ${isExpense ? "text-rose-400" : "text-emerald-400"}`}>
                      {formatAmount(t.type, t.amount)}
                    </p>
                    <p className="text-zinc-700 text-xs mt-0.5">{formattedDate}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <AddTransactionForm />
    </div>
  );
}
