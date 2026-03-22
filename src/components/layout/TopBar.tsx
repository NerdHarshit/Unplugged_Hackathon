"use client";

import { Bell, CloudSun, Search } from "lucide-react";
import { UserRole } from "@/lib/types";
import Link from "next/link";

interface TopBarProps {
  role: UserRole;
  pageTitle: string;
  pageSubtitle?: string;
}

export default function TopBar({ role, pageTitle, pageSubtitle }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200/60 px-4 lg:px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 ml-12 lg:ml-0">
          <div>
            <h1 className="text-lg font-bold text-slate-800">{pageTitle}</h1>
            {pageSubtitle && (
              <p className="text-xs text-slate-400">{pageSubtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-1.5 border border-slate-200/60">
            <Search size={14} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm text-slate-600 placeholder:text-slate-400 outline-none w-36"
            />
          </div>

          {/* Weather */}
          <div className="hidden sm:flex items-center gap-1.5 text-sm text-slate-500 bg-sky-50 px-2.5 py-1.5 rounded-lg">
            <CloudSun size={15} className="text-sky-500" />
            <span className="font-medium">28°C</span>
          </div>

          {/* Live indicator */}
          <div className="flex items-center gap-1.5 text-xs font-medium text-safari-700 bg-safari-50 px-2.5 py-1.5 rounded-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-safari-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-safari-500"></span>
            </span>
            Live
          </div>

          {/* Notifications */}
          <Link
            href={role === "visitor" ? "/visitor/notifications" : "/admin/alerts"}
            className="relative p-2 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <Bell size={18} className="text-slate-500" />
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-danger-500 text-white text-[9px] font-bold flex items-center justify-center">
              3
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
