"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import type SignatureCanvasLib from "react-signature-canvas";

// Cast dynamic import to the correct type so TypeScript recognises props
const SignatureCanvas = dynamic(
  () => import("react-signature-canvas"),
  { ssr: false }
) as typeof SignatureCanvasLib;

interface SignatureSectionProps {
  proposalSlug: string;
  clientName: string;
  onSigned: () => void;
}

export default function SignatureSection({ proposalSlug, clientName, onSigned }: SignatureSectionProps) {
  const sigRef = useRef<SignatureCanvasLib>(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function clearSignature() {
    sigRef.current?.clear();
  }

  async function handleSign() {
    if (!name.trim()) {
      setError("Please enter your full name");
      return;
    }
    if (sigRef.current?.isEmpty()) {
      setError("Please draw your signature");
      return;
    }

    setError("");
    setLoading(true);

    const signatureData: string = sigRef.current?.toDataURL("image/png") ?? "";

    const res = await fetch("/api/sign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: proposalSlug, signatureData, signerName: name }),
    });

    setLoading(false);

    if (!res.ok) {
      setError("Something went wrong. Please try again.");
      return;
    }

    onSigned();
  }

  return (
    <section className="bg-white px-8 py-20 md:px-16 md:py-28 border-t border-neutral-100">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">Agreement</p>
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-3">
          Ready to move forward?
        </h2>
        <p className="text-neutral-500 mb-10 max-w-xl">
          By signing below, {clientName} agrees to the terms outlined in this proposal and authorizes work to begin upon payment.
        </p>

        <div className="max-w-xl space-y-6">
          <Input
            label="Full name"
            placeholder={clientName}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div>
            <label className="text-sm font-medium text-neutral-700 block mb-1.5">Signature</label>
            <div className="relative border-2 border-dashed border-neutral-200 rounded-2xl overflow-hidden bg-neutral-50 hover:border-neutral-300 transition-colors">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-neutral-200 text-sm font-medium select-none">Sign here</span>
              </div>
              <SignatureCanvas
                ref={sigRef}
                canvasProps={{
                  className: "sig-canvas w-full",
                  height: 160,
                  style: { width: "100%", height: 160 },
                }}
                penColor="#0a0a0a"
                backgroundColor="transparent"
              />
            </div>
            <button
              onClick={clearSignature}
              className="mt-1.5 text-xs text-neutral-400 hover:text-neutral-600 transition-colors"
            >
              Clear
            </button>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button onClick={handleSign} loading={loading} size="lg" className="w-full">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            I agree — sign proposal
          </Button>
        </div>
      </div>
    </section>
  );
}
