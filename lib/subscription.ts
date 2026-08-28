import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

const PRO_STATUSES = new Set(["active", "trialing"]);

/** Checks the subscription record written by verified Stripe webhooks. */
export async function hasProAccess(user: User | null): Promise<boolean> {
  if (!user) return false;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("subscriptions")
    .select("status")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error || !data) return false;
  return PRO_STATUSES.has(data.status);
}
