import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  MessageSquare,
  Tag,
  Gauge,
  FileText,
  Reply,
  UserRound,
  Ticket,
  Bot,
  Wand2,
  Layers,
  Braces,
  Clock,
  Target,
  Infinity as InfinityIcon,
  Users,
  ShoppingCart,
  HeartPulse,
  Landmark,
  GraduationCap,
  Building2,
  Mail,
  CheckCircle2,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

function NavBar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = ["Features", "Workflow", "Prompt Engineering", "About", "Contact"];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-md shadow-indigo-100">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-base font-bold leading-tight text-gray-900">SupportSense AI</p>
            <p className="text-[11px] leading-tight text-gray-500">An AI Product by KRITIVA</p>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l} href="#" className="text-sm font-medium text-gray-500 transition-colors hover:text-indigo-600">
              {l}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Linked to /login */}
          <button 
            onClick={() => navigate("/login")}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:border-indigo-200 hover:text-indigo-600"
          >
            Sign In
          </button>
          <button 
            onClick={() => navigate("/chat")} 
            className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-100 transition-transform hover:scale-[1.03]"
          >
            Start Chat <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setOpen(!open)} className="p-2 text-gray-600 lg:hidden" aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a key={l} href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                {l}
              </a>
            ))}
            {/* Linked to /login */}
            <button 
              onClick={() => navigate("/login")}
              className="mt-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700"
            >
              Employee Dashboard
            </button>
            <button 
              onClick={() => navigate("/chat")}
              className="rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white"
            >
              Start Chat
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function DashboardMockup() {
  const steps = [
    { icon: MessageSquare, label: "Customer Query", value: "\u201cWhere's my order #4521?\u201d", accent: "indigo" },
    { icon: Bot, label: "AI Response", value: "Generated in 0.8s", accent: "cyan" },
    { icon: Tag, label: "Issue Classification", value: "Order Delay", accent: "indigo" },
    { icon: Gauge, label: "Sentiment Analysis", value: "Frustrated", accent: "amber" },
    { icon: FileText, label: "AI Summary", value: "Late shipment, needs update", accent: "cyan" },
    { icon: Reply, label: "Suggested Reply", value: "\u201cYour order ships tomorrow\u201d", accent: "indigo" },
    { icon: Ticket, label: "Escalation Recommendation", value: "Not required", accent: "emerald" },
  ];
  const accentMap = {
    indigo: "from-indigo-600 to-indigo-500",
    cyan: "from-cyan-500 to-cyan-400",
    amber: "from-amber-500 to-amber-400",
    emerald: "from-emerald-500 to-emerald-400",
  };
  return (
    <div className="relative rounded-2xl border border-gray-200 bg-white/70 p-4 shadow-xl shadow-indigo-100/50 backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className="text-xs font-medium text-gray-400">AI Workflow — Live</span>
      </div>
      <div className="flex flex-col gap-2.5">
        {steps.map((s, i) => (
          <div
            key={s.label}
            className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-3 py-2.5 shadow-sm transition-transform hover:translate-x-0.5"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${accentMap[s.accent]}`}>
              <s.icon className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">{s.label}</p>
              <p className="truncate text-sm font-medium text-gray-900">{s.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-200/40 to-cyan-200/40 blur-3xl" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            <Sparkles className="h-3.5 w-3.5" /> Powered by Google Gemini API
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">
            Transform Customer Support with{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">AI</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-500">
            SupportSense AI helps businesses automate customer support using Google's Gemini API and advanced
            Prompt Engineering — covering Issue Classification, Sentiment Analysis, Conversation Summarization,
            AI-generated Reply Suggestions, and Intelligent Ticket Escalation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button 
              onClick={() => navigate("/chat")} 
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-transform hover:scale-[1.03]"
            >
              Start Chat <ArrowRight className="h-4 w-4" />
            </button>
            <button className="rounded-lg border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-indigo-200 hover:text-indigo-600">
              Learn More
            </button>
          </div>
        </div>
        <DashboardMockup />
      </div>
    </section>
  );
}

function TrustedBy() {
  const logos = ["NimbusCloud", "Vertex Retail", "Brightline", "Northwind SaaS", "Corda Health", "PayArc"];
  return (
    <section className="border-y border-gray-200 bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wide text-gray-400">
          Trusted by Modern Businesses
        </p>
        <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((l) => (
            <div key={l} className="flex items-center justify-center rounded-lg py-3 text-sm font-semibold text-gray-300">
              {l}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{eyebrow}</span>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">{title}</h2>
      {description && <p className="mt-3 text-base text-gray-500">{description}</p>}
    </div>
  );
}

function Features() {
  const features = [
    { icon: MessageSquare, title: "AI Customer Chatbot", desc: "Conversational AI that resolves customer queries instantly, around the clock." },
    { icon: Ticket, title: "Smart Ticket Management", desc: "Automatically organizes, prioritizes, and routes support tickets." },
    { icon: Tag, title: "AI Issue Classification", desc: "Detects the true category of every query using structured AI reasoning." },
    { icon: Gauge, title: "Sentiment Analysis", desc: "Understands customer emotion in real time to guide the right response." },
    { icon: FileText, title: "Conversation Summarization", desc: "Condenses long threads into clear, actionable summaries for agents." },
    { icon: Reply, title: "AI Reply Suggestions with Human Escalation", desc: "Drafts high-quality replies and knows exactly when to hand off to a human." },
  ];
  return (
    <section id="features" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything your support team needs"
          description="A complete AI toolkit built for speed, accuracy, and trust."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-sm transition-transform group-hover:scale-110">
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: MessageSquare, label: "Customer Query" },
    { icon: Bot, label: "AI Chat" },
    { icon: Wand2, label: "Prompt Engineering" },
    { icon: Tag, label: "Issue Classification" },
    { icon: Gauge, label: "Sentiment Analysis" },
    { icon: FileText, label: "AI Summary" },
    { icon: Reply, label: "Suggested Reply" },
    { icon: UserRound, label: "Support Agent" },
    { icon: CheckCircle2, label: "Ticket Resolution" },
  ];
  return (
    <section id="workflow" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Workflow"
          title="How It Works"
          description="From first message to resolved ticket — every step is guided by AI."
        />
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-9 lg:gap-x-0">
          {steps.map((s, i) => (
            <div key={s.label} className="relative flex flex-col items-center text-center">
              {i < steps.length - 1 && (
                <span className="absolute left-1/2 top-6 hidden h-px w-full bg-gradient-to-r from-indigo-200 to-cyan-200 lg:block" />
              )}
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-md shadow-indigo-100">
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <p className="mt-3 max-w-[7rem] text-xs font-semibold text-gray-700">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PromptEngineering() {
  const techniques = [
    { icon: UserRound, title: "Role Prompting", desc: "Assigns the AI a precise persona and context so responses stay on-brand and accurate." },
    { icon: Layers, title: "Few-shot Prompting", desc: "Trains the model with curated examples to sharpen tone, format, and reasoning quality." },
    { icon: ChevronRight, title: "Prompt Chaining", desc: "Breaks complex support tasks into sequential AI steps for more reliable outcomes." },
    { icon: Braces, title: "Structured JSON Output", desc: "Forces predictable, machine-readable responses that plug directly into your workflows." },
  ];
  return (
    <section id="prompt-engineering" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Prompt Engineering"
          title="Engineered for reasoning, not guesswork"
          description="SupportSense AI combines four proven techniques to consistently improve response quality."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techniques.map((t) => (
            <div
              key={t.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500">
                <t.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-gray-900">{t.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-500">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const stats = [
    { icon: Clock, value: "95%", label: "Faster Ticket Resolution" },
    { icon: Target, value: "90%", label: "Accurate Issue Classification" },
    { icon: InfinityIcon, value: "24/7", label: "AI Availability" },
    { icon: Users, value: "70%", label: "Reduced Agent Workload" },
  ];
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why SupportSense AI" title="Built for measurable impact" />
        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-slate-50 p-6 text-center shadow-sm">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500">
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <p className="mt-4 text-3xl font-bold text-gray-900">{s.value}</p>
              <p className="mt-1 text-xs font-medium text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BuiltForBusinesses() {
  const industries = [
    { icon: Layers, label: "SaaS" },
    { icon: ShoppingCart, label: "E-commerce" },
    { icon: HeartPulse, label: "Healthcare" },
    { icon: Landmark, label: "FinTech" },
    { icon: GraduationCap, label: "EdTech" },
    { icon: Building2, label: "Enterprise Support" },
  ];
  return (
    <section id="about" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries"
          title="Built for Modern Businesses"
          description="From fast-moving startups to large enterprises, SupportSense AI adapts to your industry."
        />
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {industries.map((ind) => (
            <div
              key={ind.label}
              className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50">
                <ind.icon className="h-5 w-5 text-indigo-600" />
              </div>
              <p className="text-sm font-semibold text-gray-700">{ind.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const navigate = useNavigate();
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-cyan-500 px-8 py-16 text-center shadow-xl">
          <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <h2 className="relative text-3xl font-bold text-white sm:text-4xl">Ready to transform your support?</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-indigo-50 sm:text-base">
            Join modern businesses using SupportSense AI to resolve customer issues faster, smarter, and around the clock.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <button 
              onClick={() => navigate("/chat")}
              className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-indigo-600 shadow-md transition-transform hover:scale-[1.03]"
            >
              Start Chat <ArrowRight className="h-4 w-4" />
            </button>
            {/* Linked to /login */}
            <button 
              onClick={() => navigate("/login")}
              className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Employee Dashboard
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const navigate = useNavigate();
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <p className="text-sm font-bold text-white">SupportSense AI</p>
            </div>
            <p className="mt-3 text-xs text-gray-400">An AI Product by KRITIVA – AI Product Studio</p>
            <div className="mt-4 flex items-center gap-3">
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 transition-colors hover:bg-white/10">
                
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 transition-colors hover:bg-white/10">
              
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Product</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="transition-colors hover:text-white">Features</a></li>
              <li><a href="#" className="transition-colors hover:text-white">Workflow</a></li>
              <li><a href="#" className="transition-colors hover:text-white">Prompt Engineering</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Company</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="transition-colors hover:text-white">About</a></li>
              <li><a href="#" className="transition-colors hover:text-white">Contact</a></li>
              {/* Linked to /login */}
              <li>
                <button 
                  onClick={() => navigate("/login")}
                  className="transition-colors hover:text-white text-left"
                >
                  Employee Dashboard
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Contact</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
              <Mail className="h-4 w-4" /> hello@supportsense.ai
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © 2026 KRITIVA. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default function SupportSenseLandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-gray-900">
      <NavBar />
      <Hero />
      <TrustedBy />
      <Features />
      <HowItWorks />
      <PromptEngineering />
      <WhyChoose />
      <BuiltForBusinesses />
      <CTA />
      <Footer />
    </div>
  );
}