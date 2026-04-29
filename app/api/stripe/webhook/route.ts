import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { stripe } from "@/lib/stripe";
import { sendPaidEmail } from "@/lib/resend";
import { revalidatePath } from "next/cache";
import type Stripe from "stripe";

export const runtime = "nodejs";

function getAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Webhook signature error:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const slug = session.metadata?.slug;
    const proposalId = session.metadata?.proposal_id;

    if (!slug || !proposalId) {
      return NextResponse.json({ received: true });
    }

    const supabaseAdmin = getAdmin();

    // Update proposal status
    await supabaseAdmin
      .from("proposals")
      .update({
        status: "paid",
        stripe_payment_intent_id: session.payment_intent as string,
        paid_at: new Date().toISOString(),
      })
      .eq("id", proposalId);

    revalidatePath(`/p/${slug}`);

    // Get proposal details for email
    const { data: proposal } = await supabaseAdmin
      .from("proposals")
      .select("user_id, project_title, client_name, amount, currency")
      .eq("id", proposalId)
      .single();

    if (proposal) {
      const { data: ownerData } = await supabaseAdmin.auth.admin.getUserById(proposal.user_id);
      const ownerEmail = ownerData?.user?.email;

      if (ownerEmail) {
        await sendPaidEmail({
          ownerEmail,
          clientName: proposal.client_name,
          projectTitle: proposal.project_title,
          amount: proposal.amount,
          currency: proposal.currency,
        }).catch(console.error);
      }
    }
  }

  return NextResponse.json({ received: true });
}
