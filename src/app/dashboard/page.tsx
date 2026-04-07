import Link from "next/link";

const templates = [
  {
    id: "1",
    name: "Brand Identity Project",
    status: "received",
    client: "Oakwood Coffee Co.",
    updatedAt: "Today, 2:14 PM",
    token: "abc123",
  },
  {
    id: "2",
    name: "Website Redesign",
    status: "sent",
    client: "Meridian Law Group",
    updatedAt: "Yesterday, 9:30 AM",
    token: "def456",
  },
  {
    id: "3",
    name: "Social Media Campaign",
    status: "draft",
    client: "—",
    updatedAt: "3 days ago",
    token: "ghi789",
  },
  {
    id: "4",
    name: "Product Launch Materials",
    status: "received",
    client: "Luminary Tech",
    updatedAt: "Apr 3, 2026",
    token: "jkl012",
  },
  {
    id: "5",
    name: "Annual Report Design",
    status: "sent",
    client: "Westfield Foundation",
    updatedAt: "Apr 1, 2026",
    token: "mno345",
  },
];

const statusStyles: Record<string, string> = {
  draft: "bg-gray-100 text-gray-600",
  sent: "bg-blue-100 text-blue-700",
  received: "bg-emerald-100 text-emerald-700",
};

const statusLabels: Record<string, string> = {
  draft: "Draft",
  sent: "Sent",
  received: "Received",
};

export default function DashboardPage() {
  const stats = [
    { label: "Briefs Sent", value: "24", change: "+3 this week" },
    { label: "Completed", value: "18", change: "75% completion rate" },
    { label: "Pending", value: "6", change: "Awaiting response" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Topbar */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tight">
            Brief<span className="text-amber-500">Kit</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white text-sm font-semibold">
              K
            </div>
            <span className="text-sm text-gray-700 hidden sm:block">
              Kevin @ Welike Inc.
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Brief Templates</h1>
            <p className="text-gray-500 text-sm mt-1">
              Create, send, and track your creative briefs
            </p>
          </div>
          <Link
            href="/dashboard/templates/new"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm"
          >
            <span>+</span> New Template
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm"
            >
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {s.value}
              </div>
              <div className="text-sm font-medium text-gray-700">{s.label}</div>
              <div className="text-xs text-gray-400 mt-1">{s.change}</div>
            </div>
          ))}
        </div>

        {/* Templates list */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">All Templates</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {templates.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/50 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 font-bold text-sm flex-shrink-0">
                    {t.name[0]}
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-gray-900 truncate">
                      {t.name}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {t.client !== "—" ? `Client: ${t.client}` : "No client assigned"} · {t.updatedAt}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[t.status]}`}
                  >
                    {statusLabels[t.status]}
                  </span>
                  <div className="flex gap-2">
                    {t.status !== "draft" && (
                      <Link
                        href={`/brief/${t.token}`}
                        className="text-xs text-gray-500 hover:text-gray-900 border border-gray-200 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        View
                      </Link>
                    )}
                    <button className="text-xs text-amber-600 hover:text-amber-700 border border-amber-200 px-3 py-1.5 rounded-lg transition-colors">
                      Share
                    </button>
                    <button className="text-xs text-gray-500 hover:text-gray-900 border border-gray-200 px-3 py-1.5 rounded-lg transition-colors">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick start */}
        <div className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-gray-900">
                Upgrade to Agency — $29/mo
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Unlimited templates, team members, white-label briefs, and
                priority support.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm whitespace-nowrap"
            >
              See plans
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
