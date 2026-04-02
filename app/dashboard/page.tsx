"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = getSupabase();
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        window.location.href = "/auth";
        return;
      }
      setUser(data.user);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-sm font-bold">GP</div>
            <span className="font-semibold text-lg">GitPulse</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm">{user?.email}</span>
            <button
              onClick={async () => {
                const supabase = getSupabase();
                await supabase.auth.signOut();
                window.location.href = "/";
              }}
              className="text-gray-500 hover:text-white text-sm transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Onboarding state */}
        <div className="text-center py-20">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold mb-4">Welcome to GitPulse!</h1>
          <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
            You're in. Now let's connect your GitHub repos to start generating your weekly digest.
          </p>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-lg mx-auto mb-8">
            <h2 className="font-semibold mb-4 text-left">Get set up in 3 steps:</h2>
            <div className="space-y-4 text-left">
              {[
                { step: "1", label: "Connect your GitHub org", done: false },
                { step: "2", label: "Select repos to track", done: false },
                { step: "3", label: "Wait for Monday!", done: false },
              ].map((s) => (
                <div key={s.step} className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold ${s.done ? "bg-green-500 border-green-500" : "border-gray-700 text-gray-500"}`}>
                    {s.done ? "✓" : s.step}
                  </div>
                  <span className={s.done ? "text-gray-500 line-through" : "text-gray-300"}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-8 py-4 rounded-xl transition-colors text-lg">
            Connect GitHub →
          </button>

          <div className="mt-8">
            <p className="text-gray-600 text-sm mb-3">Want to see what your digest will look like?</p>
            <Link href="/digest/demo" className="text-indigo-400 hover:text-indigo-300 transition-colors text-sm">
              View sample digest →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
