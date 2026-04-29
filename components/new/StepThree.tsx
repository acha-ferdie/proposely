"use client";

import { useState } from "react";
import ProposalDocument from "@/components/proposal/ProposalDocument";
import Button from "@/components/ui/Button";
import type { Proposal } from "@/types/proposal";
import type { GeneratedContent } from "@/types/proposal";

interface FormData {
  clientName: string;
  clientEmail: string;
  projectTitle: string;
  projectDescription: string;
  amount: string;
  currency: string;
}

interface StepThreeProps {
  formData: FormData;
  content: GeneratedContent;
  onSaved: (slug: string) => void;
}

export default function StepThree({ formData, content, onSaved }: StepThreeProps) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Build a preview proposal object
  const previewProposal: Proposal = {
    id: "preview",
    user_id: "preview",
    slug: "preview",
    client_name: formData.clientName,
    client_email: formData.clientEmail,
    project_title: formData.projectTitle,
    project_description: formData.projectDescription,
    generated_content: content,
    amount: parseFloat(formData.amount),
    currency: formData.currency,
    status: "draft",
    signature_data: null,
    signed_at: null,
    stripe_payment_intent_id: null,
    stripe_session_id: null,
    paid_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  async function handleSave() {
    setSaving(true);
    setError("");

    const res = await fetch("/api/proposals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientName: formData.clientName,
        clientEmail: formData.clientEmail,
        projectTitle: formData.projectTitle,
        projectDescription: formData.projectDescription,
        amount: parseFloat(formData.amount),
        currency: formData.currency,
        generatedContent: content,
      }),
    });

    setSaving(false);

    if (!res.ok) {
      setError("Failed to save proposal. Please try again.");
      return;
    }

    const { slug } = await res.json();
    onSaved(slug);
  }

  return (
    <div>
      {/* Action bar */}
      <div className="sticky top-14 z-20 bg-white/95 backdrop-blur border-b border-neutral-100">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
          <div>
            <p className="font-medium text-neutral-900 text-sm">Looking good?</p>
            <p className="text-xs text-neutral-400">Review your proposal before saving.</p>
          </div>
          <div className="flex items-center gap-2">
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button onClick={handleSave} loading={saving} size="md">
              Save & get link
            </Button>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="border border-neutral-100 rounded-b-2xl overflow-hidden mt-0">
        <ProposalDocument proposal={previewProposal} preview={true} />
      </div>
    </div>
  );
}
