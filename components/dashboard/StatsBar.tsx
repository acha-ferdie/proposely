import { formatCurrency } from "@/lib/utils";
import type { Proposal } from "@/types/proposal";

interface StatsBarProps {
  proposals: Proposal[];
}

export default function StatsBar({ proposals }: StatsBarProps) {
  const total = proposals.reduce((sum, p) => sum + p.amount, 0);
  const paid = proposals.filter(p => p.status === "paid").reduce((sum, p) => sum + p.amount, 0);
  const sent = proposals.filter(p => p.status === "sent").length;
  const signed = proposals.filter(p => p.status === "signed").length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
      {[
        { label: "Total pipeline", value: formatCurrency(total) },
        { label: "Revenue collected", value: formatCurrency(paid) },
        { label: "Awaiting signature", value: sent.toString() },
        { label: "Awaiting payment", value: signed.toString() },
      ].map((stat) => (
        <div key={stat.label} className="bg-white border border-neutral-100 rounded-xl p-4">
          <p className="text-xs text-neutral-400 mb-1">{stat.label}</p>
          <p className="text-xl font-semibold text-neutral-900">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
