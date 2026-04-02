import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Lazy init pattern — never module-level createClient()
let _supabase: SupabaseClient | null = null;
let _supabaseAdmin: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      throw new Error("Missing Supabase environment variables");
    }
    _supabase = createClient(url, key);
  }
  return _supabase;
}

export function getSupabaseAdmin(): SupabaseClient {
  if (!_supabaseAdmin) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      throw new Error("Missing Supabase service role environment variables");
    }
    _supabaseAdmin = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return _supabaseAdmin;
}

export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabase();
    const value = (client as unknown as Record<string | symbol, unknown>)[prop];
    if (typeof value === "function") return value.bind(client);
    return value;
  },
});

export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabaseAdmin();
    const value = (client as unknown as Record<string | symbol, unknown>)[prop];
    if (typeof value === "function") return value.bind(client);
    return value;
  },
});

// Schema types
export type Team = {
  id: string;
  name: string;
  slug: string;
  github_org: string | null;
  owner_id: string;
  created_at: string;
};

export type Member = {
  id: string;
  team_id: string;
  github_login: string;
  display_name: string | null;
  avatar_url: string | null;
  created_at: string;
};

export type Repo = {
  id: string;
  team_id: string;
  full_name: string;
  active: boolean;
  created_at: string;
};

export type Digest = {
  id: string;
  team_id: string;
  week_start: string;
  week_end: string;
  summary: Record<string, unknown>;
  created_at: string;
};

export type Subscription = {
  id: string;
  team_id: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  status: "active" | "trialing" | "canceled" | "past_due";
  plan: "free" | "pro";
  created_at: string;
};
