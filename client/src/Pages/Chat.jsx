import React, { useState, useRef, useEffect } from "react";
// 1. Import useNavigate hook
import { useNavigate } from "react-router-dom";
import {
  Paperclip,
  Smile,
  Mic,
  Send,
  Bot,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Star,
  ChevronRight,
  CircleDot,
  Tag,
  Gauge,
  FileText,
  MessagesSquare,
  UserRound,
} from "lucide-react";

const SUGGESTED_QUESTIONS = [
  "My order hasn't arrived",
  "I want to return a product",
  "I forgot my password",
  "My payment failed",
  "I need technical support",
  "Speak to a human agent",
];

const INITIAL_MESSAGES = [
  {
    id: "m0",
    role: "ai",
    text: "Hi there 👋 I'm the SupportSense AI assistant. Tell me what's going on and I'll help you sort it out — or connect you to a human if you'd rather.",
    time: "9:41 AM",
  },
];

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-sm">
        <Bot className="h-4 w-4 text-white" />
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-gray-200 bg-white px-4 py-3 shadow-sm">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400" />
      </div>
    </div>
  );
}

function ChatBubble({ message }) {
  const isUser = message.role === "user";
  if (isUser) {
    return (
      <div className="flex items-end justify-end gap-3">
        <div className="max-w-[75%] rounded-2xl rounded-br-sm bg-gradient-to-br from-indigo-600 to-indigo-500 px-4 py-3 text-white shadow-md shadow-indigo-200">
          <p className="text-sm leading-relaxed">{message.text}</p>
          <span className="mt-1 block text-[11px] text-indigo-100/80">{message.time}</span>
        </div>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200">
          <UserRound className="h-4 w-4 text-gray-600" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-end gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-sm">
        <Bot className="h-4 w-4 text-white" />
      </div>
      <div className="max-w-[75%] rounded-2xl rounded-bl-sm border border-gray-200 bg-white px-4 py-3 shadow-sm">
        <p className="text-sm leading-relaxed text-gray-900">{message.text}</p>
        <span className="mt-1 block text-[11px] text-gray-400">{message.time}</span>
      </div>
    </div>
  );
}

function InsightCard({ icon: Icon, title, children, accent = "indigo" }) {
  const accentMap = {
    indigo: "from-indigo-600 to-indigo-500",
    cyan: "from-cyan-500 to-cyan-400",
    emerald: "from-emerald-500 to-emerald-400",
    amber: "from-amber-500 to-amber-400",
  };
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-2 flex items-center gap-2">
        <div className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${accentMap[accent]}`}>
          <Icon className="h-3.5 w-3.5 text-white" />
        </div>
        <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
      </div>
      <div className="text-xs leading-relaxed text-gray-500">{children}</div>
    </div>
  );
}

export default function SupportSenseChatPage() {
  // 2. Initialize navigate router hook
  const navigate = useNavigate();

  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: trimmed, time: nowTime() },
    ]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "ai",
          text: "Thanks for the details. I've reviewed your case — here's what I found and a suggested next step. Let me know if you'd like me to escalate this to a human agent.",
          time: nowTime(),
        },
      ]);
      setShowSummary(true);
    }, 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-gray-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-md shadow-indigo-100">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold leading-tight text-gray-900">SupportSense AI</p>
              <p className="text-[11px] leading-tight text-gray-500">An AI Product by KRITIVA</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium text-gray-500 transition-colors hover:text-indigo-600">
              Profile
            </a>
            <a href="#" className="text-sm font-medium text-gray-500 transition-colors hover:text-indigo-600">
              My Tickets
            </a>
            {/* 3. Changed sign out link to button with onClick navigation */}
            <button
              onClick={() => navigate("/")}
              className="rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:scale-[1.03] active:scale-95"
            >
              Sign Out
            </button>
          </nav>
        </div>
      </header>

      {/* Welcome */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Welcome to <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">SupportSense AI</span>
            </h1>
            <p className="mt-1 max-w-xl text-sm text-gray-500">
              Ask anything about your orders, payments, or account — our AI resolves most issues in seconds, and hands off to a human whenever you need one.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            AI Assistant Online
          </span>
        </div>

        {/* Suggested questions */}
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Suggested questions</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-left text-sm font-medium text-gray-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
              >
                <span>{q}</span>
                <ChevronRight className="h-4 w-4 text-gray-300 transition-colors group-hover:text-indigo-500" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main content: chat + insights */}
      <section className="mx-auto mt-6 w-full max-w-7xl flex-1 px-4 pb-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Chat panel */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:col-span-3">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
              <div className="flex items-center gap-2">
                <MessagesSquare className="h-4 w-4 text-indigo-600" />
                <span className="text-sm font-semibold text-gray-900">Live Conversation</span>
              </div>
              <span className="text-xs text-gray-400">Session #A2291</span>
            </div>

            <div ref={scrollRef} className="flex h-[440px] flex-col gap-4 overflow-y-auto px-5 py-5">
              {messages.map((m) => (
                <ChatBubble key={m.id} message={m} />
              ))}
              {isTyping && <TypingIndicator />}
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-gray-200 bg-white/90 px-4 py-3 backdrop-blur-md"
            >
              <button
                type="button"
                className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-indigo-600"
                aria-label="Attach a file"
              >
                <Paperclip className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-indigo-600"
                aria-label="Insert emoji"
              >
                <Smile className="h-5 w-5" />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                type="text"
                placeholder="Type your message..."
                className="flex-1 rounded-full border border-gray-200 bg-slate-50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
              <button
                type="button"
                className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-indigo-600"
                aria-label="Record voice message"
              >
                <Mic className="h-5 w-5" />
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition-transform hover:scale-[1.03] active:scale-95"
              >
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>

          {/* AI Insights sidebar (desktop only) */}
          <aside className="hidden flex-col gap-3 lg:flex">
            <p className="px-1 text-xs font-semibold uppercase tracking-wide text-gray-400">AI Insights</p>

            <InsightCard icon={Tag} title="Issue Classification" accent="indigo">
              Detected category:{" "}
              <span className="font-semibold text-gray-900">Order Delay</span>
            </InsightCard>

            <InsightCard icon={Gauge} title="Sentiment Analysis" accent="amber">
              Customer tone is{" "}
              <span className="font-semibold text-amber-600">Frustrated</span> — respond with empathy.
            </InsightCard>

            <InsightCard icon={FileText} title="Conversation Summary" accent="cyan">
              Customer is asking about a delayed order and requesting an update on shipping status.
            </InsightCard>

            <InsightCard icon={Sparkles} title="AI Reply Suggestions" accent="indigo">
              <ul className="space-y-1">
                <li className="rounded-md bg-slate-50 px-2 py-1">"Let me check your tracking details."</li>
                <li className="rounded-md bg-slate-50 px-2 py-1">"I can expedite this for you."</li>
              </ul>
            </InsightCard>

            <InsightCard icon={UserRound} title="Human Escalation" accent="emerald">
              <button className="mt-1 w-full rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-100">
                Escalate to Agent
              </button>
            </InsightCard>
          </aside>
        </div>

        {/* Conversation summary + feedback */}
        {showSummary && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-3">
              <div className="mb-4 flex items-center gap-2">
                <CircleDot className="h-4 w-4 text-indigo-600" />
                <h3 className="text-sm font-semibold text-gray-900">Conversation Summary</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-400">Issue Type</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">Order Delay</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-400">Sentiment</p>
                  <p className="mt-1 text-sm font-semibold text-amber-600">Frustrated</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-400">Priority</p>
                  <p className="mt-1 text-sm font-semibold text-red-500">High</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-400">Suggested Action</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">Track & Notify</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-400">Status</p>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                    <CircleDot className="h-3 w-3" /> In Progress
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">
                <p className="text-sm font-medium text-gray-700">Was this response helpful?</p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setFeedback("yes")}
                    className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      feedback === "yes"
                        ? "border-emerald-300 bg-emerald-50 text-emerald-600"
                        : "border-gray-200 text-gray-500 hover:border-emerald-200 hover:text-emerald-600"
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" /> Yes
                  </button>
                  <button
                    onClick={() => setFeedback("no")}
                    className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      feedback === "no"
                        ? "border-red-300 bg-red-50 text-red-500"
                        : "border-gray-200 text-gray-500 hover:border-red-200 hover:text-red-500"
                    }`}
                  >
                    <ThumbsDown className="h-3.5 w-3.5" /> No
                  </button>
                  <button className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-500 transition-colors hover:border-amber-200 hover:text-amber-600">
                    <Star className="h-3.5 w-3.5" /> Rate Experience
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:text-left lg:px-8">
          <div>
            <p className="text-sm font-bold text-gray-900">SupportSense AI</p>
            <p className="text-xs text-gray-500">An AI Product by KRITIVA – AI Product Studio</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-gray-500">
            <a href="#" className="transition-colors hover:text-indigo-600">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-indigo-600">Terms</a>
            <a href="#" className="transition-colors hover:text-indigo-600">Contact</a>
            <a href="#" className="flex items-center gap-1 transition-colors hover:text-indigo-600">
              
            </a>
            <a href="#" className="flex items-center gap-1 transition-colors hover:text-indigo-600">
              
            </a>
          </div>
          <p className="text-xs text-gray-400">© 2026 KRITIVA. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}