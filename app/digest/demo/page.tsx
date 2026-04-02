import Link from "next/link";

const WEEK = "Mar 24 – Mar 30, 2026";
const TEAM = "Stackr Engineering";

const summary = {
  prs_merged: 11,
  prs_stuck: 3,
  commits: 47,
  avg_cycle_hours: 14,
  issues_opened: 8,
  issues_closed: 12,
  contributors: 5,
};

const devStats = [
  {
    name: "Jordan Kim",
    avatar: "JK",
    color: "bg-violet-500",
    prs_merged: 3,
    commits: 14,
    avg_cycle_hours: 8,
    additions: 1240,
    deletions: 380,
    trend: "up",
  },
  {
    name: "Alex Chen",
    avatar: "AC",
    color: "bg-blue-500",
    prs_merged: 2,
    commits: 11,
    avg_cycle_hours: 11,
    additions: 890,
    deletions: 210,
    trend: "same",
  },
  {
    name: "Priya Nair",
    avatar: "PN",
    color: "bg-green-500",
    prs_merged: 3,
    commits: 12,
    avg_cycle_hours: 7,
    additions: 670,
    deletions: 145,
    trend: "up",
  },
  {
    name: "Marcus Webb",
    avatar: "MW",
    color: "bg-orange-500",
    prs_merged: 2,
    commits: 6,
    avg_cycle_hours: 22,
    additions: 340,
    deletions: 90,
    trend: "down",
  },
  {
    name: "Sam Torres",
    avatar: "ST",
    color: "bg-pink-500",
    prs_merged: 1,
    commits: 4,
    avg_cycle_hours: 31,
    additions: 120,
    deletions: 30,
    trend: "same",
  },
];

const stuckPRs = [
  {
    id: 847,
    title: "feat: add Stripe webhook retry logic",
    author: "Marcus Webb",
    repo: "stackr/backend",
    days_stuck: 5,
    reviewers: ["Jordan Kim", "Priya Nair"],
    url: "#",
    description: "Opened 5 days ago, 2 reviewers requested, no approvals yet.",
  },
  {
    id: 831,
    title: "refactor: migrate auth to Supabase SSR",
    author: "Sam Torres",
    repo: "stackr/web",
    days_stuck: 4,
    reviewers: ["Alex Chen"],
    url: "#",
    description: "Blocked on SSR session handling question. Needs decision on approach.",
  },
  {
    id: 823,
    title: "chore: upgrade Next.js to 15.2",
    author: "Alex Chen",
    repo: "stackr/web",
    days_stuck: 3,
    reviewers: [],
    url: "#",
    description: "No reviewer assigned yet. Low risk but blocking other work.",
  },
];

const mergedPRs = [
  { id: 849, title: "feat: dashboard v2 redesign", author: "Jordan Kim", repo: "stackr/web", cycle_hours: 6, merged_at: "Mon 10:14am" },
  { id: 846, title: "fix: subscription billing edge case on free trial", author: "Priya Nair", repo: "stackr/backend", cycle_hours: 5, merged_at: "Mon 2:31pm" },
  { id: 844, title: "feat: export CSV for team reports", author: "Jordan Kim", repo: "stackr/web", cycle_hours: 9, merged_at: "Tue 11:02am" },
  { id: 841, title: "fix: race condition in queue processor", author: "Alex Chen", repo: "stackr/backend", cycle_hours: 12, merged_at: "Wed 9:45am" },
  { id: 838, title: "feat: add GitHub org-level install support", author: "Priya Nair", repo: "stackr/backend", cycle_hours: 7, merged_at: "Wed 3:18pm" },
  { id: 835, title: "fix: email digest link tracking broken", author: "Marcus Webb", repo: "stackr/web", cycle_hours: 18, merged_at: "Thu 8:20am" },
  { id: 833, title: "refactor: unify API error handling", author: "Priya Nair", repo: "stackr/backend", cycle_hours: 8, merged_at: "Thu 1:55pm" },
  { id: 829, title: "feat: digest settings page", author: "Jordan Kim", repo: "stackr/web", cycle_hours: 11, merged_at: "Fri 10:30am" },
  { id: 826, title: "fix: webhook signature validation", author: "Marcus Webb", repo: "stackr/backend", cycle_hours: 26, merged_at: "Fri 2:40pm" },
  { id: 821, title: "feat: add repo filter to digest", author: "Alex Chen", repo: "stackr/web", cycle_hours: 10, merged_at: "Sat 11:05am" },
  { id: 818, title: "docs: update API reference", author: "Sam Torres", repo: "stackr/docs", cycle_hours: 31, merged_at: "Sat 3:22pm" },
];

