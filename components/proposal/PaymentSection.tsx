"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

interface PaymentSectionProps {
  proposalSlug: string;
  amount: number;
  currency: string;
  projectTitle: string;
}

export default function PaymentSection({ proposalSlug, amount, currency, projectTitle }: PaymentSectionProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handlePay() {
    setLoading(true);
    setError("");

    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: proposalSlug }),
    });

    if (!res.ok) {
      setLoading(false);
      setError("Could not start checkout. Please try again.");
      return;
    }

    const { url } = await res.json();
    window.location.href = url;
  }

  return (
    <section className="bg-neutral-50 px-8 py-20 md:px-16 md:py-28 border-t border-neutral-100">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-emerald-500 uppercase tracking-widest mb-4">
          ✓ Proposal signed
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-3">
          One last step.
        </h2>
        <p className="text-neutral-500 mb-10 max-w-lg">
          Complete your payment to kick off <strong>{projectTitle}</strong>. You&apos;ll receive a confirmation immediately after.
        </p>

        <div className="bg-white border border-neutral-100 rounded-2xl p-8 max-w-sm">
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-4xl font-bold text-neutral-900">{formatCurrency(amount, currency)}</span>
          </div>

          <div className="flex items-center gap-2 mb-6 text-sm text-neutral-400">
            <svg className="w-4 h-4 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secured by Stripe · 256-bit encryption
          </div>

          {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

          <Button onClick={handlePay} loading={loading} size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
            Pay {formatCurrency(amount, currency)}
          </Button>

          <p className="text-xs text-center text-neutral-400 mt-4">
            Accepts all major cards, Apple Pay & Google Pay
          </p>
        </div>
      </div>
    </section>
  );
}
