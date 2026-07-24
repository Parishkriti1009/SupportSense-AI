import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Add useParams here
import {
  Sparkles,
  ArrowLeft,
  Bell,
  Tag,
  Gauge,
  TrendingUp,
  FileText,
  Reply as ReplyIcon,
  Percent,
  UserRound,
  Bot,
  Paperclip,
  LayoutTemplate,
  Wand2,
  Send,
  UserPlus,
  RefreshCcw,
  ArrowUpCircle,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Calendar,
  Check,
  X,
} from "lucide-react";

/* ---------------------------- Mock Data ---------------------------- */

const CONVERSATION = [
  { id: 1, role: "customer", name: "Ethan Brooks", text: "Hi, I ordered a pair of headphones 10 days ago and it still hasn't arrived. Order #4521.", time: "9:12 AM" },
  { id: 2, role: "ai", name: "SupportSense AI", text: "Hi Ethan, I'm sorry for the delay. Let me pull up your order details right away.", time: "9:12 AM" },
  { id: 3, role: "ai", name: "SupportSense AI", text: "I can see order #4521 is currently in transit and slightly delayed at the regional hub. Expected delivery is now Jul 15.", time: "9:13 AM" },
  { id: 4, role: "customer", name: "Ethan Brooks", text: "That's frustrating, I needed it for a trip this weekend. Can something be done?", time: "9:15 AM" },
  { id: 5, role: "agent", name: "Riya Sharma", text: "Hi Ethan, this is Riya from the support team. I've escalated the shipment with our logistics partner for priority handling.", time: "9:22 AM" },
  { id: 6, role: "agent", name: "Riya Sharma", text: "You should receive a tracking update within the next few hours. I'll also apply a credit to your account for the inconvenience.", time: "9:23 AM" },
];

const TEMPLATES = [
  "Thank you for reaching out, I'm looking into this now.",
  "I've escalated this issue and will follow up shortly.",
  "This has been resolved — please let us know if anything else comes up.",
];

/* ---------------------------- Small UI bits ---------------------------- */

