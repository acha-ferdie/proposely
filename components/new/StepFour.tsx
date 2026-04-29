"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

interface StepFourProps {
  slug: string;
}

export default function StepFour({ slug }: StepFourProps) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}/p/${slug}`;

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="flex flex-col items-center py-20 text-center space-y-8">
      <div className="w-16 h-16 bg-emerald-50 rounded-3xl flex items-center justify-center border border-emerald-100">
        <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-neutral-900">Proposal ready</h2>
        <p className="text-neutral-400 max-w-sm">
          Share the link below with your client. They can sign and pay directly from the page.
        </p>
      </div>

      {/* URL display */}
      <div className="w-full max-w-md bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 flex items-center gap-3">
        <svg className="w-4 h-4 text-neutral-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        <span className="text-sm text-neutral-700 truncate flex-1 text-left">{url}</span>
        <Button variant="ghost" size="sm" onClick={copyLink} className="shrink-0">
          {copied ? "Copied!" : "Copy"}
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <Link href={`/p/${slug}`} target="_blank">
          <Button variant="secondary" size="md">
            Preview
          </Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="ghost" size="md">
            Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
