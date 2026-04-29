import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateSlug } from "@/lib/slug";
import { z } from "zod";

const BodySchema = z.object({
  clientName: z.string().min(1),
  clientEmail: z.string().email(),
  projectTitle: z.string().min(1),
  projectDescription: z.string().min(1),
  amount: z.number().positive(),
  currency: z.string().default("usd"),
  generatedContent: z.record(z.string(), z.unknown()),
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

  const slug = generateSlug();

  const { data, error } = await supabase.from("proposals").insert({
    user_id: user.id,
    slug,
    client_name: body.clientName,
    client_email: body.clientEmail,
    project_title: body.projectTitle,
    project_description: body.projectDescription,
    generated_content: body.generatedContent,
    amount: body.amount,
    currency: body.currency,
    status: "draft",
  }).select("slug").single();

  if (error) {
    console.error("Insert error:", error);
    return NextResponse.json({ error: "Failed to save proposal" }, { status: 500 });
  }

  return NextResponse.json({ slug: data.slug }, { status: 201 });
}