function CycleTimeBadge({ hours }: { hours: number }) {
  if (hours <= 8) return <span className="text-green-400 text-xs font-medium">{hours}h</span>;
  if (hours <= 20) return <span className="text-yellow-400 text-xs font-medium">{hours}h</span>;
  return <span className="text-red-400 text-xs font-medium">{hours}h</span>;
}

function TrendIcon({ trend }: { trend: string }) {
  if (trend === "up") return <span className="text-green-400 text-xs">↑</span>;
  if (trend === "down") return <span className="text-red-400 text-xs">↓</span>;
  return <span className="text-gray-500 text-xs">→</span>;
}

export default function DemoDigestPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-sm font-bold">
              GP
            </div>
            <span className="font-semibold text-lg">GitPulse</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm bg-yellow-900/40 border border-yellow-700/50 text-yellow-400 px-3 py-1 rounded-full text-xs">
              📄 Sample digest
            </span>
            <Link
              href="/auth"
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Get this for your team →
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
            <div>
              <h1 className="text-2xl font-bold">{TEAM}</h1>
              <p className="text-gray-400 text-sm mt-1">Weekly digest · {WEEK}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-500 text-sm">5 contributors · 3 repos</span>
              <button className="border border-gray-700 text-gray-400 hover:text-white text-xs px-3 py-1.5 rounded-lg transition-colors">
                ↓ Export PDF
              </button>
            </div>
          </div>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="text-3xl font-bold text-white mb-1">{summary.prs_merged}</div>
            <div className="text-gray-400 text-sm">PRs merged</div>
            <div className="text-green-400 text-xs mt-1">↑ 3 vs last week</div>
          </div>
          <div className="bg-red-950/40 border border-red-800/50 rounded-xl p-5">
            <div className="text-3xl font-bold text-red-400 mb-1">{summary.prs_stuck}</div>
            <div className="text-gray-400 text-sm">Stuck in review</div>
            <div className="text-red-400 text-xs mt-1">⚠ 3+ days each</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="text-3xl font-bold text-white mb-1">{summary.commits}</div>
            <div className="text-gray-400 text-sm">Commits</div>
            <div className="text-gray-500 text-xs mt-1">→ Same as last week</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="text-3xl font-bold text-white mb-1">{summary.avg_cycle_hours}h</div>
            <div className="text-gray-400 text-sm">Avg cycle time</div>
            <div className="text-green-400 text-xs mt-1">↓ 4h faster than avg</div>
          </div>
        </div>

        {/* Issues row */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center gap-4">
            <div className="text-2xl">🐛</div>
            <div>
              <div className="text-lg font-semibold">{summary.issues_opened} opened · {summary.issues_closed} closed</div>
              <div className="text-gray-400 text-sm">Net −{summary.issues_closed - summary.issues_opened} issues this week</div>
            </div>
            <div className="ml-auto text-green-400 text-sm font-medium">✓ Healthy</div>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center gap-4">
            <div className="text-2xl">👥</div>
            <div>
              <div className="text-lg font-semibold">{summary.contributors} engineers active</div>
              <div className="text-gray-400 text-sm">All team members shipped code</div>
            </div>
            <div className="ml-auto text-green-400 text-sm font-medium">✓ Full team</div>
          </div>
        </div>

        {/* Stuck PRs — most important call-out */}
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-lg font-semibold">🚧 Stuck PRs</h2>
            <span className="bg-red-900/50 text-red-400 border border-red-800/50 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {summary.prs_stuck} need attention
            </span>
          </div>
          <div className="space-y-3">
            {stuckPRs.map((pr) => (
              <div
                key={pr.id}
                className="bg-gray-900 border border-gray-800 hover:border-red-800/60 rounded-xl p-5 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-red-400 font-bold text-sm">
                        {pr.days_stuck}d stuck
                      </span>
                      <span className="text-gray-600">·</span>
                      <span className="text-gray-500 text-sm font-mono">#{pr.id}</span>
                      <span className="text-gray-600">·</span>
                      <span className="text-gray-500 text-sm">{pr.repo}</span>
                    </div>
                    <h3 className="font-medium text-white mb-1">{pr.title}</h3>
                    <p className="text-gray-400 text-sm">{pr.description}</p>
                    {pr.reviewers.length > 0 && (
                      <p className="text-gray-500 text-xs mt-1">
                        Reviewers: {pr.reviewers.join(", ")}
                      </p>
                    )}
                    {pr.reviewers.length === 0 && (
                      <p className="text-yellow-500 text-xs mt-1">
                        ⚠ No reviewer assigned
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-6 h-6 rounded-full ${devStats.find(d => d.name === pr.author)?.color ?? "bg-gray-600"} flex items-center justify-center text-xs font-bold`}>
                        {pr.author.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="text-gray-400">{pr.author}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Per-dev table */}
        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-4">👤 Per-Developer Breakdown</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="text-left px-5 py-3">Engineer</th>
                  <th className="text-right px-5 py-3">PRs merged</th>
                  <th className="text-right px-5 py-3">Commits</th>
                  <th className="text-right px-5 py-3">Avg cycle</th>
                  <th className="text-right px-5 py-3">+/−</th>
                  <th className="text-center px-5 py-3">Trend</th>
                </tr>
              </thead>
              <tbody>
                {devStats.map((dev, i) => (
                  <tr
                    key={dev.name}
                    className={`border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors ${i === devStats.length - 1 ? "border-none" : ""}`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${dev.color} flex items-center justify-center text-xs font-bold text-white`}>
                          {dev.avatar}
                        </div>
                        <span className="font-medium">{dev.name}</span>
                      </div>
                    </td>
                    <td className="text-right px-5 py-4 font-semibold">{dev.prs_merged}</td>
                    <td className="text-right px-5 py-4 text-gray-300">{dev.commits}</td>
                    <td className="text-right px-5 py-4">
                      <CycleTimeBadge hours={dev.avg_cycle_hours} />
                    </td>
                    <td className="text-right px-5 py-4 text-xs text-gray-500">
                      <span className="text-green-600">+{dev.additions}</span>
                      {" / "}
                      <span className="text-red-700">−{dev.deletions}</span>
                    </td>
                    <td className="text-center px-5 py-4">
                      <TrendIcon trend={dev.trend} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-600 text-xs mt-2">
            Cycle time: green &lt;8h · yellow 8–20h · red &gt;20h. Trend vs. prior week.
          </p>
        </section>

        {/* Merged PRs list */}
        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-4">✅ All Merged PRs ({mergedPRs.length})</h2>
          <div className="space-y-2">
            {mergedPRs.map((pr) => (
              <div
                key={pr.id}
                className="bg-gray-900 border border-gray-800 rounded-lg px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-2"
              >
                <div className="flex-1 flex items-center gap-3">
                  <span className="text-gray-600 text-xs font-mono">#{pr.id}</span>
                  <span className="text-white text-sm">{pr.title}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500 shrink-0">
                  <span>{pr.repo.split("/")[1]}</span>
                  <span className="flex items-center gap-1">
                    <div className={`w-4 h-4 rounded-full ${devStats.find(d => d.name === pr.author)?.color ?? "bg-gray-600"} flex items-center justify-center text-white text-xs`} style={{fontSize: "8px"}}>
                      {pr.author.split(" ").map(n => n[0]).join("")}
                    </div>
                    {pr.author.split(" ")[0]}
                  </span>
                  <CycleTimeBadge hours={pr.cycle_hours} />
                  <span className="text-gray-600">{pr.merged_at}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Manager notes section */}
        <section className="mb-10">
          <h2 className="text-lg font-semibold mb-4">💡 Manager Insights</h2>
          <div className="bg-indigo-950/30 border border-indigo-800/40 rounded-xl p-6">
            <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
              <li className="flex gap-3">
                <span className="text-indigo-400 shrink-0">→</span>
                <span><strong className="text-white">Marcus Webb</strong> has the highest cycle time (22h avg). Both his PRs sat in review for 18–26h. Consider pairing him with a faster reviewer or breaking PRs into smaller pieces.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-400 shrink-0">→</span>
                <span><strong className="text-white">Sam Torres</strong> merged only 1 PR this week (down from 3 last week) and has a stuck PR at 31h cycle time. Worth a quick check-in — may be blocked or working on something large.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-400 shrink-0">→</span>
                <span><strong className="text-white">Jordan Kim and Priya Nair</strong> are killing it — 6 PRs merged between them, avg cycle &lt;9h, trending up. Strong week.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 shrink-0">⚠</span>
                <span>PR <strong className="text-white">#823</strong> has no reviewer assigned. This one's easy to unblock — just assign someone.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* CTA banner */}
        <div className="bg-indigo-950 border border-indigo-800 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Get this for your team every Monday</h3>
          <p className="text-gray-400 mb-6 max-w-lg mx-auto">
            Connect your GitHub repos in 5 minutes. First digest lands next Monday.
            $19/mo for your whole team.
          </p>
          <Link
            href="/auth"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-medium px-8 py-4 rounded-xl transition-colors"
          >
            Start free trial →
          </Link>
          <p className="text-gray-600 text-sm mt-4">14-day free trial · No credit card required</p>
        </div>
      </div>
    </div>
  );
}
