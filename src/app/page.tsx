import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tight">
            Brief<span className="text-amber-500">Kit</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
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
      <section className="pt-20 pb-24 px-4 sm:px-6 bg-gradient-to-b from-amber-50/50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
            14-day free trial · No credit card required
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            Get better briefs.
            <br />
            <span className="text-amber-500">Ship better work.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop chasing clients for half-baked project info. BriefKit gives you
            structured brief templates your clients actually fill out — so you
            start every project with exactly what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-amber-500/25"
            >
              Start Free Trial
            </Link>
            <Link
              href="/brief/demo-abc123"
              className="border border-gray-200 hover:border-gray-300 text-gray-700 font-medium px-8 py-4 rounded-xl text-lg transition-colors"
            >
              See a client brief →
            </Link>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            Trusted by 400+ agencies and freelancers
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-4 sm:px-6 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Vague client briefs kill creative work
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            You start with excitement. Then reality hits — and the project
            balloons into something else entirely.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                pain: "3+ revision rounds",
                quote: '"We were thinking something more... blue?"',
                desc: "Without a clear brief, you guess. Clients react. Everyone wastes time.",
              },
              {
                pain: "Scope creep on every project",
                quote: '"Can you also add a social version? And a banner? And..."',
                desc: "Vague briefs leave the door open for endless additions.",
              },
              {
                pain: "Chasing clients via email",
                quote: '"Hey, just following up on the brief I sent two weeks ago..."',
                desc: "Scattered email threads and forgotten Slack messages delay kickoffs.",
              },
            ].map((item) => (
              <div
                key={item.pain}
                className="bg-gray-800 rounded-2xl p-6 text-left"
              >
                <div className="text-amber-500 font-semibold text-sm mb-3 uppercase tracking-wide">
                  {item.pain}
                </div>
                <p className="text-gray-300 italic mb-3 text-sm">
                  {item.quote}
                </p>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How BriefKit works
            </h2>
            <p className="text-gray-500 text-lg">
              Three steps from template to a complete, actionable brief.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Create your template",
                desc: "Build once. Use forever. Add your brand's questions — goals, audience, deliverables, deadlines. Mix text, multiple choice, and file upload fields.",
                icon: "📋",
              },
              {
                step: "02",
                title: "Share a magic link",
                desc: "BriefKit generates a unique /brief/[token] link. Paste it into an email, Notion, or Slack. No login required for your client.",
                icon: "🔗",
              },
              {
                step: "03",
                title: "Receive a complete brief",
                desc: "Clients fill it out on any device. You get a notification when it's done. Every answer, organized and ready for your team.",
                icon: "✅",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="text-amber-500 font-bold text-sm mb-2">
                  STEP {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-16 px-4 sm:px-6 bg-amber-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900">
              What agencies say about BriefKit
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "We used to spend 2-3 hours chasing briefs via email. Now clients fill them out before the kickoff call. Game changer.",
                author: "Sarah Chen",
                role: "Creative Director, Pixel & Co.",
                stars: 5,
              },
              {
                quote:
                  "The guided questions make clients actually think through what they want. Our first drafts now hit the mark 80% of the time.",
                author: "Marcus Webb",
                role: "Founder, Webb Studio",
                stars: 5,
              },
              {
                quote:
                  "I tried Content Snare and Dubsado. BriefKit is cleaner, faster, and the client experience is so much better.",
                author: "Priya Okafor",
                role: "Brand Designer, Independent",
                stars: 5,
              },
            ].map((t) => (
              <div
                key={t.author}
                className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100"
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="text-amber-400 text-sm">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <div className="font-semibold text-sm">{t.author}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitor comparison */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">
              Purpose-built for creative briefs
            </h2>
            <p className="text-gray-500">
              Generic form tools and bloated CRMs aren&apos;t designed for how
              agencies work.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-6 py-4 font-semibold text-gray-700">
                    Tool
                  </th>
                  <th className="text-left px-6 py-4 font-semibold text-gray-700">
                    Price/mo
                  </th>
                  <th className="text-left px-6 py-4 font-semibold text-gray-700">
                    Built for briefs?
                  </th>
                  <th className="text-left px-6 py-4 font-semibold text-gray-700">
                    Client UX
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    tool: "BriefKit",
                    price: "$12",
                    briefs: "✅ Yes",
                    ux: "⭐ Mobile-first",
                    highlight: true,
                  },
                  {
                    tool: "Content Snare",
                    price: "$29",
                    briefs: "Partial",
                    ux: "Desktop-focused",
                    highlight: false,
                  },
                  {
                    tool: "Dubsado",
                    price: "$20",
                    briefs: "❌ General CRM",
                    ux: "Complex",
                    highlight: false,
                  },
                  {
                    tool: "Google Forms",
                    price: "Free",
                    briefs: "❌ Generic",
                    ux: "Basic",
                    highlight: false,
                  },
                ].map((row) => (
                  <tr
                    key={row.tool}
                    className={`border-b border-gray-100 last:border-0 ${row.highlight ? "bg-amber-50" : ""}`}
                  >
                    <td className="px-6 py-4 font-medium">
                      {row.highlight ? (
                        <span className="flex items-center gap-2">
                          {row.tool}
                          <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full">
                            Best value
                          </span>
                        </span>
                      ) : (
                        row.tool
                      )}
                    </td>
                    <td
                      className={`px-6 py-4 ${row.highlight ? "font-bold text-amber-600" : "text-gray-500"}`}
                    >
                      {row.price}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{row.briefs}</td>
                    <td className="px-6 py-4 text-gray-600">{row.ux}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 bg-gray-900">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">
            Ready to stop chasing briefs?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Start your 14-day free trial. No credit card needed. Cancel anytime.
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold px-10 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-amber-500/30"
          >
            Start Free Trial — It&apos;s Free
          </Link>
          <p className="text-gray-600 text-sm mt-4">
            Then $12/mo. No contracts.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="font-bold text-lg">
            Brief<span className="text-amber-500">Kit</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/features" className="hover:text-gray-900 transition-colors">
              Features
            </Link>
            <Link href="/pricing" className="hover:text-gray-900 transition-colors">
              Pricing
            </Link>
            <Link href="/dashboard" className="hover:text-gray-900 transition-colors">
              Dashboard
            </Link>
          </div>
          <p className="text-sm text-gray-400">© 2026 BriefKit</p>
        </div>
      </footer>
    </div>
  );
}
