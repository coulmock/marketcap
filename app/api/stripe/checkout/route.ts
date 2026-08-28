import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const priceId = process.env.STRIPE_PRO_PRICE_ID;
  if (!priceId) return NextResponse.json({ error: "Stripe Pro price is not configured." }, { status: 500 });
  const origin = new URL(request.url).origin;
  const session = await getStripe().checkout.sessions.create({
    mode: "subscription", payment_method_types: ["card"], line_items: [{ price: priceId, quantity: 1 }],
    customer_email: user.email, client_reference_id: user.id,
    subscription_data: { metadata: { supabase_user_id: user.id } },
    success_url: `${origin}/upgrade/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/upgrade?cancelled=1`,
  });
  if (!session.url) return NextResponse.json({ error: "Could not create Checkout session." }, { status: 500 });
  return NextResponse.json({ url: session.url });
}
