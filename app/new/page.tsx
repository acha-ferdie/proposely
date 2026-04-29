"use client";

import { useState } from "react";
import Link from "next/link";
import StepOne from "@/components/new/StepOne";
import StepTwo from "@/components/new/StepTwo";
import StepThree from "@/components/new/StepThree";
import StepFour from "@/components/new/StepFour";
import type { GeneratedContent } from "@/types/proposal";

type Step = "input" | "generating" | "preview" | "done";

interface FormData {
  clientName: string;
  clientEmail: string;
  projectTitle: string;
  projectDescription: string;
  amount: string;
  currency: string;
}

export default function NewProposalPage() {
  const [step, setStep] = useState<Step>("input");
  const [formData, setFormData] = useState<FormData | null>(null);
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [slug, setSlug] = useState<string>("");

  function handleGenerated(data: FormData, generatedContent: GeneratedContent) {
    setFormData(data);
    setContent(generatedContent);
    setStep("preview");
  }

  function handleStartGeneration(data: FormData, generatedContent: GeneratedContent) {
    setStep("generating");
    // StepOne already called the API — this triggers after response
    handleGenerated(data, generatedContent);
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="bg-white border-b border-neutral-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-6 h-6 bg-neutral-900 rounded-md flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-semibold text-neutral-900 tracking-tight text-sm">Proposely</span>
          </Link>

          {/* Step indicator */}
          {step !== "done" && (
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              {(["input", "generating", "preview"] as Step[]).map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium ${
                    step === s
                      ? "bg-neutral-900 text-white"
                      : ["generating", "preview"].includes(step) && i < ["input", "generating", "preview"].indexOf(step)
                        ? "bg-emerald-500 text-white"
                        : "bg-neutral-100 text-neutral-400"
                  }`}>
                    {["generating", "preview"].includes(step) && i < ["input", "generating", "preview"].indexOf(step)
                      ? "✓"
                      : i + 1}
                  </div>
                  {i < 2 && <div className="w-8 h-px bg-neutral-200" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </nav>

      <main className={`max-w-${step === "preview" ? "5xl" : "xl"} mx-auto px-6 py-12`}>
        {step === "input" && (
          <div className="max-w-xl mx-auto">
            <div className="mb-10">
              <h1 className="text-2xl font-bold text-neutral-900 tracking-tight mb-1.5">New proposal</h1>
              <p className="text-neutral-400">Describe your project and we&apos;ll do the rest.</p>
            </div>
            <StepOne onGenerated={handleStartGeneration} />
          </div>
        )}

        {step === "generating" && (
          <div className="max-w-md mx-auto">
            <StepTwo />
          </div>
        )}

        {step === "preview" && formData && content && (
          <StepThree
            formData={formData}
            content={content}
            onSaved={(s) => { setSlug(s); setStep("done"); }}
          />
        )}

        {step === "done" && (
          <div className="max-w-md mx-auto">
            <StepFour slug={slug} />
          </div>
        )}
      </main>
    </div>
  );
}
