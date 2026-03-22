"use client";

interface StatusBadgeProps {
  status: "online" | "offline" | "warning" | "active" | "idle" | "maintenance" | "critical" | "high" | "medium" | "low";
  label?: string;
  size?: "sm" | "md";
}

const statusStyles: Record<string, { dot: string; bg: string; text: string }> = {
  online: { dot: "bg-emerald-500", bg: "bg-emerald-50", text: "text-emerald-700" },
  active: { dot: "bg-emerald-500", bg: "bg-emerald-50", text: "text-emerald-700" },
  offline: { dot: "bg-slate-400", bg: "bg-slate-50", text: "text-slate-600" },
  idle: { dot: "bg-amber-500", bg: "bg-amber-50", text: "text-amber-700" },
  warning: { dot: "bg-amber-500", bg: "bg-amber-50", text: "text-amber-700" },
  maintenance: { dot: "bg-sky-500", bg: "bg-sky-50", text: "text-sky-700" },
  critical: { dot: "bg-red-500", bg: "bg-red-50", text: "text-red-700" },
  high: { dot: "bg-orange-500", bg: "bg-orange-50", text: "text-orange-700" },
  medium: { dot: "bg-amber-500", bg: "bg-amber-50", text: "text-amber-700" },
  low: { dot: "bg-sky-500", bg: "bg-sky-50", text: "text-sky-700" },
};

export default function StatusBadge({ status, label, size = "sm" }: StatusBadgeProps) {
  const s = statusStyles[status] || statusStyles.offline;
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${s.bg} ${s.text} ${
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${status === "online" || status === "active" ? "animate-pulse" : ""}`} />
      {displayLabel}
    </span>
  );
}
