"use client";

import TopBar from "@/components/layout/TopBar";
import StatusBadge from "@/components/ui/StatusBadge";
import { securityAlerts } from "@/lib/data";
import {
  AlertTriangle,
  Car,
  CheckCircle,
  Eye,
  Shield,
  ShieldAlert,
  ShieldOff,
} from "lucide-react";

const typeIcons = {
  poaching: ShieldOff,
  unknown_vehicle: Car,
  restricted_zone: AlertTriangle,
  perimeter: Shield,
};

const typeLabels = {
  poaching: "Poaching Alert",
  unknown_vehicle: "Unknown Vehicle",
  restricted_zone: "Restricted Zone",
  perimeter: "Perimeter Breach",
};

export default function AlertsPage() {
  const unresolvedCount = securityAlerts.filter((a) => !a.resolved).length;

  return (
    <>
      <TopBar
        role="admin"
        pageTitle="Alerts & Security"
        pageSubtitle="Park security monitoring"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-4 animate-fade-in">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-xl border border-slate-200/60 p-4">
              <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center mb-2">
                <ShieldAlert size={16} />
              </div>
              <p className="text-xl font-bold text-slate-800">
                {unresolvedCount}
              </p>
              <p className="text-xs text-slate-400">Active Alerts</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200/60 p-4">
              <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center mb-2">
                <ShieldOff size={16} />
              </div>
              <p className="text-xl font-bold text-slate-800">
                {securityAlerts.filter((a) => a.type === "poaching").length}
              </p>
              <p className="text-xs text-slate-400">Poaching Alerts</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200/60 p-4">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-2">
                <Car size={16} />
              </div>
              <p className="text-xl font-bold text-slate-800">
                {
                  securityAlerts.filter((a) => a.type === "unknown_vehicle")
                    .length
                }
              </p>
              <p className="text-xs text-slate-400">Unknown Vehicles</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200/60 p-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2">
                <CheckCircle size={16} />
              </div>
              <p className="text-xl font-bold text-slate-800">
                {securityAlerts.filter((a) => a.resolved).length}
              </p>
              <p className="text-xs text-slate-400">Resolved</p>
            </div>
          </div>

          {/* Alert List */}
          <div className="space-y-3">
            {securityAlerts.map((alert) => {
              const Icon = typeIcons[alert.type];
              return (
                <div
                  key={alert.id}
                  className={`bg-white rounded-xl border p-4 transition-all hover:shadow-md ${
                    !alert.resolved
                      ? alert.severity === "critical"
                        ? "border-l-4 border-l-red-500 border-slate-200/60"
                        : alert.severity === "high"
                        ? "border-l-4 border-l-orange-500 border-slate-200/60"
                        : "border-l-4 border-l-amber-500 border-slate-200/60"
                      : "border-slate-200/60 opacity-60"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        alert.severity === "critical"
                          ? "bg-red-50 text-red-600"
                          : alert.severity === "high"
                          ? "bg-orange-50 text-orange-600"
                          : alert.severity === "medium"
                          ? "bg-amber-50 text-amber-600"
                          : "bg-sky-50 text-sky-600"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-sm font-bold text-slate-800">
                          {alert.title}
                        </h4>
                        <StatusBadge status={alert.severity} />
                        {alert.resolved && (
                          <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                            ✓ Resolved
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        {alert.description}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                        <span>
                          {typeLabels[alert.type]}
                        </span>
                        <span>•</span>
                        <span>{alert.zone}</span>
                        <span>•</span>
                        <span>{alert.time}</span>
                      </div>
                    </div>
                    {!alert.resolved && (
                      <div className="flex gap-2 flex-shrink-0">
                        <button className="text-xs font-medium text-sky-600 bg-sky-50 px-3 py-1.5 rounded-lg hover:bg-sky-100 transition-colors flex items-center gap-1">
                          <Eye size={12} />
                          View
                        </button>
                        <button className="text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors">
                          Resolve
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
