import { formatCurrency } from "@/lib/utils";
import type { GeneratedContent } from "@/types/proposal";

interface InvestmentSectionProps {
  investment: GeneratedContent["investment"];
  total: number;
  currency: string;
}

export default function InvestmentSection({ investment, total, currency }: InvestmentSectionProps) {
  return (
    <section className="bg-neutral-50 px-8 py-20 md:px-16 md:py-28">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">Investment</p>
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-12">
          Clear, simple pricing.
        </h2>

        <div className="bg-white rounded-2xl border border-neutral-100 overflow-hidden max-w-2xl">
          {investment.lineItems.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-6 py-4 border-b border-neutral-50 last:border-0"
            >
              <span className="text-neutral-700">{item.label}</span>
              <span className="font-medium text-neutral-900">{formatCurrency(item.amount, currency)}</span>
            </div>
          ))}

          {/* Total */}
          <div className="flex items-center justify-between px-6 py-5 bg-neutral-900 text-white">
            <span className="font-semibold">Total investment</span>
            <span className="text-xl font-bold">{formatCurrency(total, currency)}</span>
          </div>
        </div>

        {investment.notes && (
          <p className="mt-6 text-sm text-neutral-400 max-w-lg">{investment.notes}</p>
        )}
      </div>
    </section>
  );
}
