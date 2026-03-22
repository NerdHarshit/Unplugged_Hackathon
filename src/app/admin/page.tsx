"use client";

import TopBar from "@/components/layout/TopBar";
import StatCard from "@/components/ui/StatCard";
import ChartCard from "@/components/ui/ChartCard";
import {
  sightingsPerZone,
  visitorTraffic,
  dailySafariStats,
  animalSightings,
} from "@/lib/data";
import {
  Activity,
  Bus,
  Cpu,
  MapPin,
  PawPrint,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";

export default function AdminDashboard() {
  return (
    <>
      <TopBar
        role="admin"
        pageTitle="Manager Dashboard"
        pageSubtitle="System overview & analytics"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-6 animate-fade-in">
          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard
              title="Active Detections"
              value="28"
              subtitle="From 7 active nodes"
              icon={<PawPrint size={20} />}
              trend={{ value: 12, label: "vs yesterday" }}
              color="green"
            />
            <StatCard
              title="Vehicles in Safari"
              value="3"
              subtitle="2 Gypsy, 1 Canter"
              icon={<Bus size={20} />}
              trend={{ value: 5, label: "vs last hour" }}
              color="blue"
            />
            <StatCard
              title="Active Zones"
              value="3/4"
              subtitle="Zone C inactive"
              icon={<MapPin size={20} />}
              color="amber"
            />
            <StatCard
              title="Node Health"
              value="87%"
              subtitle="6/8 nodes online"
              icon={<Cpu size={20} />}
              trend={{ value: -3, label: "1 node warning" }}
              color="red"
            />
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-4">
            <ChartCard
              title="Animal Sightings per Zone"
              subtitle="Today's detection data"
            >
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sightingsPerZone}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis
                      dataKey="zone"
                      tick={{ fontSize: 12, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="sightings"
                      fill="#22c55e"
                      radius={[6, 6, 0, 0]}
                      name="Sightings"
                    />
                    <Bar
                      dataKey="animals"
                      fill="#0ea5e9"
                      radius={[6, 6, 0, 0]}
                      name="Unique Animals"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            <ChartCard
              title="Visitor Traffic"
              subtitle="Weekly overview"
            >
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={visitorTraffic}>
                    <defs>
                      <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 12, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="visitors"
                      stroke="#22c55e"
                      fill="url(#colorVisitors)"
                      strokeWidth={2}
                      name="Visitors"
                    />
                    <Line
                      type="monotone"
                      dataKey="safaris"
                      stroke="#0ea5e9"
                      strokeWidth={2}
                      dot={{ r: 3, fill: "#0ea5e9" }}
                      name="Safaris"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>

          {/* Daily Stats & Recent Activity */}
          <div className="grid lg:grid-cols-3 gap-4">
            <ChartCard
              title="Daily Safari Statistics"
              subtitle="Sightings & vehicles per hour"
              className="lg:col-span-2"
            >
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailySafariStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis
                      dataKey="hour"
                      tick={{ fontSize: 11, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="sightings"
                      stroke="#22c55e"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      name="Sightings"
                    />
                    <Line
                      type="monotone"
                      dataKey="vehicles"
                      stroke="#eab308"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      name="Vehicles"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            {/* Recent Activity Feed */}
            <ChartCard title="Recent Detections" subtitle="Live activity feed">
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {animalSightings.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-safari-50 flex items-center justify-center text-safari-600 flex-shrink-0">
                      <Activity size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-700 truncate">
                        {s.animal}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {s.zone} • {s.time}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-safari-600 bg-safari-50 px-1.5 py-0.5 rounded-full">
                      {s.confidence}%
                    </span>
                  </div>
                ))}
              </div>
            </ChartCard>
          </div>
        </div>
      </div>
    </>
  );
}
