"use client";

import { useState } from "react";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { Proposal } from "@/types/proposal";
import { formatCurrency, formatShortDate } from "@/lib/utils";

interface ProposalCardProps {
  proposal: Proposal;
  onMarkSent: (id: string) => void;
}

export default function ProposalCard({ proposal, onMarkSent }: ProposalCardProps) {
  const [copied, setCopied] = useState(false);

  const proposalUrl = `${window.location.origin}/p/${proposal.slug}`;

  async function copyLink() {
    await navigator.clipboard.writeText(proposalUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="bg-white border border-neutral-100 rounded-2xl p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge status={proposal.status} />
          </div>
          <h3 className="font-semibold text-neutral-900 truncate">{proposal.project_title}</h3>
          <p className="text-sm text-neutral-500 mt-0.5">{proposal.client_name} · {proposal.client_email}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-semibold text-neutral-900">{formatCurrency(proposal.amount, proposal.currency)}</p>
          <p className="text-xs text-neutral-400 mt-0.5">{formatShortDate(proposal.created_at)}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-4 border-t border-neutral-50">
        <Link href={`/p/${proposal.slug}`} target="_blank">
          <Button variant="secondary" size="sm">
            View
          </Button>
        </Link>
        <Button variant="ghost" size="sm" onClick={copyLink}>
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy link
            </>
          )}
        </Button>
        {proposal.status === "draft" && (
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto text-neutral-400 hover:text-neutral-600"
            onClick={() => onMarkSent(proposal.id)}
          >
            Mark sent
          </Button>
        )}
      </div>
    </div>
  );
}
