import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom"; // IMPORTED
import {
  Sparkles,
  LayoutDashboard,
  Ticket as TicketIcon,
  BarChart3,
  BookOpen,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  Inbox,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  UserPlus,
  Check,
  Sparkles as AiSparkle,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";

/* ---------------------------- Mock Data ---------------------------- */

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "tickets", label: "Tickets", icon: TicketIcon },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "knowledge", label: "Knowledge Base", icon: BookOpen },
  { key: "team", label: "Team", icon: Users },
  { key: "settings", label: "Settings", icon: Settings },
];

const AGENTS = ["Riya Sharma", "Alex Chen", "Maria Gomez", "Tom Becker", "Priya Nair"];

const TICKETS = [
  { id: "TCK-1042", customer: "Ethan Brooks", issue: "Order hasn't arrived after 10 days", category: "General", priority: "High", status: "Open", agent: "Riya Sharma", created: "Jul 12, 2026", updated: "2h ago" },
  { id: "TCK-1041", customer: "Sophia Lee", issue: "Refund not processed for return", category: "Billing", priority: "Critical", status: "In Progress", agent: "Alex Chen", created: "Jul 12, 2026", updated: "35m ago" },
  { id: "TCK-1040", customer: "Daniel Kim", issue: "Cannot reset account password", category: "Account", priority: "Medium", status: "Resolved", agent: "Maria Gomez", created: "Jul 11, 2026", updated: "1d ago" },
  { id: "TCK-1039", customer: "Olivia Turner", issue: "Payment failed at checkout", category: "Billing", priority: "High", status: "Pending", agent: "Tom Becker", created: "Jul 11, 2026", updated: "4h ago" },
  { id: "TCK-1038", customer: "Liam Walker", issue: "App crashes on login screen", category: "Technical", priority: "Critical", status: "In Progress", agent: "Priya Nair", created: "Jul 10, 2026", updated: "6h ago" },
  { id: "TCK-1037", customer: "Ava Martinez", issue: "Requesting invoice for last month", category: "Billing", priority: "Low", status: "Resolved", agent: "Riya Sharma", created: "Jul 10, 2026", updated: "2d ago" },
  { id: "TCK-1036", customer: "Noah Davis", issue: "Wants to speak with a human agent", category: "General", priority: "Medium", status: "Open", agent: "Alex Chen", created: "Jul 9, 2026", updated: "1d ago" },
  { id: "TCK-1035", customer: "Isabella Clark", issue: "Two-factor authentication not working", category: "Technical", priority: "High", status: "Pending", agent: "Maria Gomez", created: "Jul 9, 2026", updated: "3h ago" },
  { id: "TCK-1034", customer: "Mason Rodriguez", issue: "Subscription upgrade not reflected", category: "Account", priority: "Medium", status: "Resolved", agent: "Tom Becker", created: "Jul 8, 2026", updated: "3d ago" },
  { id: "TCK-1033", customer: "Mia Anderson", issue: "Duplicate charge on card", category: "Billing", priority: "Critical", status: "Open", agent: "Priya Nair", created: "Jul 8, 2026", updated: "5h ago" },
];

const ACTIVITY = [
  { icon: CheckCircle2, text: "Riya Sharma resolved TCK-1030", time: "12m ago", tone: "emerald" },
  { icon: AlertTriangle, text: "TCK-1033 flagged as Critical priority", time: "38m ago", tone: "red" },
  { icon: UserPlus, text: "TCK-1041 assigned to Alex Chen", time: "1h ago", tone: "indigo" },
  { icon: AiSparkle, text: "AI suggested a reply for TCK-1038", time: "2h ago", tone: "cyan" },
];

