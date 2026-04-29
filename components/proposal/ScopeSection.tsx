import {
  Code, Palette, Server, Globe, Smartphone, Database, BarChart, Shield,
  Zap, Users, FileText, Settings, Star, CheckCircle, Layers, Package,
  Monitor, Cloud, ArrowRight, Box, Layout, Lock, Mail, Search, Share2,
} from "lucide-react";
import type { ScopeItem } from "@/types/proposal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code, Palette, Server, Globe, Smartphone, Database, BarChart, Shield,
  Zap, Users, FileText, Settings, Star, CheckCircle, Layers, Package,
  Monitor, Cloud, ArrowRight, Box, Layout, Lock, Mail, Search, Share2,
};

interface ScopeSectionProps {
  items: ScopeItem[];
}

export default function ScopeSection({ items }: ScopeSectionProps) {
  return (
    <section className="bg-neutral-50 px-8 py-20 md:px-16 md:py-28">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">Scope of Work</p>
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-12">
          Everything included.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => {
            const Icon = iconMap[item.icon] || CheckCircle;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-neutral-100 hover:shadow-md transition-shadow duration-200"
              >
                <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center mb-4 border border-neutral-100">
                  <Icon className="w-5 h-5 text-neutral-600" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
