interface TermsSectionProps {
  terms: string;
}

export default function TermsSection({ terms }: TermsSectionProps) {
  return (
    <section className="bg-neutral-50 px-8 py-16 md:px-16">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">Terms</p>
        <p className="text-neutral-500 leading-relaxed max-w-2xl text-sm">{terms}</p>
      </div>
    </section>
  );
}
