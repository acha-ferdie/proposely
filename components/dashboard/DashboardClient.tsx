"use client";

import { useState } from "react";
import ProposalCard from "./ProposalCard";
import type { Proposal } from "@/types/proposal";

interface DashboardClientProps {
  proposals: Proposal[];
}

export default function DashboardClient({ proposals: initial }: DashboardClientProps) {
  const [proposals, setProposals] = useState(initial);

  async function handleMarkSent(id: string) {
    const res = await fetch(`/api/proposals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "sent" }),
    });

    if (res.ok) {
      setProposals(prev =>
        prev.map(p => p.id === id ? { ...p, status: "sent" as const } : p)
      );
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {proposals.map((proposal) => (
        <ProposalCard
          key={proposal.id}
          proposal={proposal}
          onMarkSent={handleMarkSent}
        />
      ))}
    </div>
  );
}
