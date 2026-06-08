"use client";

import { useIsOpen, useMonth } from "../context/context";
import { usePathname } from "next/navigation";
import { HiMenuAlt2 } from "react-icons/hi";
import { BsCalendar3 } from "react-icons/bs";
import { IoAddOutline } from "react-icons/io5";

interface NavbarProps {
  onMenuClick?: () => void;
}

const PAGE_TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/transactions": "Transactions",
  "/budgets": "Budgets",
};

const DashboardHeader = ({ onMenuClick }: NavbarProps) => {
  const { setIsOpen } = useIsOpen();
  const { Month, setMonth } = useMonth();
  const pathname = usePathname();

  const pageTitle = PAGE_TITLES[pathname ?? "/"] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#0a0a0b]/80 backdrop-blur-md border-b border-[#1e1e24]">
      {/* Left: Menu button (mobile) + Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-white/[0.06] text-zinc-400 hover:text-zinc-200 transition-colors shrink-0"
          aria-label="Open menu"
        >
          <HiMenuAlt2 className="text-xl" />
        </button>
        <div className="min-w-0">
          <h1 className="text-[15px] font-bold text-zinc-100 truncate">{pageTitle}</h1>
          <p className="text-[11px] text-zinc-600 hidden sm:block">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Month Picker */}
        <label
          className="flex items-center gap-2 bg-[#16161a] border border-[#242428] hover:border-[#3a3a42] px-3 py-2 rounded-xl cursor-pointer text-zinc-300 text-sm transition-all duration-150 hover:bg-[#1c1c21]"
          title="Filter by month"
        >
          <BsCalendar3 className="text-xs text-zinc-500 shrink-0" />
          <input
            onChange={(e) => setMonth(e.target.value)}
            value={Month}
            aria-label="Select dashboard filter month"
            type="month"
            className="bg-transparent text-zinc-300 text-sm outline-none cursor-pointer w-[120px] sm:w-auto"
          />
        </label>

        {/* Add Transaction Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-sm font-semibold px-3.5 py-2 rounded-xl transition-all duration-150 shadow-lg shadow-indigo-600/20 cursor-pointer"
        >
          <IoAddOutline className="text-lg" />
          <span className="hidden sm:inline">Add transaction</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;
