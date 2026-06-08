"use client";
import { useForm } from "react-hook-form";
import { typeFetch } from "../types";
import {
  Store,
  Car,
  ShoppingBag,
  FileText,
  Heart,
  Sparkles,
  Briefcase,
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  X,
} from "lucide-react";
import { useIsOpen, useRefresh } from "@/context/context";
import { TransactionRequestBody } from "@/interfaces/interfaces";

const Expensecategories = [
  { id: "food", label: "Food", icon: Store },
  { id: "transport", label: "Transport", icon: Car },
  { id: "shopping", label: "Shopping", icon: ShoppingBag },
  { id: "bills", label: "Bills", icon: FileText },
  { id: "health", label: "Health", icon: Heart },
  { id: "fun", label: "Fun", icon: Sparkles },
  { id: "other", label: "Other", icon: MoreHorizontal },
];

const Incomecategories = [
  { id: "salary", label: "Salary", icon: Briefcase },
  { id: "other", label: "Other", icon: MoreHorizontal },
];

export default function AddTransactionForm() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<TransactionRequestBody>({
    defaultValues: {
      type: "expense",
      date: new Date().toISOString().split("T")[0],
      account: "sbi-savings",
    },
  });

  const selectedType = watch("type");
  const selectedCategory = watch("category");

  const { refreshpage } = useRefresh();

  const onSubmit = async (data: TransactionRequestBody) => {
    console.log("Transaction saved:", data);
    const a = await typeFetch<TransactionRequestBody>("/api/transaction", {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(data),
    });
    console.log(a);
    reset();
    refreshpage();
    setIsOpen(false);
  };

  const { isOpen, setIsOpen } = useIsOpen();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer / Modal */}
      <div
        className={`
          fixed right-0 top-0 bottom-0 z-50 w-full max-w-[420px]
          flex flex-col bg-[#111114] border-l border-[#242428]
          shadow-2xl transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e1e24]">
          <div>
            <h2 className="text-zinc-100 font-bold text-[15px]">Add Transaction</h2>
            <p className="text-zinc-600 text-xs mt-0.5">Record income or expense</p>
          </div>
          <button
            type="button"
            aria-label="close modal"
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-xl hover:bg-white/[0.06] text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="p-5 flex flex-col gap-5">
            {/* Type Toggle */}
            <div>
              <label className="text-zinc-500 text-[11px] font-semibold uppercase tracking-widest mb-2 block">
                Transaction Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["expense", "income"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setValue("type", t);
                      setValue("category", "" as never);
                    }}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold border transition-all duration-150 ${
                      selectedType === t
                        ? t === "expense"
                          ? "bg-rose-500/15 border-rose-500/40 text-rose-400"
                          : "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                        : "bg-transparent border-[#242428] text-zinc-500 hover:border-[#3a3a42] hover:text-zinc-300"
                    }`}
                  >
                    {t === "expense" ? (
                      <TrendingDown size={15} />
                    ) : (
                      <TrendingUp size={15} />
                    )}
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="text-zinc-500 text-[11px] font-semibold uppercase tracking-widest mb-2 block">
                Amount
              </label>
              <div
                className={`flex items-center bg-[#16161a] border rounded-xl px-4 py-3.5 transition-colors focus-within:border-indigo-500/50 ${
                  errors.amount ? "border-rose-500/50" : "border-[#242428]"
                }`}
              >
                <span className="text-zinc-500 text-lg font-bold mr-2">₹</span>
                <input
                  type="number"
                  placeholder="0"
                  {...register("amount", {
                    required: "Amount is required",
                    valueAsNumber: true,
                    min: { value: 1, message: "Amount must be greater than 0" },
                  })}
                  className="bg-transparent text-white text-xl font-semibold flex-1 outline-none placeholder-zinc-700 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
              {errors.amount && (
                <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
                  <span>⚠</span> {errors.amount.message}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="text-zinc-500 text-[11px] font-semibold uppercase tracking-widest mb-2 block">
                Category
              </label>
              <input
                type="hidden"
                {...register("category", { required: "Please select a category" })}
              />
              <div className="grid grid-cols-4 gap-2">
                {(selectedType === "expense" ? Expensecategories : Incomecategories).map(
                  ({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setValue("category", id, { shouldValidate: true })}
                      className={`flex flex-col items-center gap-1.5 py-3 rounded-xl text-xs font-medium border transition-all duration-150 ${
                        selectedCategory === id
                          ? "bg-indigo-500/15 border-indigo-500/40 text-indigo-300"
                          : "bg-[#16161a] border-[#242428] text-zinc-500 hover:border-[#3a3a42] hover:text-zinc-300"
                      }`}
                    >
                      <Icon size={15} />
                      {label}
                    </button>
                  )
                )}
              </div>
              {errors.category && (
                <p className="text-rose-400 text-xs mt-1.5">
                  <span>⚠</span> {errors.category.message}
                </p>
              )}
            </div>

            {/* Date & Account */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-zinc-500 text-[11px] font-semibold uppercase tracking-widest mb-2 block">
                  Date
                </label>
                <input
                  type="date"
                  {...register("date", { required: "Date is required" })}
                  className="w-full bg-[#16161a] border border-[#242428] focus:border-indigo-500/50 rounded-xl px-3 py-3 text-zinc-300 text-sm outline-none transition-colors"
                />
                {errors.date && (
                  <p className="text-rose-400 text-xs mt-1">{errors.date.message}</p>
                )}
              </div>
              <div>
                <label className="text-zinc-500 text-[11px] font-semibold uppercase tracking-widest mb-2 block">
                  Account
                </label>
                <select
                  {...register("account", { required: "Account is required" })}
                  className="w-full bg-[#16161a] border border-[#242428] focus:border-indigo-500/50 rounded-xl px-3 py-3 text-zinc-300 text-sm outline-none transition-colors cursor-pointer"
                >
                  <option value="sbi-savings">SBI Savings</option>
                  <option value="hdfc-savings">HDFC Savings</option>
                  <option value="cash">Cash</option>
                  <option value="credit-card">Credit Card</option>
                </select>
              </div>
            </div>

            {/* Note */}
            <div>
              <label className="text-zinc-500 text-[11px] font-semibold uppercase tracking-widest mb-2 block">
                Note
              </label>
              <input
                type="text"
                placeholder="e.g. dinner with friends"
                {...register("note", {
                  required: "Note is required",
                  maxLength: { value: 100, message: "Note too long (max 100 chars)" },
                })}
                className="w-full bg-[#16161a] border border-[#242428] focus:border-indigo-500/50 rounded-xl px-4 py-3 text-zinc-300 text-sm outline-none transition-colors placeholder-zinc-700"
              />
              {errors.note && (
                <p className="text-rose-400 text-xs mt-1">{errors.note.message}</p>
              )}
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="py-3 rounded-xl text-sm font-semibold border border-[#242428] text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="py-3 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white transition-all shadow-lg shadow-indigo-600/20"
              >
                Save Transaction
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