function PriorityBadge({ priority }) {
  const styles = {
    Low: "bg-gray-100 text-gray-600",
    Medium: "bg-amber-50 text-amber-600",
    High: "bg-red-50 text-red-500",
    Critical: "bg-red-100 text-red-600",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${styles[priority]}`}>
      {priority} Priority
    </span>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Resolved: "bg-emerald-50 text-emerald-600",
    Pending: "bg-amber-50 text-amber-600",
    Open: "bg-gray-100 text-gray-600",
    "In Progress": "bg-blue-50 text-blue-600",
  };
  const dot = {
    Resolved: "bg-emerald-500",
    Pending: "bg-amber-500",
    Open: "bg-gray-400",
    "In Progress": "bg-blue-500",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} />
      {status}
    </span>
  );
}

/* ---------------------------- Top Navigation ---------------------------- */

function TopNav({ onBackClick }) {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBackClick}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition-colors hover:border-indigo-200 hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </button>
          <div className="hidden items-center gap-3 sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-md shadow-indigo-100">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight text-gray-900">SupportSense AI</p>
              <p className="text-[10px] leading-tight text-gray-500">An AI Product by KRITIVA</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-indigo-600">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 text-sm font-semibold text-white">
              RS
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-900">Riya Sharma</p>
              <p className="text-xs text-gray-400">Support Agent</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------- Ticket Information Card ---------------------------- */

function InfoChip({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-sm">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50">
        <Icon className="h-4 w-4 text-indigo-600" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">{label}</p>
        <p className="truncate text-sm font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

function TicketInfoCard({ ticketId }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold text-gray-900">Ticket #{ticketId || "---"}</h1>
            <PriorityBadge priority="High" />
            <StatusBadge status="In Progress" />
          </div>
          <p className="mt-1 text-sm text-gray-500">Order hasn't arrived after 10 days</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <InfoChip icon={UserRound} label="Customer" value="Ethan Brooks" />
        <InfoChip icon={Tag} label="Category" value="General" />
        <InfoChip icon={Calendar} label="Created" value="Jul 12, 2026" />
        <InfoChip icon={UserRound} label="Assigned Agent" value="Riya Sharma" />
        <InfoChip icon={RefreshCcw} label="Last Updated" value="2h ago" />
        <InfoChip icon={FileText} label="Channel" value="Live Chat" />
      </div>
    </div>
  );
}

/* ---------------------------- Chat Bubble ---------------------------- */

function MessageBubble({ message }) {
  if (message.role === "customer") {
    return (
      <div className="flex animate-[fadeIn_0.3s_ease-out] items-end gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs font-semibold text-gray-600">
          EB
        </div>
        <div className="max-w-[75%] rounded-2xl rounded-bl-sm border border-gray-200 bg-slate-50 px-4 py-3">
          <p className="text-sm leading-relaxed text-gray-900">{message.text}</p>
          <span className="mt-1 block text-[11px] text-gray-400">{message.name} · {message.time}</span>
        </div>
      </div>
    );
  }

  if (message.role === "ai") {
    return (
      <div className="flex animate-[fadeIn_0.3s_ease-out] items-end gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-cyan-400 shadow-sm">
          <Bot className="h-4 w-4 text-white" />
        </div>
        <div className="max-w-[75%] rounded-2xl rounded-bl-sm border border-cyan-100 bg-white px-4 py-3 shadow-sm ring-1 ring-cyan-50">
          <div className="mb-1 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-cyan-500" />
            <span className="text-[10px] font-semibold uppercase tracking-wide text-cyan-600">AI Assistant</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-900">{message.text}</p>
          <span className="mt-1 block text-[11px] text-gray-400">{message.time}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex animate-[fadeIn_0.3s_ease-out] items-end justify-end gap-3">
      <div className="max-w-[75%] rounded-2xl rounded-br-sm bg-gradient-to-br from-indigo-600 to-cyan-500 px-4 py-3 text-white shadow-md shadow-indigo-100">
        <p className="text-sm leading-relaxed">{message.text}</p>
        <span className="mt-1 block text-[11px] text-indigo-50/80">{message.name} · {message.time}</span>
      </div>
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 text-xs font-semibold text-white">
        RS
      </div>
    </div>
  );
}

/* ---------------------------- AI Analysis Panel ---------------------------- */

function AIAnalysisPanel() {
  const confidence = 92;
  return (
    <div className="flex flex-col gap-4">
      <p className="px-1 text-xs font-semibold uppercase tracking-wide text-gray-400">AI Analysis</p>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-indigo-500">
            <Tag className="h-4 w-4 text-white" />
          </div>
          <h4 className="text-sm font-semibold text-gray-900">Issue Classification</h4>
        </div>
        <p className="mt-2 text-sm font-semibold text-gray-900">Order Delay</p>
        <p className="text-xs text-gray-500">Shipping & Logistics</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-amber-400">
            <Gauge className="h-4 w-4 text-white" />
          </div>
          <h4 className="text-sm font-semibold text-gray-900">Detected Sentiment</h4>
        </div>
        <p className="mt-2 inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600">
          Frustrated
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-cyan-400">
            <FileText className="h-4 w-4 text-white" />
          </div>
          <h4 className="text-sm font-semibold text-gray-900">Conversation Summary</h4>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-gray-500">
          Customer's order is delayed at a regional hub. Agent escalated shipment with logistics and applied a
          goodwill credit.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-red-400">
            <TrendingUp className="h-4 w-4 text-white" />
          </div>
          <h4 className="text-sm font-semibold text-gray-900">Priority Prediction</h4>
        </div>
        <p className="mt-2 inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-500">
          High Priority
        </p>
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-cyan-50 p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500">
            <ReplyIcon className="h-4 w-4 text-white" />
          </div>
          <h4 className="text-sm font-semibold text-gray-900">Suggested AI Reply</h4>
        </div>
        <p className="mt-2 rounded-lg bg-white/70 px-3 py-2 text-xs leading-relaxed text-gray-600 shadow-sm">
          "Your order is now marked for priority delivery and should arrive within 24 hours. We've also credited
          your account for the delay."
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-400">
              <Percent className="h-4 w-4 text-white" />
            </div>
            <h4 className="text-sm font-semibold text-gray-900">Confidence Score</h4>
          </div>
          <span className="text-sm font-bold text-gray-900">{confidence}%</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-700"
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gray-700 to-gray-600">
            <ArrowUpCircle className="h-4 w-4 text-white" />
          </div>
          <h4 className="text-sm font-semibold text-gray-900">Escalation Recommendation</h4>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-gray-500">
          Not required — issue is on track for resolution within SLA following logistics escalation.
        </p>
      </div>
    </div>
  );
}

/* ---------------------------- Action Buttons (with confirmation states) ---------------------------- */

function ConfirmableActionButton({ icon: Icon, label, style, confirmColor, doneLabel, onConfirm }) {
  const [pendingConfirm, setPendingConfirm] = useState(false);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <button
        disabled
        className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-600 shadow-sm"
      >
        <Check className="h-4 w-4" /> {doneLabel || `${label} ✓`}
      </button>
    );
  }

  if (pendingConfirm) {
    return (
      <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
        <span className="pl-2 pr-1 text-xs font-medium text-gray-500">Confirm?</span>
        <button
          onClick={() => {
            setPendingConfirm(false);
            setDone(true);
            onConfirm && onConfirm();
            setTimeout(() => setDone(false), 2500);
          }}
          className={`flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold text-white transition-colors ${confirmColor}`}
        >
          <Check className="h-3.5 w-3.5" /> Yes
        </button>
        <button
          onClick={() => setPendingConfirm(false)}
          className="flex items-center gap-1 rounded-md border border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-gray-500 transition-colors hover:bg-gray-50"
        >
          <X className="h-3.5 w-3.5" /> Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setPendingConfirm(true)}
      className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 ${style}`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function ActionButtons() {
  const actions = [
    {
      icon: UserPlus,
      label: "Assign Ticket",
      style: "border border-gray-200 text-gray-700 hover:border-indigo-200 hover:text-indigo-600",
      confirmColor: "bg-indigo-600 hover:bg-indigo-700",
      doneLabel: "Assigned ✓",
    },
    {
      icon: RefreshCcw,
      label: "Change Status",
      style: "border border-gray-200 text-gray-700 hover:border-cyan-200 hover:text-cyan-600",
      confirmColor: "bg-cyan-500 hover:bg-cyan-600",
      doneLabel: "Status Updated ✓",
    },
    {
      icon: AlertTriangle,
      label: "Escalate to Senior Agent",
      style: "border border-amber-200 bg-amber-50 text-amber-600 hover:bg-amber-100",
      confirmColor: "bg-amber-500 hover:bg-amber-600",
      doneLabel: "Escalated ✓",
    },
    {
      icon: CheckCircle2,
      label: "Mark as Resolved",
      style: "border border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
      confirmColor: "bg-emerald-500 hover:bg-emerald-600",
      doneLabel: "Resolved ✓",
    },
    {
      icon: XCircle,
      label: "Close Ticket",
      style: "border border-red-200 bg-red-50 text-red-500 hover:bg-red-100",
      confirmColor: "bg-red-500 hover:bg-red-600",
      doneLabel: "Closed ✓",
    },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      {actions.map((a) => (
        <ConfirmableActionButton key={a.label} {...a} />
      ))}
    </div>
  );
}

/* ---------------------------- Main Component ---------------------------- */

export default function TicketDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState(CONVERSATION);
  const [reply, setReply] = useState("");
  const [showTemplates, setShowTemplates] = useState(false);
  const [generating, setGenerating] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const nowTime = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  const handleSend = () => {
    const trimmed = reply.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "agent", name: "Riya Sharma", text: trimmed, time: nowTime() },
    ]);
    setReply("");
  };

  const handleGenerateAIReply = () => {
    setGenerating(true);
    setTimeout(() => {
      setReply(
        "Your order is now marked for priority delivery and should arrive within 24 hours. We've also credited your account for the delay."
      );
      setGenerating(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 text-gray-900">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <TopNav onBackClick={() => navigate(-1)} />

      <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        <TicketInfoCard ticketId={id} />

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Conversation */}
          <div className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
              <h3 className="text-sm font-semibold text-gray-900">Conversation History</h3>
              <span className="text-xs text-gray-400">{messages.length} messages</span>
            </div>

            <div ref={scrollRef} className="flex h-[480px] flex-col gap-4 overflow-y-auto px-5 py-5">
              {messages.map((m) => (
                <MessageBubble key={m.id} message={m} />
              ))}
            </div>

            {/* Reply box */}
            <div className="border-t border-gray-200 bg-white/95 p-4 backdrop-blur-md">
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                rows={3}
                placeholder="Write your reply..."
                className="w-full resize-none rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleGenerateAIReply}
                    disabled={generating}
                    className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-100 disabled:opacity-60"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    {generating ? "Generating..." : "Generate AI Reply"}
                  </button>
                  <button className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition-colors hover:border-indigo-200 hover:text-indigo-600">
                    <Paperclip className="h-3.5 w-3.5" /> Attach File
                  </button>
                  <div className="relative">
                    <button
                      onClick={() => setShowTemplates(!showTemplates)}
                      className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition-colors hover:border-indigo-200 hover:text-indigo-600"
                    >
                      <LayoutTemplate className="h-3.5 w-3.5" /> Use Reply Template
                    </button>
                    {showTemplates && (
                      <div className="absolute bottom-full z-10 mb-2 w-72 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                        {TEMPLATES.map((t) => (
                          <button
                            key={t}
                            onClick={() => {
                              setReply(t);
                              setShowTemplates(false);
                            }}
                            className="w-full rounded-lg px-3 py-2 text-left text-xs text-gray-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <button
                  onClick={handleSend}
                  className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition-transform hover:scale-[1.03]"
                >
                  <Send className="h-4 w-4" /> Send Reply
                </button>
              </div>
            </div>
          </div>

          {/* AI Analysis Panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <AIAnalysisPanel />
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">Ticket Actions</p>
          <ActionButtons />
        </div>

        {/* Footer */}
        <footer className="mt-8 border-t border-gray-200 pt-6 pb-4 text-center">
          <p className="text-sm font-bold text-gray-900">SupportSense AI</p>
          <p className="mt-1 text-xs text-gray-500">An AI Product by KRITIVA – AI Product Studio</p>
          <p className="mt-2 text-xs text-gray-400">© 2026 KRITIVA. All Rights Reserved.</p>
        </footer>
      </main>
    </div>
  );
}