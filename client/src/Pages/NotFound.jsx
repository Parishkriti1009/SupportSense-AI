import React from "react";
import { Sparkles, Home, LayoutDashboard, ArrowLeft, Bot, MessageSquare, Search } from "lucide-react";

function FloatingCard({ icon: Icon, className, delay, accent }) {
  const accentMap = {
    indigo: "from-indigo-600 to-indigo-500",
    cyan: "from-cyan-500 to-cyan-400",
    emerald: "from-emerald-500 to-emerald-400",
  };
  return (
    <div
      className={`absolute flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-lg [animation:float_4s_ease-in-out_infinite] ${className}`}
      style={{ animationDelay: delay }}
    >
      <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${accentMap[accent]}`}>
        <Icon className="h-4 w-4 text-white" />
      </div>
    </div>
  );
}

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-slate-50 text-gray-900">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
      `}</style>

      {/* Top logo */}
      <header className="flex items-center justify-center px-4 py-6 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-md shadow-indigo-100">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-base font-bold leading-tight text-gray-900">SupportSense AI</p>
            <p className="text-[11px] leading-tight text-gray-500">An AI Product by KRITIVA</p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
        {/* Illustration */}
        <div className="relative mb-8 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-gradient-to-br from-indigo-200/50 to-cyan-200/50 blur-3xl" />
          <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-gray-200 bg-white shadow-xl shadow-indigo-100/60">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500">
              <Search className="h-7 w-7 text-white" />
            </div>
          </div>

          <FloatingCard icon={Bot} accent="indigo" className="left-2 top-4" delay="0s" />
          <FloatingCard icon={MessageSquare} accent="cyan" className="right-2 top-8" delay="0.6s" />
          <FloatingCard icon={Sparkles} accent="emerald" className="bottom-4 left-10" delay="1.2s" />
        </div>

        {/* 404 heading */}
        <h1 className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-7xl font-bold tracking-tight text-transparent sm:text-8xl">
          404
        </h1>
        <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">Oops! Page Not Found</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-500 sm:text-base">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-transform hover:scale-[1.03]">
            <Home className="h-4 w-4" /> Back to Home
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition-colors hover:border-indigo-200 hover:text-indigo-600">
            <LayoutDashboard className="h-4 w-4" /> Go to Employee Dashboard
          </button>
        </div>

        <button
          onClick={() => window.history.back()}
          className="mt-5 flex items-center gap-1.5 text-sm font-medium text-gray-400 transition-colors hover:text-indigo-600"
        >
          <ArrowLeft className="h-4 w-4" /> Go Back
        </button>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-5 text-center">
        <p className="text-xs text-gray-400">© 2026 KRITIVA. All Rights Reserved.</p>
      </footer>
    </div>
  );
}