const AI_RECOMMENDATIONS = [
  "3 tickets are trending toward escalation \u2014 review Critical priority queue first.",
  "Average response time improved 12% this week using AI-drafted replies.",
  "Billing issues account for 40% of open tickets \u2014 consider a macro reply template.",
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
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[priority]}`}>
      {priority}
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
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} />
      {status}
    </span>
  );
}

function Select({ value, onChange, options, placeholder }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-indigo-200 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
    </div>
  );
}

/* ---------------------------- Sidebar ---------------------------- */

function Sidebar({ collapsed, setCollapsed, active, setActive }) {
  const navigate = useNavigate(); // ADDED FOR ROUTING

  return (
    <aside
      className={`sticky top-0 z-40 flex h-screen shrink-0 flex-col overflow-hidden border-r border-gray-200 bg-white transition-[width] duration-300 ease-in-out ${
        collapsed ? "w-[72px]" : "w-[280px]"
      }`}
    >
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-md shadow-indigo-100">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-gray-900">SupportSense AI</p>
              <p className="truncate text-[10px] text-gray-500">An AI Product by KRITIVA</p>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                collapsed ? "justify-center" : ""
              } ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-sm"
                  : "text-gray-500 hover:bg-gray-50 hover:text-indigo-600"
              }`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className={`h-5 w-5 shrink-0 ${isActive ? "text-white" : "text-gray-400 group-hover:text-indigo-600"}`} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-gray-200 px-3 py-4">
        <button
          onClick={() => navigate("/")}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:bg-red-50 hover:text-red-500 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 py-2 text-xs font-semibold text-gray-500 transition-colors hover:border-indigo-200 hover:text-indigo-600"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}

/* ---------------------------- Header ---------------------------- */

