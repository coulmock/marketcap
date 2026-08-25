import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Refreshes the Supabase auth session on every matched request and keeps the
 * session cookie in sync between the incoming request and the outgoing response.
 *
 * Invoked from the root `proxy.ts` — in Next.js 16 "Middleware" was renamed to
 * "Proxy" (same functionality, Node.js runtime).
 *
 * NOTE: this currently only refreshes the session. Route protection (redirecting
 * unauthenticated users to /login) will be added here once the auth pages exist.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }
          supabaseResponse = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            supabaseResponse.cookies.set(name, value, options);
          }
        },
      },
    },
  );

  // IMPORTANT: do not run any code between creating the client and getUser().
  // getUser() revalidates the auth token and triggers the cookie refresh in
  // setAll() above; interleaving other logic here causes hard-to-debug random
  // logouts.
  await supabase.auth.getUser();

  // IMPORTANT: return supabaseResponse unchanged so the refreshed session
  // cookies survive on the response.
  return supabaseResponse;
}
