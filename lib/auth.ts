import { createClient } from "@/lib/supabase/server";
import { hasProAccess } from "@/lib/subscription";

/**
 * The signed-in user as the UI chrome needs it. Kept deliberately small and
 * serializable so it can cross the server → client boundary into the Topbar.
 */
export interface Viewer {
  email: string;
  isPro: boolean;
}

/**
 * Resolve the current viewer for a server component. Returns null when nobody
 * is signed in. Uses getUser() (not getSession()) so the token is validated
 * against Supabase rather than trusted from the cookie.
 */
export async function getViewer(): Promise<Viewer | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  return {
    email: user.email ?? "",
    isPro: await hasProAccess(user),
  };
}
