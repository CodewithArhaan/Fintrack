"use client";
import { useState, useEffect } from "react";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { LuLayoutDashboard } from "react-icons/lu";
import { GrTransaction } from "react-icons/gr";
import { FiPieChart } from "react-icons/fi";
import { CiBank } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import { IoSettingsOutline } from "react-icons/io5";
import { HiMenuAlt2, HiX } from "react-icons/hi";
import { Show, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const NAV_MAIN = [
  { href: "/", label: "Dashboard", icon: LuLayoutDashboard },
  { href: "/transactions", label: "Transactions", icon: GrTransaction },
  { href: "/budgets", label: "Budgets", icon: FiPieChart },
];

const NAV_MANAGE = [
  { href: "#", label: "Accounts", icon: CiBank },
  { href: "#", label: "Recurring", icon: TfiReload },
  { href: "#", label: "Settings", icon: IoSettingsOutline },
];

const Sidebar = ({ mobileOpen, onCloseMobile }: SidebarProps) => {
  const { user } = useUser();
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="sidebar-overlay lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`
          fixed lg:sticky top-0 left-0 h-screen z-50
          flex flex-col w-[240px] shrink-0
          bg-[#0f0f12] border-r border-[#1e1e24]
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-[#1e1e24]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-indigo-500 flex items-center justify-center shadow-lg">
              <MdOutlineAccountBalanceWallet className="text-white text-base" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-[15px] text-zinc-100 leading-tight">Fintrack</span>
              <span className="text-[10px] text-zinc-500 leading-tight">Personal Finance</span>
            </div>
          </div>
          <button
          aria-label="close "
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <HiX className="text-lg" />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4 space-y-6 px-3">
          {/* Main section */}
          <div>
            <p className="text-[10px] font-semibold text-zinc-600 uppercase tracking-widest px-2 mb-2">
              Main
            </p>
            <ul className="space-y-0.5">
              {NAV_MAIN.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                  <Link key={href} href={href} onClick={onCloseMobile}>
                    <li
                      className={`
                        flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer
                        text-sm font-medium transition-all duration-150 group
                        ${isActive
                          ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20"
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]"
                        }
                      `}
                    >
                      <Icon className={`text-base shrink-0 transition-transform duration-200 ${!isActive && "group-hover:scale-110"}`} />
                      <span>{label}</span>
                      {isActive && (
                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      )}
                    </li>
                  </Link>
                );
              })}
            </ul>
          </div>

        
        </div>

        {/* Bottom user section */}
        <div className="border-t border-[#1e1e24] p-3">
          <Show when="signed-in">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.04] transition-colors duration-150 cursor-pointer group">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-8 h-8",
                  },
                }}
              />
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-zinc-200 text-[13px] font-semibold truncate leading-tight">
                  {user?.fullName || user?.username || "User"}
                </span>
                <span className="text-zinc-600 text-[11px] truncate leading-tight mt-0.5">
                  {user?.primaryEmailAddress?.emailAddress}
                </span>
              </div>
            </div>
          </Show>
          <Show when="signed-out">
            <div className="px-3 py-2.5 text-center text-zinc-600 text-xs">
              Sign in to access your account
            </div>
          </Show>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
