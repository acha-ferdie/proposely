"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import type { GeneratedContent } from "@/types/proposal";

interface FormData {
  clientName: string;
  clientEmail: string;
  projectTitle: string;
  projectDescription: string;
  amount: string;
  currency: string;
}

interface StepOneProps {
  onGenerated: (formData: FormData, content: GeneratedContent) => void;
}

export default function StepOne({ onGenerated }: StepOneProps) {
  const [form, setForm] = useState<FormData>({
    clientName: "",
    clientEmail: "",
    projectTitle: "",
    projectDescription: "",
    amount: "",
    currency: "usd",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function set(field: keyof FormData, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!form.clientName || !form.clientEmail || !form.projectTitle || !form.projectDescription || !form.amount) {
      setError("Please fill in all fields.");
      return;
    }

    setError("");
    setLoading(true);

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientName: form.clientName,
        clientEmail: form.clientEmail,
        projectTitle: form.projectTitle,
        projectDescription: form.projectDescription,
        amount: parseFloat(form.amount),
        currency: form.currency,
      }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Generation failed. Please try again.");
      return;
    }

    const { content } = await res.json();
    onGenerated(form, content);
  }

  return (
    <form onSubmit={handleGenerate} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          label="Client name"
          placeholder="Acme Corp"
          value={form.clientName}
          onChange={e => set("clientName", e.target.value)}
          required
        />
        <Input
          label="Client email"
          type="email"
          placeholder="client@acme.com"
          value={form.clientEmail}
          onChange={e => set("clientEmail", e.target.value)}
          required
        />
      </div>

      <Input
        label="Project title"
        placeholder="Brand redesign & website"
        value={form.projectTitle}
        onChange={e => set("projectTitle", e.target.value)}
        required
      />

      <Textarea
        label="Project description"
        placeholder="Describe what you're building for this client — the goals, challenges, and what success looks like. 1-2 paragraphs works best."
        value={form.projectDescription}
        onChange={e => set("projectDescription", e.target.value)}
        rows={5}
        required
        hint="Claude Opus 4.6 will turn this into a complete proposal."
      />

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <Input
            label="Project investment"
            type="number"
            placeholder="5000"
            min="1"
            step="1"
            value={form.amount}
            onChange={e => set("amount", e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-neutral-700">Currency</label>
          <select
            value={form.currency}
            onChange={e => set("currency", e.target.value)}
            className="h-10 rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          >
            <option value="usd">USD $</option>
            <option value="eur">EUR €</option>
            <option value="gbp">GBP £</option>
            <option value="cad">CAD $</option>
            <option value="aud">AUD $</option>
          </select>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button type="submit" loading={loading} size="lg" className="w-full">
        Generate proposal with AI
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </Button>
    </form>
  );
}
