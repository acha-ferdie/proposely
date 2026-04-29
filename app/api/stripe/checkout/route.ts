import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { stripe } from "@/lib/stripe";
import { z } from "zod";

export const runtime = "nodejs";

function getAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

const BodySchema = z.object({
  slug: z.string().min(1),
});

export async function POST(request: Request) {
  let body;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const supabaseAdmin = getAdmin();

  const { data: proposal, error } = await supabaseAdmin
    .from("proposals")
    .select("id, slug, project_title, client_email, amount, currency, status, signature_data")
    .eq("slug", body.slug)
    .single();

  if (error || !proposal) {
    return NextResponse.json({ error: "Proposal not found" }, { status: 404 });
  }

  if (!proposal.signature_data) {
    return NextResponse.json({ error: "Proposal must be signed before payment" }, { status: 400 });
  }

  if (proposal.status === "paid") {
    return NextResponse.json({ error: "Already paid" }, { status: 409 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: proposal.currency,
          product_data: {
            name: proposal.project_title,
            description: `Proposal for ${proposal.project_title}`,
          },
          unit_amount: Math.round(proposal.amount * 100),
        },
        quantity: 1,
      },
    ],
    customer_email: proposal.client_email,
    success_url: `${appUrl}/p/${proposal.slug}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/p/${proposal.slug}`,
    metadata: {
      proposal_id: proposal.id,
      slug: proposal.slug,
    },
  });

  await supabaseAdmin
    .from("proposals")
    .update({ stripe_session_id: session.id })
    .eq("id", proposal.id);

  return NextResponse.json({ url: session.url });
}
