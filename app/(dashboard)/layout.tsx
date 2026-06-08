"use client";
import { useState } from "react";
import Sidebar from "@/Components/Sidebar";
import Navbar from "@/Components/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-[#0a0a0b]">
      <Sidebar
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />
      <main className="flex-1 min-w-0 flex flex-col lg:ml-0 overflow-auto">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <div className="flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
