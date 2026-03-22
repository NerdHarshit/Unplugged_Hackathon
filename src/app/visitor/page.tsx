"use client";

import TopBar from "@/components/layout/TopBar";
import { safariSlots } from "@/lib/data";
import {
  Calendar,
  Clock,
  MapPin,
  Star,
  Ticket,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function VisitorHome() {
  const recommended = safariSlots.filter((s) => s.recommended);
  const upcoming = safariSlots.filter((s) => s.seatsAvailable > 0).slice(0, 4);

  return (
    <>
      <TopBar
        role="visitor"
        pageTitle="Safari Home"
        pageSubtitle="Welcome back, Explorer!"
      />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-6 space-y-6 animate-fade-in">
          {/* Hero Banner */}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-safari-700 via-safari-600 to-emerald-500 p-6 lg:p-8 text-white">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-sm flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                  Park Open
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-sm">
                  28°C Sunny
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-extrabold mb-2">
                Ranthambore National Park
              </h2>
              <p className="text-sm text-white/80 max-w-lg mb-4">
                Experience the wild like never before. Our IoT-powered
                intelligence system brings you the best safari experience with
                real-time animal tracking.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/visitor/booking"
                  className="inline-flex items-center gap-2 bg-white text-safari-700 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-safari-50 transition-colors shadow-lg"
                >
                  <Ticket size={16} />
                  Book Safari Now
                </Link>
                <Link
                  href="/visitor/map"
                  className="inline-flex items-center gap-2 bg-white/15 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/25 transition-colors backdrop-blur-sm border border-white/20"
                >
                  <MapPin size={16} />
                  View Live Map
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: "Active Zones", value: "3/4", icon: Zap, color: "text-safari-600 bg-safari-50" },
              { label: "Animals Detected", value: "28", icon: TrendingUp, color: "text-sky-600 bg-sky-50" },
              { label: "Safaris Today", value: "6", icon: Calendar, color: "text-earth-600 bg-earth-50" },
              { label: "Visitors Today", value: "142", icon: Users, color: "text-purple-600 bg-purple-50" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-xl border border-slate-200/60 p-4 hover:shadow-md transition-shadow"
              >
                <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
                  <stat.icon size={16} />
                </div>
                <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Recommended Safaris */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Star size={16} className="text-earth-500" />
                  Recommended Safaris
                </h3>
                <p className="text-xs text-slate-400">
                  Based on current animal activity patterns
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {recommended.map((slot) => (
                <div
                  key={slot.id}
                  className="bg-white rounded-xl border border-safari-200/60 p-4 hover:shadow-lg hover:shadow-safari-100/50 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-safari-100 text-safari-700">
                      ⭐ Recommended
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-safari-50 flex items-center justify-center text-safari-600">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        {slot.time}
                      </p>
                      <p className="text-xs text-slate-400">{slot.zone}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        🚙 {slot.vehicle}
                      </span>
                      <span className="flex items-center gap-1">
                        💺 {slot.seatsAvailable}/{slot.totalSeats}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-safari-700">
                      ₹{slot.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Slots */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-slate-800">
                Upcoming Safari Slots
              </h3>
              <Link
                href="/visitor/booking"
                className="text-xs font-semibold text-safari-600 hover:text-safari-700"
              >
                View All →
              </Link>
            </div>
            <div className="bg-white rounded-xl border border-slate-200/60 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Zone
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:table-cell">
                      Vehicle
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Seats
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {upcoming.map((slot) => (
                    <tr
                      key={slot.id}
                      className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-slate-700">
                        {slot.time}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{slot.zone}</td>
                      <td className="px-4 py-3 text-slate-600 hidden sm:table-cell">
                        {slot.vehicle}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            slot.seatsAvailable <= 2
                              ? "bg-danger-50 text-danger-600"
                              : "bg-safari-50 text-safari-600"
                          }`}
                        >
                          {slot.seatsAvailable}/{slot.totalSeats}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-700">
                        ₹{slot.price}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href="/visitor/booking"
                          className="text-xs font-semibold text-safari-600 hover:text-safari-700 px-3 py-1.5 rounded-lg bg-safari-50 hover:bg-safari-100 transition-colors"
                        >
                          Book
                        </Link>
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
