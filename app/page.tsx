import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-sm font-bold">
              GP
            </div>
            <span className="font-semibold text-lg">GitPulse</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-gray-400 hover:text-white text-sm transition-colors">
              Pricing
            </Link>
            <Link href="/digest/demo" className="text-gray-400 hover:text-white text-sm transition-colors">
              Demo
            </Link>
            <Link
              href="/auth"
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-24 pb-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-950 border border-indigo-800 text-indigo-300 text-sm px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
            $19/mo flat · Unlimited team members
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
            Your team's week in GitHub,{" "}
            <span className="text-indigo-400">delivered every Monday</span>
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            Who merged what, how long PRs sat in review, which ones are stuck,
            and how many commits each engineer shipped. Everything you need for
            1:1s — without spending an hour in GitHub.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth"
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-medium px-8 py-4 rounded-xl transition-colors w-full sm:w-auto"
            >
              Start free trial →
            </Link>
            <Link
              href="/digest/demo"
              className="border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white text-lg px-8 py-4 rounded-xl transition-colors w-full sm:w-auto"
            >
              See a sample digest
            </Link>
          </div>

          <p className="text-gray-600 text-sm mt-5">
            14-day free trial · No credit card required · Cancel anytime
          </p>
        </div>
      </section>

      {/* Social proof */}
      <section className="px-6 py-8 border-y border-gray-800 bg-gray-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 text-sm mb-4">Trusted by engineering managers at fast-moving startups</p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-600 font-medium">
            <span>Acme Corp</span>
            <span>•</span>
            <span>DevLoop</span>
            <span>•</span>
            <span>Stackr</span>
            <span>•</span>
            <span>Foundry</span>
            <span>•</span>
            <span>Netcraft</span>
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Monday morning used to mean 45 minutes in GitHub
              </h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                As an engineering manager, you need to know what happened last
                week before standups, 1:1s, and status updates. That means
                manually digging through PRs, commit logs, and open issues.
              </p>
              <p className="text-gray-400 leading-relaxed">
                GitHub Insights requires Enterprise ($252/seat/yr). Linear
                Analytics requires Linear. Nothing else is built for small teams
                at a price that makes sense.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <div className="space-y-4">
                {[
                  { label: "Time spent reviewing PRs manually", before: "45 min", after: "0 min" },
                  { label: "Stuck PRs you notice before it's too late", before: "Sometimes", after: "Always" },
                  { label: "1:1 prep time", before: "30 min", after: "5 min" },
                  { label: "Monthly cost per team", before: "$252+/seat", after: "$19 flat" },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="text-gray-400 text-sm">{row.label}</p>
                    </div>
                    <div className="flex gap-3 text-sm font-medium">
                      <span className="text-red-400 line-through">{row.before}</span>
                      <span className="text-green-400">{row.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-24 bg-gray-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How it works</h2>
            <p className="text-gray-400 text-lg">Up and running in under 5 minutes</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Connect your repos",
                desc: "Install the GitPulse GitHub App on your org. Pick which repos to track. Done.",
                icon: "🔗",
              },
              {
                step: "2",
                title: "We crunch the data",
                desc: "Every Sunday night, GitPulse pulls PR data, commit history, and issue activity for the past 7 days.",
                icon: "⚙️",
              },
              {
                step: "3",
                title: "Read it Monday morning",
                desc: "Get an email digest and a dashboard view with per-dev breakdowns, cycle times, and stuck PR alerts.",
                icon: "📬",
              },
            ].map((item) => (
              <div key={item.step} className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
                <div className="text-3xl mb-4">{item.icon}</div>
                <div className="text-indigo-400 text-sm font-medium mb-2">Step {item.step}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything in your digest</h2>
            <p className="text-gray-400 text-lg">Designed for engineering managers, not executives</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "🔀",
                title: "PRs merged & cycle time",
                desc: "See every PR merged last week, with time from open to merge per developer.",
              },
              {
                icon: "🚧",
                title: "Stuck PRs (3+ days in review)",
                desc: "Automatic alert for any PR sitting in review longer than 3 days — so you can unblock it before it's a week.",
              },
              {
                icon: "📊",
                title: "Per-developer breakdown",
                desc: "PRs merged, commits pushed, avg cycle time — for every engineer on your team.",
              },
              {
                icon: "🐛",
                title: "Issues opened vs. closed",
                desc: "Track whether your team is keeping up with the issue backlog or falling behind.",
              },
              {
                icon: "📈",
                title: "Week-over-week trends",
                desc: "See if velocity is up or down vs. the prior week at a glance.",
              },
              {
                icon: "📧",
                title: "Monday morning email",
                desc: "Delivered to your inbox before your first standup. No login required to read the summary.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
                <div className="text-2xl">{item.icon}</div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24 bg-gray-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What managers say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "My Monday 1:1s went from \"let me pull up GitHub\" to actually productive conversations. Worth every penny.",
                name: "Sarah K.",
                role: "Eng Manager, 8-person team",
              },
              {
                quote: "Caught a PR that had been stuck for 4 days that I had no idea about. Unblocked it in 10 minutes. That alone paid for the year.",
                name: "Marcus T.",
                role: "CTO, 12-person startup",
              },
              {
                quote: "I use the per-dev breakdown in every quarterly perf review. Way better than trying to remember what someone shipped 3 months ago.",
                name: "Priya M.",
                role: "VP Engineering, Series A",
              },
            ].map((t) => (
              <div key={t.name} className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <p className="text-gray-300 leading-relaxed mb-4">"{t.quote}"</p>
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="px-6 py-24">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">$19/month. Flat. No games.</h2>
          <p className="text-gray-400 text-lg mb-8">
            One price for your whole team — 3 engineers or 15. No per-seat
            nonsense. No annual commitment required.
          </p>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 mb-8">
            <div className="text-5xl font-bold mb-2">$19<span className="text-xl font-normal text-gray-400">/mo</span></div>
            <p className="text-gray-400 mb-6">Per team · Unlimited seats · Cancel anytime</p>
            <ul className="text-left space-y-3 mb-8">
              {[
                "Weekly digest email every Monday",
                "Dashboard with full history",
                "Per-developer breakdown",
                "Stuck PR alerts",
                "Up to 20 repos",
                "14-day free trial",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-gray-300">
                  <span className="text-green-400">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/auth"
              className="block w-full bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-medium py-4 rounded-xl text-center transition-colors"
            >
              Start free trial →
            </Link>
          </div>
          <p className="text-gray-600 text-sm">
            Compare: GitHub Insights = $252/seat/yr · Linear Analytics = $8/seat/mo · GitPulse = $19/team/mo
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-500 rounded flex items-center justify-center text-xs font-bold">
              GP
            </div>
            <span className="text-gray-400 text-sm">GitPulse</span>
          </div>
          <div className="flex gap-6 text-gray-600 text-sm">
            <Link href="/pricing" className="hover:text-gray-400 transition-colors">Pricing</Link>
            <Link href="/digest/demo" className="hover:text-gray-400 transition-colors">Demo</Link>
            <Link href="/auth" className="hover:text-gray-400 transition-colors">Sign in</Link>
          </div>
          <p className="text-gray-700 text-sm">© 2026 GitPulse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
