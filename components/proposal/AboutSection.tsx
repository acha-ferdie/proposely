interface AboutSectionProps {
  text: string;
}

export default function AboutSection({ text }: AboutSectionProps) {
  return (
    <section className="bg-neutral-900 px-8 py-20 md:px-16 md:py-28 text-white">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">About Us</p>
        <p className="text-2xl md:text-3xl leading-relaxed text-neutral-100 max-w-2xl font-light">
          {text}
        </p>
      </div>
    </section>
  );
}
