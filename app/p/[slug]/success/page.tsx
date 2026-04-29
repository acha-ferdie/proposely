import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SuccessAnimation from "@/components/success/SuccessAnimation";
import { formatCurrency } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function SuccessPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("proposals")
    .select("project_title, client_name, amount, currency")
    .eq("slug", slug)
    .single();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <SuccessAnimation />

      <div className="text-center space-y-3 mt-8 max-w-sm">
        <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">You&apos;re all set!</h1>

        {data && (
          <p className="text-neutral-500">
            Payment of <strong>{formatCurrency(data.amount, data.currency)}</strong> received for{" "}
            <strong>{data.project_title}</strong>. We&apos;ll be in touch shortly to kick things off.
          </p>
        )}

        <div className="pt-4 space-y-2 text-sm text-neutral-400">
          <p className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Proposal signed
          </p>
          <p className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Payment confirmed
          </p>
          <p className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Receipt sent to your email
          </p>
        </div>
      </div>
    </div>
  );
}