function Header() {
  return (
    <header className="sticky top-0 z-30 w-full max-w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Employee Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome back, Riya \u2014 here's what's happening today.</p>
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

/* ---------------------------- Stat Card ---------------------------- */

function StatCard({ icon: Icon, label, value, trend, trendUp, accent }) {
  const accentMap = {
    indigo: "from-indigo-600 to-indigo-500",
    cyan: "from-cyan-500 to-cyan-400",
    emerald: "from-emerald-500 to-emerald-400",
    amber: "from-amber-500 to-amber-400",
  };
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accentMap[accent]}`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <span
          className={`flex items-center gap-0.5 text-xs font-semibold ${trendUp ? "text-emerald-600" : "text-red-500"}`}
        >
          {trendUp ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
          {trend}
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
      <p className="mt-1 text-xs font-medium text-gray-500">{label}</p>
    </div>
  );
}

/* ---------------------------- Main Component ---------------------------- */

export default function EmployeeDashboard() {
  const navigate = useNavigate(); // ADDED FOR TICKET VIEW ROUTING
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("dashboard");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [agentFilter, setAgentFilter] = useState("");
  const [sortBy, setSortBy] = useState("Newest");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const priorityRank = { Critical: 4, High: 3, Medium: 2, Low: 1 };

  const filteredTickets = useMemo(() => {
    let result = TICKETS.filter((t) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q || t.id.toLowerCase().includes(q) || t.customer.toLowerCase().includes(q) || t.issue.toLowerCase().includes(q);
      const matchesStatus = !statusFilter || t.status === statusFilter;
      const matchesPriority = !priorityFilter || t.priority === priorityFilter;
      const matchesCategory = !categoryFilter || t.category === categoryFilter;
      const matchesAgent = !agentFilter || t.agent === agentFilter;
      return matchesSearch && matchesStatus && matchesPriority && matchesCategory && matchesAgent;
    });

    if (sortBy === "Highest Priority") {
      result = [...result].sort((a, b) => priorityRank[b.priority] - priorityRank[a.priority]);
    } else if (sortBy === "Oldest") {
      result = [...result].reverse();
    } else if (sortBy === "Recently Updated") {
      result = [...result];
    }
    return result;
  }, [search, statusFilter, priorityFilter, categoryFilter, agentFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / pageSize));
  const paginatedTickets = filteredTickets.slice((page - 1) * pageSize, page * pageSize);

  const stats = [
    { icon: Inbox, label: "Total Tickets", value: "1,284", trend: "8.2%", trendUp: true, accent: "indigo" },
    { icon: TicketIcon, label: "Open Tickets", value: "142", trend: "3.1%", trendUp: false, accent: "amber" },
    { icon: CheckCircle2, label: "Resolved Today", value: "56", trend: "12.4%", trendUp: true, accent: "emerald" },
    { icon: Clock, label: "Avg. Response Time", value: "4m 32s", trend: "6.7%", trendUp: true, accent: "cyan" },
  ];

  return (
    <div className="flex min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 text-gray-900">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} active={active} setActive={setActive} />

      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        <Header />

        <main className="min-w-0 max-w-full px-4 py-6 sm:px-6 lg:px-8">
          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>

          {/* Search + Filters */}
          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 lg:max-w-sm">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  type="text"
                  placeholder="Search by Ticket ID, customer, or issue..."
                  className="w-full rounded-lg border border-gray-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Select value={statusFilter} onChange={(v) => { setStatusFilter(v); setPage(1); }} placeholder="Status" options={["Open", "Pending", "Resolved", "In Progress"]} />
                <Select value={priorityFilter} onChange={(v) => { setPriorityFilter(v); setPage(1); }} placeholder="Priority" options={["Low", "Medium", "High", "Critical"]} />
                <Select value={categoryFilter} onChange={(v) => { setCategoryFilter(v); setPage(1); }} placeholder="Category" options={["Billing", "Technical", "Account", "General"]} />
                <Select value={agentFilter} onChange={(v) => { setAgentFilter(v); setPage(1); }} placeholder="Assigned Agent" options={AGENTS} />
                <Select value={sortBy} onChange={setSortBy} placeholder="Sort By" options={["Newest", "Oldest", "Highest Priority", "Recently Updated"]} />
              </div>
            </div>
          </div>

          {/* Ticket list + activity */}
          <div className="mt-6 grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-4">
            {/* Ticket table */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm xl:col-span-3">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-gray-400">
                      <th className="px-4 py-3">Ticket</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Priority</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Agent</th>
                      <th className="px-4 py-3">Updated</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedTickets.map((t) => (
                      <tr
                        key={t.id}
                        className="cursor-pointer border-b border-gray-100 transition-colors last:border-b-0 hover:bg-indigo-50/40"
                      >
                        <td className="px-4 py-3">
                          <p className="font-semibold text-gray-900">{t.id}</p>
                          <p className="max-w-[14rem] truncate text-xs text-gray-500">{t.issue}</p>
                        </td>
                        <td className="px-4 py-3 text-gray-700">{t.customer}</td>
                        <td className="px-4 py-3 text-gray-500">{t.category}</td>
                        <td className="px-4 py-3">
                          <PriorityBadge priority={t.priority} />
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={t.status} />
                        </td>
                        <td className="px-4 py-3 text-gray-500">{t.agent}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-xs text-gray-400">{t.updated}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/ticket/${t.id}`);
                              }}
                              className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                              title="View"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={(e) => e.stopPropagation()}
                              className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-cyan-50 hover:text-cyan-600"
                              title="Assign"
                            >
                              <UserPlus className="h-4 w-4" />
                            </button>
                            <button
                              onClick={(e) => e.stopPropagation()}
                              className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-emerald-50 hover:text-emerald-600"
                              title="Resolve"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {paginatedTickets.length === 0 && (
                      <tr>
                        <td colSpan={8} className="px-4 py-10 text-center text-sm text-gray-400">
                          No tickets match your filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3">
                <p className="text-xs text-gray-400">
                  Showing {paginatedTickets.length === 0 ? 0 : (page - 1) * pageSize + 1}-
                  {Math.min(page * pageSize, filteredTickets.length)} of {filteredTickets.length} tickets
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition-colors hover:border-indigo-200 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`h-7 w-7 rounded-lg text-xs font-semibold transition-colors ${
                        page === i + 1 ? "bg-gradient-to-br from-indigo-600 to-cyan-500 text-white" : "text-gray-500 hover:bg-gray-100"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="rounded-lg border border-gray-200 p-1.5 text-gray-500 transition-colors hover:border-indigo-200 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Activity / Quick Insights */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-900">Recent Activity</h3>
                <div className="mt-4 space-y-4">
                  {ACTIVITY.map((a, i) => {
                    const toneMap = {
                      emerald: "bg-emerald-50 text-emerald-600",
                      red: "bg-red-50 text-red-500",
                      indigo: "bg-indigo-50 text-indigo-600",
                      cyan: "bg-cyan-50 text-cyan-600",
                    };
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${toneMap[a.tone]}`}>
                          <a.icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium leading-snug text-gray-700">{a.text}</p>
                          <p className="mt-0.5 text-[11px] text-gray-400">{a.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-cyan-50 p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <AiSparkle className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-sm font-semibold text-gray-900">AI Recommendations</h3>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {AI_RECOMMENDATIONS.map((r, i) => (
                    <li key={i} className="rounded-lg bg-white/70 px-3 py-2 text-xs leading-relaxed text-gray-600 shadow-sm">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-8 border-t border-gray-200 pt-6 pb-4 text-center">
            <p className="text-sm font-bold text-gray-900">SupportSense AI</p>
            <p className="mt-1 text-xs text-gray-500">An AI Product by KRITIVA \u2013 AI Product Studio</p>
            <p className="mt-2 text-xs text-gray-400">\u00A9 2026 KRITIVA. All Rights Reserved.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}