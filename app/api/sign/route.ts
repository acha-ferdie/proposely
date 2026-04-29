import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { sendSignedEmail } from "@/lib/resend";
import { revalidatePath } from "next/cache";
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
  signatureData: z.string().min(1),
  signerName: z.string().min(1),
});

export async function POST(request: Request) {
  let body;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const supabaseAdmin = getAdmin();

  // Fetch proposal
  const { data: proposal, error: fetchError } = await supabaseAdmin
    .from("proposals")
    .select("id, status, user_id, project_title, client_name, slug, signature_data")
    .eq("slug", body.slug)
    .single();

  if (fetchError || !proposal) {
    return NextResponse.json({ error: "Proposal not found" }, { status: 404 });
  }

  if (proposal.status === "paid") {
    return NextResponse.json({ error: "Already paid" }, { status: 409 });
  }

  if (proposal.signature_data) {
    return NextResponse.json({ error: "Already signed" }, { status: 409 });
  }

  // Save signature
  const { error: updateError } = await supabaseAdmin
    .from("proposals")
    .update({
      signature_data: body.signatureData,
      signed_at: new Date().toISOString(),
      status: "signed",
    })
    .eq("id", proposal.id);

  if (updateError) {
    return NextResponse.json({ error: "Failed to save signature" }, { status: 500 });
  }

  revalidatePath(`/p/${body.slug}`);

  // Email proposal owner
  const { data: ownerData } = await supabaseAdmin.auth.admin.getUserById(proposal.user_id);
  const ownerEmail = ownerData?.user?.email;

  if (ownerEmail) {
    const proposalUrl = `${process.env.NEXT_PUBLIC_APP_URL}/p/${body.slug}`;
    await sendSignedEmail({
      ownerEmail,
      clientName: proposal.client_name,
      projectTitle: proposal.project_title,
      proposalUrl,
    }).catch(console.error);
  }

  return NextResponse.json({ success: true });
}
