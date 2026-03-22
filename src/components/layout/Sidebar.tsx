"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Map,
  Ticket,
  Bell,
  LayoutDashboard,
  Activity,
  Cpu,
  ShieldAlert,
  BarChart3,
  PawPrint,
  ArrowLeftRight,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { UserRole } from "@/lib/types";

interface SidebarProps {
  role: UserRole;
  onRoleSwitch: () => void;
}

const visitorNav = [
  { id: "home", label: "Home", icon: Home, path: "/visitor" },
  { id: "map", label: "Live Safari Map", icon: Map, path: "/visitor/map" },
  { id: "booking", label: "Book Tickets", icon: Ticket, path: "/visitor/booking" },
  { id: "notifications", label: "Notifications", icon: Bell, path: "/visitor/notifications" },
];

const adminNav = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { id: "wildlife-map", label: "Wildlife Map", icon: Map, path: "/admin/wildlife-map" },
  { id: "nodes", label: "Node Management", icon: Cpu, path: "/admin/nodes" },
  { id: "alerts", label: "Alerts & Security", icon: ShieldAlert, path: "/admin/alerts" },
  { id: "analytics", label: "Data Analytics", icon: BarChart3, path: "/admin/analytics" },
];

export default function Sidebar({ role, onRoleSwitch }: SidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = role === "visitor" ? visitorNav : adminNav;

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow-md border border-slate-200"
        aria-label="Toggle Menu"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 z-30 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200/80 flex flex-col transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="p-5 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setMobileOpen(false)}>
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-safari-500 to-safari-700 flex items-center justify-center shadow-md shadow-safari-200">
              <PawPrint size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 leading-tight">SafariIQ</h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Intelligence System</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          <p className="px-3 py-2 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            {role === "visitor" ? "Safari Menu" : "Management"}
          </p>
          {navItems.map((item) => {
            const isActive = pathname === item.path || (item.path !== "/visitor" && item.path !== "/admin" && pathname.startsWith(item.path));
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-safari-50 text-safari-700 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }`}
              >
                <Icon
                  size={18}
                  className={`transition-colors ${
                    isActive ? "text-safari-600" : "text-slate-400 group-hover:text-slate-600"
                  }`}
                />
                {item.label}
                {item.id === "notifications" || item.id === "alerts" ? (
                  <span className="ml-auto w-5 h-5 rounded-full bg-danger-500 text-white text-[10px] font-bold flex items-center justify-center">
                    3
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Bottom area */}
        <div className="p-3 border-t border-slate-100 space-y-2">
          {/* Live status */}
          <div className="px-3 py-2 rounded-lg bg-safari-50/50 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-safari-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-safari-500"></span>
            </span>
            <span className="text-xs font-medium text-safari-700">System Online</span>
          </div>

          {/* User info */}
          <div className="px-3 py-2 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-slate-600 text-xs font-bold">
              {role === "visitor" ? "SV" : "PM"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">
                {role === "visitor" ? "Safari Visitor" : "Park Manager"}
              </p>
              <p className="text-[10px] text-slate-400">
                {role === "visitor" ? "Guest Access" : "Admin Access"}
              </p>
            </div>
          </div>

          {/* Switch role */}
          <button
            onClick={onRoleSwitch}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"
          >
            <ArrowLeftRight size={14} />
            Switch to {role === "visitor" ? "Manager" : "Visitor"}
          </button>
        </div>
      </aside>
    </>
  );
}
