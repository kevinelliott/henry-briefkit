import Link from "next/link";

const features = [
  {
    category: "Template Builder",
    icon: "📋",
    items: [
      {
        title: "Drag-and-drop question builder",
        desc: "Add text fields, multiple choice, file uploads, and more. Rearrange questions in any order. Build a template once — use it for every project.",
      },
      {
        title: "4 question types",
        desc: "Short text, long text, multiple choice, and file upload. Each type is optimized for how clients actually input information.",
      },
      {
        title: "Required vs optional questions",
        desc: "Mark critical questions as required so clients can't skip what you need to start work.",
      },
      {
        title: "Custom client-facing titles",
        desc: "The internal name (\"Brand Identity — Q2\") is separate from what clients see (\"Tell us about your brand\").",
      },
    ],
  },
  {
    category: "Client Experience",
    icon: "📱",
    items: [
      {
        title: "One-question-at-a-time interface",
        desc: "Clients see one question at a time — no wall of text, no overwhelm. Completion rates are dramatically higher than traditional forms.",
      },
      {
        title: "Mobile-first design",
        desc: "Most clients fill briefs out on their phones. BriefKit's client forms are built for thumbs-first, small-screen filling.",
      },
      {
        title: "No login required",
        desc: "Clients access their brief via a unique link. No account, no password, no friction between you and a completed brief.",
      },
      {
        title: "Progress indicator",
        desc: "Clients see exactly how far along they are. A clear finish line keeps them moving through the form.",
      },
    ],
  },
  {
    category: "Agency Dashboard",
    icon: "📊",
    items: [
      {
        title: "Brief status tracking",
        desc: "See every brief at a glance — Draft, Sent, or Received. Know exactly which clients have responded and which need a nudge.",
      },
      {
        title: "Stats overview",
        desc: "Track briefs sent, completion rate, and pending responses from your dashboard home.",
      },
      {
        title: "Shareable brief links",
        desc: "Generate a unique /brief/[token] link for each client. Paste it anywhere — email, Slack, Notion, invoices.",
      },
      {
        title: "Organized by template",
        desc: "All responses organized by template type. Brand projects separate from website redesigns, separate from campaigns.",
      },
    ],
  },
  {
    category: "Agency Plan Extras",
    icon: "⭐",
    items: [
      {
        title: "White-label client forms",
        desc: "Remove all BriefKit branding from client-facing forms. Your brand, your experience.",
      },
      {
        title: "Custom domain",
        desc: "Host briefs on your own domain: briefs.youragency.com. Looks professional, builds trust with clients.",
      },
      {
        title: "Team members",
        desc: "Add up to 10 team members. ADs, project managers, and designers can all access briefs and templates.",
      },
      {
        title: "Priority support",
        desc: "Get direct access to the BriefKit team. We respond within 4 business hours.",
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tight">
            Brief<span className="text-amber-500">Kit</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-sm font-medium text-gray-900">
              Features
            </Link>
            <Link href="/pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Pricing
            </Link>
            <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Dashboard
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900 hidden sm:block">
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 px-4 sm:px-6 text-center bg-gradient-to-b from-amber-50/50 to-white">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
          Everything you need to run
          <br />
          <span className="text-amber-500">tighter creative projects</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-xl mx-auto">
          From brief template to completed client response — BriefKit handles
          the whole process.
        </p>
      </section>

      {/* Features grid */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-16">
          {features.map((section) => (
            <div key={section.category}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{section.icon}</span>
                <h2 className="text-2xl font-bold text-gray-900">
                  {section.category}
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {section.items.map((item) => (
                  <div
                    key={item.title}
                    className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Demo CTA */}
      <section className="py-16 px-4 sm:px-6 bg-gray-900">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">See it in action</h2>
          <p className="text-gray-400 mb-8">
            Try filling out a sample client brief — it takes 2 minutes and
            shows you exactly what your clients experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/brief/demo-abc123"
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              Try a sample brief →
            </Link>
            <Link
              href="/dashboard"
              className="border border-gray-600 hover:border-gray-400 text-gray-300 font-medium px-8 py-4 rounded-xl transition-colors"
            >
              View dashboard demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="font-bold text-lg">
            Brief<span className="text-amber-500">Kit</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/features" className="hover:text-gray-900 transition-colors">Features</Link>
            <Link href="/pricing" className="hover:text-gray-900 transition-colors">Pricing</Link>
            <Link href="/dashboard" className="hover:text-gray-900 transition-colors">Dashboard</Link>
          </div>
          <p className="text-sm text-gray-400">© 2026 BriefKit</p>
        </div>
      </footer>
    </div>
  );
}
