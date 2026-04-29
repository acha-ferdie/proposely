"use client";

import { useState } from "react";
import HeroSection from "./HeroSection";
import ChallengeSection from "./ChallengeSection";
import SolutionSection from "./SolutionSection";
import ScopeSection from "./ScopeSection";
import ProcessSection from "./ProcessSection";
import InvestmentSection from "./InvestmentSection";
import TimelineSection from "./TimelineSection";
import AboutSection from "./AboutSection";
import TermsSection from "./TermsSection";
import SignatureSection from "./SignatureSection";
import PaymentSection from "./PaymentSection";
import type { Proposal } from "@/types/proposal";

interface ProposalDocumentProps {
  proposal: Proposal;
  preview?: boolean;
}

export default function ProposalDocument({ proposal, preview = false }: ProposalDocumentProps) {
  const [hasSigned, setHasSigned] = useState(!!proposal.signature_data);
  const content = proposal.generated_content;

  if (!content) return null;

  return (
    <div className="bg-white">
      <HeroSection
        proposal={proposal}
        heroTagline={content.heroTagline}
        heroSubtitle={content.heroSubtitle}
      />
      <ChallengeSection heading={content.challenge.heading} body={content.challenge.body} />
      <SolutionSection heading={content.solution.heading} body={content.solution.body} />
      <ScopeSection items={content.scopeItems} />
      <ProcessSection steps={content.processSteps} />
      <InvestmentSection
        investment={content.investment}
        total={proposal.amount}
        currency={proposal.currency}
      />
      <TimelineSection timeline={content.timeline} />
      <AboutSection text={content.aboutUs} />
      <TermsSection terms={content.terms} />

      {!preview && (
        <>
          {!hasSigned ? (
            <SignatureSection
              proposalSlug={proposal.slug}
              clientName={proposal.client_name}
              onSigned={() => setHasSigned(true)}
            />
          ) : (
            <PaymentSection
              proposalSlug={proposal.slug}
              amount={proposal.amount}
              currency={proposal.currency}
              projectTitle={proposal.project_title}
            />
          )}
        </>
      )}
    </div>
  );
}
