import Link from "next/link";

const plans = [
  {
    name: "Solo",
    price: "$12",
    period: "/mo",
    tagline: "Perfect for freelancers",
    cta: "Start Free Trial",
    href: "/dashboard",
    highlight: false,
    features: [
      "5 brief templates",
      "10 briefs per month",
      "All question types",
      "Mobile-first client forms",
      "Email notifications",
      "14-day free trial",
    ],
    missing: [
      "Team members",
      "White-label forms",
      "Custom domain",
    ],
  },
  {
    name: "Agency",
    price: "$29",
    period: "/mo",
    tagline: "For growing agencies",
    cta: "Start Free Trial",
    href: "/dashboard",
    highlight: true,
    features: [
      "Unlimited templates",
      "Unlimited briefs",
      "All question types",
      "Mobile-first client forms",
      "Email notifications",
      "Team members (up to 10)",
      "White-label client forms",
      "Custom domain support",
      "Priority support",
      "14-day free trial",
    ],
    missing: [],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tight">
            Brief<span className="text-amber-500">Kit</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900">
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

      {/* Header */}
      <section className="py-16 px-4 sm:px-6 text-center bg-gradient-to-b from-amber-50/50 to-white">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
          Simple, honest pricing
        </h1>
        <p className="text-xl text-gray-500 max-w-lg mx-auto">
          Start free for 14 days. No credit card required. Cancel anytime.
        </p>
      </section>

      {/* Plans */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 relative ${
                  plan.highlight
                    ? "bg-gray-900 text-white shadow-2xl shadow-gray-900/20 ring-2 ring-amber-500"
                    : "bg-white border border-gray-200 shadow-sm"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <div
                    className={`text-sm font-semibold mb-1 ${plan.highlight ? "text-amber-400" : "text-amber-500"}`}
                  >
                    {plan.name}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-extrabold">{plan.price}</span>
                    <span
                      className={
                        plan.highlight ? "text-gray-400" : "text-gray-400"
                      }
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`text-sm mt-2 ${plan.highlight ? "text-gray-400" : "text-gray-500"}`}
                  >
                    {plan.tagline}
                  </p>
                </div>

                <Link
                  href={plan.href}
                  className={`block text-center font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors mb-6 ${
                    plan.highlight
                      ? "bg-amber-500 hover:bg-amber-600 text-white"
                      : "bg-gray-900 hover:bg-gray-800 text-white"
                  }`}
                >
                  {plan.cta}
                </Link>

                <div className="space-y-3">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          plan.highlight ? "bg-amber-500/20" : "bg-emerald-100"
                        }`}
                      >
                        <span
                          className={`text-xs ${plan.highlight ? "text-amber-400" : "text-emerald-600"}`}
                        >
                          ✓
                        </span>
                      </div>
                      <span
                        className={`text-sm ${plan.highlight ? "text-gray-300" : "text-gray-600"}`}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                  {plan.missing.map((f) => (
                    <div key={f} className="flex items-center gap-3 opacity-40">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-100">
                        <span className="text-xs text-gray-400">✕</span>
                      </div>
                      <span className="text-sm text-gray-500 line-through">
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-center mb-8">
              Common questions
            </h2>
            <div className="space-y-6 max-w-2xl mx-auto">
              {[
                {
                  q: "Do I need a credit card to start?",
                  a: "Nope. Start your 14-day free trial with just an email. We'll remind you before the trial ends.",
                },
                {
                  q: "What happens when clients fill out a brief?",
                  a: "You get an email notification. All answers are saved in your dashboard, organized by template. You can view, export, or share them with your team.",
                },
                {
                  q: "Do my clients need to create an account?",
                  a: "Never. Clients access briefs via a unique link. No login, no signup, no friction.",
                },
                {
                  q: "Can I white-label the brief forms?",
                  a: "Yes, on the Agency plan. Remove all BriefKit branding and use your own domain (e.g. briefs.youragency.com).",
                },
                {
                  q: "Can I cancel anytime?",
                  a: "Yes. No contracts, no cancellation fees. If you cancel, you keep access until the end of your billing period.",
                },
              ].map((item) => (
                <div key={item.q} className="border-b border-gray-100 pb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{item.q}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 bg-amber-500">
        <div className="max-w-xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-3">
            Start free. Upgrade when you&apos;re ready.
          </h2>
          <p className="text-amber-100 mb-6">
            14 days free, then $12/mo. No surprises.
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-white text-amber-600 font-semibold px-8 py-4 rounded-xl hover:bg-amber-50 transition-colors"
          >
            Start Free Trial
          </Link>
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
