"use client";

import TopBar from "@/components/layout/TopBar";
import StatusBadge from "@/components/ui/StatusBadge";
import { iotNodes } from "@/lib/data";
import {
  Battery,
  Cpu,
  MapPin,
  Radio,
  RefreshCw,
  Signal,
  Wifi,
} from "lucide-react";

export default function NodeManagementPage() {
  return (
    <>
      <TopBar
        role="admin"
        pageTitle="Node Management"
        pageSubtitle="IoT sensor network status"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-4 animate-fade-in">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: "Total Nodes", value: iotNodes.length, icon: Cpu, color: "bg-slate-50 text-slate-600" },
              { label: "Online", value: iotNodes.filter((n) => n.status === "online").length, icon: Wifi, color: "bg-emerald-50 text-emerald-600" },
              { label: "Warning", value: iotNodes.filter((n) => n.status === "warning").length, icon: Signal, color: "bg-amber-50 text-amber-600" },
              { label: "Offline", value: iotNodes.filter((n) => n.status === "offline").length, icon: Radio, color: "bg-red-50 text-red-600" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-xl border border-slate-200/60 p-4"
              >
                <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
                  <stat.icon size={16} />
                </div>
                <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Node Table */}
          <div className="bg-white rounded-xl border border-slate-200/60 overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-700">
                All Sensor Nodes
              </h3>
              <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                <RefreshCw size={12} />
                Refresh
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Node
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">
                      Location
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Battery
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:table-cell">
                      Signal
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">
                      Detections
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">
                      Last Ping
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {iotNodes.map((node) => (
                    <tr
                      key={node.id}
                      className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-semibold text-slate-700">
                            {node.id}
                          </p>
                          <p className="text-xs text-slate-400">{node.name}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600 text-xs hidden md:table-cell">
                        <div className="flex items-center gap-1">
                          <MapPin size={12} className="text-slate-400" />
                          {node.location}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={node.status} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                node.battery > 50
                                  ? "bg-emerald-500"
                                  : node.battery > 20
                                  ? "bg-amber-500"
                                  : "bg-red-500"
                              }`}
                              style={{ width: `${node.battery}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-slate-600">
                            {node.battery}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-sky-500 transition-all"
                              style={{ width: `${node.signal}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-slate-600">
                            {node.signal}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-xs font-semibold text-slate-700">
                          {node.detections}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-xs text-slate-400">
                          {node.lastPing}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-xs font-medium text-sky-600 hover:text-sky-700 bg-sky-50 px-2.5 py-1 rounded-lg hover:bg-sky-100 transition-colors">
                          Relocate
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
