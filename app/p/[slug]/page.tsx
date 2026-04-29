import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProposalDocument from "@/components/proposal/ProposalDocument";
import type { Proposal } from "@/types/proposal";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProposalPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("proposals")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) notFound();

  const proposal = data as Proposal;

  return (
    <div className="min-h-screen bg-white">
      <ProposalDocument proposal={proposal} />
    </div>
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("proposals")
    .select("project_title, client_name")
    .eq("slug", slug)
    .single();

  if (!data) return { title: "Proposal" };

  return {
    title: `${data.project_title} — Proposal for ${data.client_name}`,
  };
}
