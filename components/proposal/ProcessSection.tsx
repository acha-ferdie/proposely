import type { ProcessStep } from "@/types/proposal";

interface ProcessSectionProps {
  steps: ProcessStep[];
}

export default function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <section className="bg-white px-8 py-20 md:px-16 md:py-28">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">Our Process</p>
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-12">
          How we work together.
        </h2>

        <div className="space-y-0">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-8 pb-10 relative">
              {/* Vertical line */}
              {i < steps.length - 1 && (
                <div className="absolute left-5 top-12 bottom-0 w-px bg-neutral-100" />
              )}

              {/* Step number */}
              <div className="shrink-0 w-10 h-10 rounded-full border-2 border-neutral-200 flex items-center justify-center z-10 bg-white">
                <span className="text-sm font-bold text-neutral-400">{step.step}</span>
              </div>

              <div className="flex-1 pt-1.5">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-neutral-900">{step.label}</h3>
                  <span className="text-xs bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded-full">
                    {step.duration}
                  </span>
                </div>
                <p className="text-neutral-500 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
