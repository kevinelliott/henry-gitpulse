import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-sm font-bold">GP</div>
            <span className="font-semibold text-lg">GitPulse</span>
          </Link>
          <Link href="/auth" className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg transition-colors">
            Get started
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Simple, honest pricing</h1>
          <p className="text-gray-400 text-xl">One plan. One price. Your whole team.</p>
        </div>

        {/* Main pricing card */}
        <div className="max-w-md mx-auto mb-16">
          <div className="bg-gray-900 border-2 border-indigo-500 rounded-2xl p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-medium px-4 py-1 rounded-full">
              Most popular
            </div>
            <div className="text-center mb-8">
              <div className="text-6xl font-bold mb-2">$19</div>
              <div className="text-gray-400">per month · per team</div>
            </div>
            <ul className="space-y-4 mb-8">
              {[
                "✓ Weekly digest every Monday morning",
                "✓ Full dashboard with history",
                "✓ Per-developer PR & commit breakdown",
                "✓ Stuck PR detection (3+ days)",
                "✓ Issues opened vs. closed",
                "✓ Week-over-week trend data",
                "✓ Up to 20 repos",
                "✓ Unlimited team members",
                "✓ Email digest + web dashboard",
                "✓ CSV export for perf reviews",
                "✓ 14-day free trial",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-gray-300">
                  <span className="text-green-400">{f.split(" ")[0]}</span>
                  <span>{f.split(" ").slice(1).join(" ")}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/auth"
              className="block w-full bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-medium py-4 rounded-xl text-center transition-colors"
            >
              Start free trial →
            </Link>
            <p className="text-gray-600 text-sm text-center mt-3">No credit card required. Cancel anytime.</p>
          </div>
        </div>

        {/* Comparison */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">How we compare</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left px-6 py-4 text-gray-400 font-medium">Tool</th>
                  <th className="text-right px-6 py-4 text-gray-400 font-medium">Price</th>
                  <th className="text-right px-6 py-4 text-gray-400 font-medium">Works with GitHub</th>
                  <th className="text-right px-6 py-4 text-gray-400 font-medium">Per-dev breakdown</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { tool: "GitPulse", price: "$19/team/mo", github: "✓", dev: "✓", highlight: true },
                  { tool: "GitHub Insights", price: "$252/seat/yr", github: "✓", dev: "Partial", highlight: false },
                  { tool: "Linear Analytics", price: "$8/seat/mo", github: "Requires Linear", dev: "✓", highlight: false },
                  { tool: "Jellyfish", price: "$50+/seat/mo", github: "✓", dev: "✓", highlight: false },
                  { tool: "Spreadsheet", price: "Free (your time)", github: "Manual", dev: "Manual", highlight: false },
                ].map((row) => (
                  <tr
                    key={row.tool}
                    className={`border-b border-gray-800/50 ${row.highlight ? "bg-indigo-950/20" : ""}`}
                  >
                    <td className="px-6 py-4 font-medium flex items-center gap-2">
                      {row.highlight && <span className="text-indigo-400">→</span>}
                      {row.tool}
                    </td>
                    <td className={`text-right px-6 py-4 ${row.highlight ? "text-indigo-400 font-bold" : "text-gray-400"}`}>
                      {row.price}
                    </td>
                    <td className={`text-right px-6 py-4 ${row.github === "✓" ? "text-green-400" : "text-yellow-400"}`}>
                      {row.github}
                    </td>
                    <td className={`text-right px-6 py-4 ${row.dev === "✓" ? "text-green-400" : "text-gray-500"}`}>
                      {row.dev}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently asked questions</h2>
          <div className="space-y-6">
            {[
              {
                q: "What counts as a \"team\"?",
                a: "One team = one GitHub organization (or one set of repos you track). You can have multiple repos within a team. Unlimited team members — no per-seat pricing.",
              },
              {
                q: "How do you connect to GitHub?",
                a: "You install a GitHub App on your org with read-only access to the repos you choose. We never write to your repos or have access to your code itself — only metadata like PR titles, merge times, and commit counts.",
              },
              {
                q: "When does the digest get sent?",
                a: "Every Monday morning at 7am in your timezone. The digest covers the previous Monday–Sunday. You can also view it anytime in the dashboard.",
              },
              {
                q: "Can I try it before paying?",
                a: "Yes — 14 days free, no credit card required. You'll get 2 full digests before we ask for payment.",
              },
              {
                q: "What if I have more than 20 repos?",
                a: "Contact us. We'll work something out — this is a guideline, not a hard wall.",
              },
              {
                q: "Is there an annual plan?",
                a: "Coming soon. For now, it's month-to-month at $19. Cancel anytime.",
              },
            ].map((faq) => (
              <div key={faq.q} className="border-b border-gray-800 pb-6">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
