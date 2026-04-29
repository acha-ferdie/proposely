import { formatCurrency, formatDate } from "@/lib/utils";
import type { Proposal } from "@/types/proposal";

interface HeroSectionProps {
  proposal: Pick<Proposal, "client_name" | "project_title" | "amount" | "currency" | "created_at">;
  heroTagline: string;
  heroSubtitle: string;
}

export default function HeroSection({ proposal, heroTagline, heroSubtitle }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-white px-8 pt-20 pb-24 md:px-16 md:pt-28 md:pb-32">
      {/* Subtle gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-white to-blue-50/30 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        <div className="mb-8 flex items-center gap-3">
          <div className="w-8 h-8 bg-neutral-900 rounded-xl flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="font-semibold text-neutral-900 tracking-tight">Proposely</span>
        </div>

        <p className="text-sm font-medium text-neutral-400 uppercase tracking-widest mb-4">
          Proposal for {proposal.client_name}
        </p>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.05] mb-6">
          {heroTagline}
        </h1>

        <p className="text-xl text-neutral-500 leading-relaxed max-w-2xl mb-10">
          {heroSubtitle}
        </p>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <div>
            <p className="text-neutral-400 text-xs mb-1">Project</p>
            <p className="font-semibold text-neutral-900">{proposal.project_title}</p>
          </div>
          <div className="w-px h-8 bg-neutral-200" />
          <div>
            <p className="text-neutral-400 text-xs mb-1">Investment</p>
            <p className="font-semibold text-neutral-900">{formatCurrency(proposal.amount, proposal.currency)}</p>
          </div>
          <div className="w-px h-8 bg-neutral-200" />
          <div>
            <p className="text-neutral-400 text-xs mb-1">Prepared</p>
            <p className="font-semibold text-neutral-900">{formatDate(proposal.created_at)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
