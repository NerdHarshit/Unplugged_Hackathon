"use client";

import Link from "next/link";
import { PawPrint, Binoculars, ShieldCheck, ArrowRight, TreePine, Waves, Sun } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-safari-50 via-white to-sky-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 text-safari-200 opacity-50 animate-pulse">
        <TreePine size={80} />
      </div>
      <div className="absolute bottom-20 right-10 text-sky-200 opacity-40 animate-pulse" style={{ animationDelay: "1s" }}>
        <Waves size={70} />
      </div>
      <div className="absolute top-32 right-20 text-earth-200 opacity-40 animate-pulse" style={{ animationDelay: "0.5s" }}>
        <Sun size={50} />
      </div>

      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-safari-100 rounded-full blur-3xl opacity-30" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-sky-100 rounded-full blur-3xl opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-earth-50 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Logo */}
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-safari-500 to-safari-700 flex items-center justify-center shadow-xl shadow-safari-200">
            <PawPrint size={32} className="text-white" />
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
          <span className="text-gradient">SafariIQ</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 font-medium mb-2">
          Smart Safari Intelligence System
        </p>
        <p className="text-sm text-slate-400 max-w-md mx-auto mb-10">
          Real-time wildlife monitoring, IoT-powered tracking, and intelligent
          safari management platform.
        </p>

        {/* Role Cards */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
          <Link
            href="/visitor"
            className="group bg-white rounded-2xl border border-slate-200/80 p-6 text-left hover:shadow-xl hover:shadow-safari-100/50 hover:border-safari-200 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-safari-50 flex items-center justify-center mb-4 group-hover:bg-safari-100 transition-colors">
              <Binoculars size={22} className="text-safari-600" />
            </div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">
              Safari Visitor
            </h2>
            <p className="text-sm text-slate-500 mb-3">
              Book safaris, track wildlife, and explore the park in real-time.
            </p>
            <span className="text-sm font-semibold text-safari-600 flex items-center gap-1 group-hover:gap-2 transition-all">
              Enter <ArrowRight size={14} />
            </span>
          </Link>

          <Link
            href="/admin"
            className="group bg-white rounded-2xl border border-slate-200/80 p-6 text-left hover:shadow-xl hover:shadow-sky-100/50 hover:border-sky-200 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center mb-4 group-hover:bg-sky-100 transition-colors">
              <ShieldCheck size={22} className="text-sky-600" />
            </div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">
              Park Manager
            </h2>
            <p className="text-sm text-slate-500 mb-3">
              Manage wildlife, monitor IoT nodes, and analyze park data.
            </p>
            <span className="text-sm font-semibold text-sky-600 flex items-center gap-1 group-hover:gap-2 transition-all">
              Enter <ArrowRight size={14} />
            </span>
          </Link>
        </div>

        <p className="text-xs text-slate-400 mt-8">
          Wildlife IoT Monitoring Platform • Hackathon 2026
        </p>
      </div>
    </div>
  );
}
