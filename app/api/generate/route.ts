import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateProposal } from "@/lib/claude";
import { z } from "zod";

export const maxDuration = 60;

const BodySchema = z.object({
  clientName: z.string().min(1),
  clientEmail: z.string().email(),
  projectTitle: z.string().min(1),
  projectDescription: z.string().min(10),
  amount: z.number().positive(),
  currency: z.string().default("usd"),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = BodySchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  try {
    const content = await generateProposal(body);
    return NextResponse.json({ content });
  } catch (err) {
    console.error("Generation error:", err);
    return NextResponse.json(
      { error: "Proposal generation failed. Please try again." },
      { status: 422 }
    );
  }
}
