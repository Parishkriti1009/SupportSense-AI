import React, { useState } from "react";
// 1. Import useNavigate hook
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Lock as LockBadge,
  Cpu,
  MessageSquare,
  Bot,
  Tag,
  Gauge,
  UserRound,
  Users,
  ShieldQuestion,
} from "lucide-react";

const ROLES = [
  { key: "customer", label: "Customer" },
  { key: "employee", label: "Support Employee" },
  { key: "admin", label: "Admin" },
];

const ROLE_INFO = {
  customer: {
    icon: UserRound,
    text: "As a Customer, you can raise support requests and chat with the AI assistant to get instant help.",
  },
  employee: {
    icon: Users,
    text: "As a Support Employee, you can manage tickets, respond to customers, and use AI-generated insights.",
  },
  admin: {
    icon: ShieldQuestion,
    text: "As an Admin, you can manage employees, monitor analytics, configure AI settings, and oversee the entire support system.",
  },
};

/* ---------------------------- Left Illustration ---------------------------- */

function WelcomeIllustration() {
  return (
    <div className="relative hidden flex-1 flex-col justify-center overflow-hidden bg-gradient-to-br from-indigo-600 to-cyan-500 px-12 py-16 text-white lg:flex">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 max-w-md">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-base font-bold leading-tight">SupportSense AI</p>
            <p className="text-xs leading-tight text-indigo-100">An AI Product by KRITIVA</p>
          </div>
        </div>

        <h1 className="mt-10 text-3xl font-bold leading-tight sm:text-4xl">Welcome Back</h1>
        <p className="mt-4 text-sm leading-relaxed text-indigo-50/90">
          Securely access your AI-powered customer support platform — chat with intelligent assistants, manage
          tickets, and monitor insights, all in one place.
        </p>

        {/* Dashboard preview mockup */}
        <div className="mt-10 rounded-2xl border border-white/20 bg-white/10 p-4 shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <span className="ml-auto text-[11px] font-medium text-indigo-50/80">AI Console</span>
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2.5 shadow-sm">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500">
                <MessageSquare className="h-3.5 w-3.5 text-white" />
              </div>
              <p className="truncate text-xs font-medium text-gray-700">"My order hasn't arrived yet..."</p>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2.5 shadow-sm">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-400">
                <Bot className="h-3.5 w-3.5 text-white" />
              </div>
              <p className="truncate text-xs font-medium text-gray-700">AI drafting a reply suggestion...</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white/95 px-3 py-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Tag className="h-3 w-3" />
                  <span className="text-[10px] font-semibold uppercase">Category</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-gray-900">Order Delay</p>
              </div>
              <div className="rounded-xl bg-white/95 px-3 py-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Gauge className="h-3 w-3" />
                  <span className="text-[10px] font-semibold uppercase">Sentiment</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-amber-600">Frustrated</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Role Toggle ---------------------------- */

function RoleToggle({ role, setRole }) {
  const index = ROLES.findIndex((r) => r.key === role);
  return (
    <div className="relative grid grid-cols-3 rounded-xl border border-gray-200 bg-slate-50 p-1">
      <div
        className="absolute inset-y-1 w-[calc(33.333%-0.166rem)] rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 shadow-sm transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {ROLES.map((r) => (
        <button
          key={r.key}
          onClick={() => setRole(r.key)}
          className={`relative z-10 rounded-lg py-2 text-xs font-semibold transition-colors sm:text-sm ${
            role === r.key ? "text-white" : "text-gray-500 hover:text-indigo-600"
          }`}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}

/* ---------------------------- Login Card ---------------------------- */

function LoginCard() {
  // 2. Initialize the routing navigator
  const navigate = useNavigate();

  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const info = ROLE_INFO[role];

  // 3. New sign-in execution handler based on the active role
  const handleSubmit = (e) => {
    e.preventDefault();

    if (role === "customer") {
      navigate("/chat");
    } else if (role === "employee" || role === "admin") {
      navigate("/dashboard");
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-xl shadow-indigo-100/40">
      <div className="mb-6 flex items-center gap-3 lg:hidden">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">SupportSense AI</p>
          <p className="text-[11px] text-gray-500">An AI Product by KRITIVA</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900">Sign in to your account</h2>
      <p className="mt-1 text-sm text-gray-500">Select your role to continue</p>

      <div className="mt-5">
        <RoleToggle role={role} setRole={setRole} />
      </div>

      {/* 4. Link the form submission event to our routing handler */}
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-gray-600">Email Address</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="you@company.com"
              className="w-full rounded-xl border border-gray-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-gray-600">Password</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-gray-200 bg-slate-50 py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-indigo-600"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-400"
            />
            Remember Me
          </label>
          <a href="#" className="text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-700">
            Forgot Password?
          </a>
        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-transform hover:scale-[1.02] active:scale-[0.98]">
          Sign In <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-4 text-center text-xs text-gray-500">
        {role === "customer" ? (
          <span>
            Don't have an account?{" "}
            <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-700">
              Create Account
            </a>
          </span>
        ) : (
          <span>Accounts for this role are managed by your organization.</span>
        )}
      </div>

      {/* Role info panel */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500">
          <info.icon className="h-4 w-4 text-white" />
        </div>
        <p className="text-xs leading-relaxed text-gray-600">{info.text}</p>
      </div>

      {/* Security badges */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-gray-100 pt-5">
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Secure Login
        </span>
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400">
          <LockBadge className="h-3.5 w-3.5 text-indigo-500" /> Encrypted Authentication
        </span>
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400">
          <Cpu className="h-3.5 w-3.5 text-cyan-500" /> Powered by Gemini AI
        </span>
      </div>
    </div>
  );
}

/* ---------------------------- Footer ---------------------------- */

function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-4 py-5 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm font-bold text-gray-900">SupportSense AI</p>
          <p className="text-xs text-gray-500">An AI Product by KRITIVA – AI Product Studio</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-gray-500">
          <a href="#" className="transition-colors hover:text-indigo-600">Privacy Policy</a>
          <a href="#" className="transition-colors hover:text-indigo-600">Terms of Service</a>
          <a href="#" className="transition-colors hover:text-indigo-600">Contact</a>
        </div>
        <p className="text-xs text-gray-400">© 2026 KRITIVA. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

/* ---------------------------- Main Component ---------------------------- */

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-slate-50 text-gray-900">
      <div className="flex flex-1">
        <WelcomeIllustration />
        <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-12">
          <LoginCard />
        </div>
      </div>
      <Footer />
    </div>
  );
}