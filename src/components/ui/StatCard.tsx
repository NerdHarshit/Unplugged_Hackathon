"use client";

import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  trend?: { value: number; label: string };
  color?: "green" | "blue" | "amber" | "red" | "slate";
}

const colorMap = {
  green: {
    bg: "bg-safari-50",
    iconBg: "bg-safari-100",
    iconText: "text-safari-600",
    trendUp: "text-safari-600",
  },
  blue: {
    bg: "bg-sky-50",
    iconBg: "bg-sky-100",
    iconText: "text-sky-600",
    trendUp: "text-sky-600",
  },
  amber: {
    bg: "bg-earth-50",
    iconBg: "bg-earth-100",
    iconText: "text-earth-600",
    trendUp: "text-earth-600",
  },
  red: {
    bg: "bg-danger-50",
    iconBg: "bg-danger-100",
    iconText: "text-danger-600",
    trendUp: "text-danger-600",
  },
  slate: {
    bg: "bg-slate-50",
    iconBg: "bg-slate-100",
    iconText: "text-slate-600",
    trendUp: "text-slate-600",
  },
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = "green",
}: StatCardProps) {
  const c = colorMap[color];

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 p-5 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-slate-800 tracking-tight">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={`text-xs font-semibold ${
                  trend.value >= 0 ? c.trendUp : "text-danger-500"
                }`}
              >
                {trend.value >= 0 ? "↑" : "↓"} {Math.abs(trend.value)}%
              </span>
              <span className="text-xs text-slate-400">{trend.label}</span>
            </div>
          )}
        </div>
        <div
          className={`w-11 h-11 rounded-lg ${c.iconBg} ${c.iconText} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
