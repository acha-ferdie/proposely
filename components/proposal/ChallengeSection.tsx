interface ChallengeSectionProps {
  heading: string;
  body: string;
}

export default function ChallengeSection({ heading, body }: ChallengeSectionProps) {
  return (
    <section className="bg-neutral-50 px-8 py-20 md:px-16 md:py-28">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">The Challenge</p>
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-6 max-w-2xl">
          {heading}
        </h2>
        <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
          {body}
        </p>
      </div>
    </section>
  );
}
