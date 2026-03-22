"use client";

import TopBar from "@/components/layout/TopBar";
import ParkMap from "@/components/map/ParkMap";
import { zones, vehicles } from "@/lib/data";
import { Eye, Navigation, Radio } from "lucide-react";

export default function VisitorMap() {
  return (
    <>
      <TopBar
        role="visitor"
        pageTitle="Live Safari Map"
        pageSubtitle="Real-time park overview"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-4 animate-fade-in">
          {/* Zone Legend */}
          <div className="flex flex-wrap gap-2">
            {zones.map((z) => (
              <div
                key={z.id}
                className="flex items-center gap-2 bg-white rounded-lg border border-slate-200/60 px-3 py-1.5 text-xs"
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: z.color }}
                />
                <span className="font-medium text-slate-600">{z.name}</span>
                {z.active && (
                  <span className="text-[10px] font-semibold text-safari-600 bg-safari-50 px-1.5 py-0.5 rounded-full">
                    Active
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Map */}
          <ParkMap zones={zones} vehicles={vehicles} height="500px" />

          {/* Info Cards */}
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-slate-200/60 p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-safari-50 flex items-center justify-center text-safari-600 flex-shrink-0">
                <Eye size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Active Zones</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {zones.filter((z) => z.active).length} of {zones.length} zones showing wildlife activity
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200/60 p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600 flex-shrink-0">
                <Navigation size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Safari Vehicles</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {vehicles.filter((v) => v.status === "active").length} vehicles currently on safari
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200/60 p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-earth-50 flex items-center justify-center text-earth-600 flex-shrink-0">
                <Radio size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Live Tracking</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  All positions updated in real-time via IoT sensors
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
