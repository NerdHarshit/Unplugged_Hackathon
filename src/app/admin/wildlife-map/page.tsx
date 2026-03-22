"use client";

import TopBar from "@/components/layout/TopBar";
import ParkMap from "@/components/map/ParkMap";
import { zones, vehicles, iotNodes, animalSightings } from "@/lib/data";
import { Radio, Flame, Navigation2 } from "lucide-react";

export default function WildlifeMapPage() {
  return (
    <>
      <TopBar
        role="admin"
        pageTitle="Wildlife Activity Map"
        pageSubtitle="Real-time monitoring with heatmap overlay"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-4 animate-fade-in">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {zones.map((z) => (
                <div
                  key={z.id}
                  className="flex items-center gap-2 bg-white rounded-lg border border-slate-200/60 px-3 py-1.5 text-xs"
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: z.color,
                      opacity: z.active ? 1 : 0.4,
                    }}
                  />
                  <span className="font-medium text-slate-600">{z.name}</span>
                  <span className="font-bold text-slate-800">
                    {z.animalCount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Map with heatmap */}
          <ParkMap
            zones={zones}
            vehicles={vehicles}
            nodes={iotNodes}
            showHeatmap={true}
            height="520px"
          />

          {/* Map Legend & Stats */}
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-slate-200/60 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Flame size={16} className="text-orange-500" />
                <h4 className="text-sm font-semibold text-slate-700">
                  Activity Heatmap
                </h4>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">High Activity</span>
                  <div className="w-20 h-2 rounded-full bg-gradient-to-r from-green-200 to-green-600" />
                </div>
                <p className="text-xs text-slate-400">
                  Zone opacity indicates detected wildlife density based on
                  sensor data from IoT nodes.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/60 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Radio size={16} className="text-safari-500" />
                <h4 className="text-sm font-semibold text-slate-700">
                  Detection Nodes
                </h4>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Online</span>
                  <span className="font-bold text-emerald-600">
                    {iotNodes.filter((n) => n.status === "online").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Warning</span>
                  <span className="font-bold text-amber-600">
                    {iotNodes.filter((n) => n.status === "warning").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Offline</span>
                  <span className="font-bold text-slate-400">
                    {iotNodes.filter((n) => n.status === "offline").length}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200/60 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Navigation2 size={16} className="text-sky-500" />
                <h4 className="text-sm font-semibold text-slate-700">
                  Vehicle Fleet
                </h4>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Active</span>
                  <span className="font-bold text-emerald-600">
                    {vehicles.filter((v) => v.status === "active").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Idle</span>
                  <span className="font-bold text-amber-600">
                    {vehicles.filter((v) => v.status === "idle").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Maintenance</span>
                  <span className="font-bold text-slate-400">
                    {vehicles.filter((v) => v.status === "maintenance").length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
