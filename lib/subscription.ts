import type { User } from "@supabase/supabase-js";

/**
 * Whether the given user is entitled to Pro features (Analytics, Portfolio, …).
 *
 * TODO(stripe): once Stripe billing is wired up, drive this from the real
 * subscription state — a Stripe webhook writes the active plan to a `profiles`
 * row (or a custom JWT claim) and we read it here. Until then the source of
 * truth is a `plan: "pro"` flag on the user's app_metadata, which nothing sets
 * yet — so every signed-in user is treated as free.
 */
export function isProUser(user: User | null): boolean {
  return user?.app_metadata?.plan === "pro";
}
