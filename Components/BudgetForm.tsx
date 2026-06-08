"use client";

import { useForm, useFieldArray } from "react-hook-form";
import {
  X,
  Utensils,
  Car,
  ShoppingBag,
  FileText,
  Heart,
  Sparkles,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";
import { useMonth, useOpenBudget } from "@/context/context";
import { typeFetch } from "@/types";
import { useState, useEffect } from "react";
import { BudgetFormat } from "@/interfaces/interfaces";

// Config definitions for available selectable categories
const AVAILABLE_CATEGORIES = [
  {
    id: "food",
    label: "Food",
    icon: Utensils,
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
  },
  {
    id: "transport",
    label: "Transport",
    icon: Car,
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-400",
  },
  {
    id: "shopping",
    label: "Shopping",
    icon: ShoppingBag,
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    text: "text-purple-400",
  },
  {
    id: "bills",
    label: "Bills",
    icon: FileText,
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    text: "text-amber-400",
  },
  {
    id: "health",
    label: "Health",
    icon: Heart,
    bg: "bg-pink-500/10",
    border: "border-pink-500/30",
    text: "text-pink-400",
  },
  {
    id: "fun",
    label: "Fun",
    icon: Sparkles,
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    text: "text-orange-400",
  },

  {
    id: "other",
    label: "Other",
    icon: HelpCircle,
    bg: "bg-zinc-500/10",
    border: "border-zinc-500/30",
    text: "text-zinc-400",
  },
];

interface BudgetFormValues {
  budgets: {
    category: string;
    limit: number;
  }[];
}

const SetBudgetsModal = ({}) => {
  const { Month } = useMonth();
  const getMonthAndYear = () => {
    const Time = new Date();
    const Year = Time.getFullYear().toString();
    const month = String(Time.getMonth() + 1).padStart(2, "0");
    return `${Year}-${month}`;
  };
  const [month, setmonth] = useState(getMonthAndYear());
  const [budget, setbudget] = useState<BudgetFormat[] | []>([]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<BudgetFormValues>({
    defaultValues: {
      budgets: [
        { category: "food", limit: 0 },
        { category: "transport", limit: 0 },
        { category: "shopping", limit: 0 },
        { category: "bills", limit: 0 },
        { category: "health", limit: 0 },
        { category: "fun", limit: 0 },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "budgets",
  });

  const { setIsBudgetOpen, isBudgetOpen } = useOpenBudget();

  const activeCategories = fields.map((item) => item.category);

  const toggleCategory = (catId: string) => {
    const existingIndex = activeCategories.indexOf(catId);
    if (existingIndex > -1) {
      remove(existingIndex);
    } else {
      append({
        category: catId,
        limit: 0,
      });
    }
  };

  interface DataFormat {
    budgets: {
      category: string;
      limit: number;
    }[];

    date: Date;
  }

  useEffect(() => {
    async function getData() {
      interface MonthlyBudget {
        budgets: BudgetFormat[];
        date: Date;
      }

      interface Dataobject {
        success: boolean;
        message: string;
        Budgets: MonthlyBudget;
      }

      const res = await typeFetch<Dataobject>(`/api/budget?Date=${month}`);

      reset({
        budgets: [
          { category: "food", limit: 0 },
          { category: "transport", limit: 0 },
          { category: "shopping", limit: 0 },
          { category: "bills", limit: 0 },
          { category: "health", limit: 0 },
          { category: "fun", limit: 0 },
        ],
      });
      if (!res.Budgets) {
        setbudget([]);
        return;
      }

      const { budgets } = res.Budgets;
      const { date } = res.Budgets;

      setbudget(budgets);

      if (Array.isArray(budgets) && budgets.length > 0) {
        reset({ budgets });
      }
    }

    getData();
  }, [reset, month]);

  const onSubmit = async (data: BudgetFormValues) => {
    console.log("Submitted Budget Limits Framework:", data.budgets);
    const Data = {
      budgets: data.budgets,
      date: new Date(month),
    };

    const a = await typeFetch<DataFormat>(`/api/budget`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(Data),
    });
    console.log(a);
  };

  if (isBudgetOpen) {
    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        {/* Container Box */}
        <div className="w-full max-w-xl bg-zinc-900/95 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
          {/* Header Block */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/80">
            <h2 className="text-zinc-100 font-bold text-lg font-sans">
              Set budgets
            </h2>
            <button
              type="button"
              aria-label="Close budget modal"
              onClick={() => setIsBudgetOpen(false)}
              className="p-1.5 rounded-lg bg-zinc-800/50 border border-zinc-700/40 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Form Body Layout Area */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar"
          >
            {/* Subtitle Section */}
            <div className="space-y-3">
              <span className="text-zinc-400 text-xs font-semibold tracking-wide uppercase">
                Pick categories to budget
              </span>

              {/* Category Grid Chips */}
              <div className="grid grid-cols-4 gap-2">
                {AVAILABLE_CATEGORIES.map((cat) => {
                  const IconComponent = cat.icon;
                  const isSelected = activeCategories.includes(cat.id);

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className={`relative flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-150 group select-none ${
                        isSelected
                          ? `${cat.bg} ${cat.border} ${cat.text}`
                          : "bg-zinc-900 border-zinc-800/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300"
                      }`}
                    >
                      <IconComponent
                        className={`w-5 h-5 mb-1.5 ${isSelected ? "" : "text-zinc-500 group-hover:text-zinc-400"}`}
                      />
                      <span className="text-xs font-medium tracking-wide">
                        {cat.label}
                      </span>

                      {/* Active Selected Checkmark Pip */}
                      {isSelected && (
                        <div className="absolute top-1 right-1 rounded-full bg-zinc-900 text-current">
                          <CheckCircle2 className="w-3.5 h-3.5 fill-current bg-zinc-900 rounded-full" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Budget Allocation Items List */}
            <div className="space-y-3 pt-2">
              {fields.map((field, index) => {
                const catDetails = AVAILABLE_CATEGORIES.find(
                  (c) => c.id === field.category,
                );
                if (!catDetails) return null;
                const IconComponent = catDetails.icon;

                return (
                  <div
                    key={field.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/40 border border-zinc-800/50 gap-4"
                  >
                    {/* Left Column Label Panel */}
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      <div
                        className={`p-2.5 rounded-xl ${catDetails.bg} ${catDetails.text} flex items-center justify-center shrink-0`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-semibold text-zinc-100 text-sm truncate">
                          {catDetails.label}
                        </span>
                      </div>
                    </div>

                    {/* Right Column Action Inputs */}
                    <div className="flex items-center gap-2">
                      <div className="relative flex items-center max-w-[130px]">
                        <input
                          type="hidden"
                          {...register(`budgets.${index}.category` as const)}
                          defaultValue={field.category}
                        />
                        <span className="absolute left-3 text-zinc-500 text-sm font-medium">
                          ₹
                        </span>
                        <input
                          type="number"
                          placeholder="0"
                          {...register(`budgets.${index}.limit` as const, {
                            valueAsNumber: true,
                            required: {
                              value: true,
                              message: "This field is required",
                            },
                            min: {
                              value: 1,
                              message: "The budget must be greater then 0",
                            },
                          })}
                          className="w-full bg-zinc-900 border border-zinc-800/80 rounded-xl py-2 pl-7 pr-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700/50 transition-all font-medium"
                        />
                      </div>

                      <button
                        aria-label="removing category from form"
                        type="button"
                        onClick={() => remove(index)}
                        className="p-2 rounded-xl bg-zinc-900 border border-zinc-800/80 text-zinc-500 hover:text-red-400 hover:border-red-500/20 transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    {errors.budgets?.[index]?.limit?.message && (
                      <span className="text-xs font-medium text-red-500 animate-fadeIn">
                        {errors.budgets[index].limit.message}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="monthcapsule max-w-[200px] mx-auto flex justify-center items-center flex-col gap-3.5 ">
              <span>Select Month</span>
              <input
                type="month"
                value={month}
                aria-label="Select budget  month"
                onChange={(e) => {
                  setmonth(e.target.value);
                }}
                className="w-full bg-zinc-900 border border-zinc-800/80 rounded-xl py-2.5 pl-3 pr-10 text-sm font-medium text-zinc-100 hover:border-zinc-700/60 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700/50 transition-all cursor-pointer scheme-dark"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-zinc-100 text-zinc-950 font-bold text-sm py-3 rounded-xl hover:bg-zinc-200 active:scale-[0.99] transition-all duration-150 shadow-lg"
              >
                Save Budgets Configuration
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
};

export default SetBudgetsModal;
