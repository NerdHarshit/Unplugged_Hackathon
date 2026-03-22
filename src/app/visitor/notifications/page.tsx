"use client";

import TopBar from "@/components/layout/TopBar";
import NotificationCard from "@/components/ui/NotificationCard";
import { notifications } from "@/lib/data";
import { BellRing, Filter } from "lucide-react";
import { useState } from "react";

export default function NotificationsPage() {
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filtered =
    filter === "unread"
      ? notifications.filter((n) => !n.read)
      : notifications;

  return (
    <>
      <TopBar
        role="visitor"
        pageTitle="Notifications"
        pageSubtitle="Stay updated with park alerts"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-4 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BellRing size={18} className="text-safari-600" />
              <span className="text-sm font-semibold text-slate-700">
                {notifications.filter((n) => !n.read).length} unread
                notifications
              </span>
            </div>
            <div className="flex gap-1 bg-slate-100 rounded-lg p-0.5">
              <button
                onClick={() => setFilter("all")}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filter === "all"
                    ? "bg-white text-slate-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  filter === "unread"
                    ? "bg-white text-slate-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Unread
              </button>
            </div>
          </div>

          {/* Notification List */}
          <div className="space-y-2">
            {filtered.map((n) => (
              <NotificationCard key={n.id} notification={n} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
