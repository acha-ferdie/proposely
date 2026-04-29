import type { GeneratedContent } from "@/types/proposal";

interface TimelineSectionProps {
  timeline: GeneratedContent["timeline"];
}

export default function TimelineSection({ timeline }: TimelineSectionProps) {
  return (
    <section className="bg-white px-8 py-20 md:px-16 md:py-28">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">Timeline</p>
        <div className="flex items-baseline gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
            From kickoff to launch.
          </h2>
          <span className="text-neutral-400 font-medium">{timeline.totalDuration}</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {timeline.phases.map((phase, i) => (
            <div key={i} className="border border-neutral-100 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                  Phase {i + 1}
                </span>
                <span className="text-xs bg-neutral-100 text-neutral-500 px-2.5 py-1 rounded-full font-medium">
                  {phase.duration}
                </span>
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">{phase.name}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{phase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
