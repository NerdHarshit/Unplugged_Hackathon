"use client";

import TopBar from "@/components/layout/TopBar";
import ChartCard from "@/components/ui/ChartCard";
import {
  animalMovementTrends,
  sightingsPerZone,
  seasonalPatterns,
} from "@/lib/data";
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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const PIE_COLORS = ["#22c55e", "#0ea5e9", "#eab308", "#f97316"];

export default function AnalyticsPage() {
  return (
    <>
      <TopBar
        role="admin"
        pageTitle="Data Analytics"
        pageSubtitle="Wildlife trends & patterns"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-6 animate-fade-in">
          {/* Animal Movement Trends */}
          <ChartCard
            title="Animal Movement Trends"
            subtitle="Monthly observation data by species"
          >
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={animalMovementTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="month"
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
                  <Line
                    type="monotone"
                    dataKey="tigers"
                    stroke="#f97316"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#f97316" }}
                    name="Tigers"
                  />
                  <Line
                    type="monotone"
                    dataKey="leopards"
                    stroke="#eab308"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#eab308" }}
                    name="Leopards"
                  />
                  <Line
                    type="monotone"
                    dataKey="deer"
                    stroke="#22c55e"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#22c55e" }}
                    name="Deer"
                  />
                  <Line
                    type="monotone"
                    dataKey="bears"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#8b5cf6" }}
                    name="Bears"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          <div className="grid lg:grid-cols-2 gap-4">
            {/* Zone Activity Heatmap (as bar chart) */}
            <ChartCard
              title="Zone Activity Distribution"
              subtitle="Sightings and unique animals per zone"
            >
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sightingsPerZone} layout="vertical">
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#f1f5f9"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      tick={{ fontSize: 12, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      dataKey="zone"
                      type="category"
                      tick={{ fontSize: 12, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                      width={60}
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
                      radius={[0, 6, 6, 0]}
                      name="Total Sightings"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            {/* Seasonal Patterns */}
            <ChartCard
              title="Seasonal Patterns"
              subtitle="Activity level by season"
            >
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={seasonalPatterns}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis
                      dataKey="season"
                      tick={{ fontSize: 12, fill: "#64748b" }}
                    />
                    <PolarRadiusAxis
                      tick={{ fontSize: 10, fill: "#94a3b8" }}
                      axisLine={false}
                    />
                    <Radar
                      name="Activity %"
                      dataKey="activity"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.15}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>

          {/* Sightings Distribution Pie */}
          <div className="grid lg:grid-cols-3 gap-4">
            <ChartCard
              title="Sightings Distribution"
              subtitle="By zone this month"
            >
              <div className="h-52 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sightingsPerZone}
                      dataKey="sightings"
                      nameKey="zone"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      innerRadius={45}
                      paddingAngle={4}
                      label={({ zone, sightings }) =>
                        `${zone}: ${sightings}`
                      }
                    >
                      {sightingsPerZone.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={PIE_COLORS[index % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            {/* Key Metrics */}
            <ChartCard
              title="Key Metrics"
              subtitle="Season overview"
              className="lg:col-span-2"
            >
              <div className="grid grid-cols-2 gap-4">
                {seasonalPatterns.map((s) => (
                  <div
                    key={s.season}
                    className="p-4 rounded-lg bg-slate-50 border border-slate-100"
                  >
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                      {s.season}
                    </p>
                    <p className="text-2xl font-extrabold text-slate-800">
                      {s.sightings}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Total sightings
                    </p>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-400">Activity Level</span>
                        <span className="font-bold text-slate-600">
                          {s.activity}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-safari-500 transition-all"
                          style={{ width: `${s.activity}%` }}
                        />
                      </div>
                    </div>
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
