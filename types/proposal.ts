export type ProposalStatus = "draft" | "sent" | "signed" | "paid";

export interface ScopeItem {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  label: string;
  description: string;
  duration: string;
}

export interface LineItem {
  label: string;
  amount: number;
}

export interface TimelinePhase {
  name: string;
  duration: string;
  description: string;
}

export interface GeneratedContent {
  heroTagline: string;
  heroSubtitle: string;
  challenge: {
    heading: string;
    body: string;
  };
  solution: {
    heading: string;
    body: string;
  };
  scopeItems: ScopeItem[];
  processSteps: ProcessStep[];
  investment: {
    lineItems: LineItem[];
    notes: string;
  };
  timeline: {
    totalDuration: string;
    phases: TimelinePhase[];
  };
  aboutUs: string;
  terms: string;
}

export interface Proposal {
  id: string;
  user_id: string;
  slug: string;
  client_name: string;
  client_email: string;
  project_title: string;
  project_description: string;
  generated_content: GeneratedContent | null;
  amount: number;
  currency: string;
  status: ProposalStatus;
  signature_data: string | null;
  signed_at: string | null;
  stripe_payment_intent_id: string | null;
  stripe_session_id: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateProposalInput {
  clientName: string;
  clientEmail: string;
  projectTitle: string;
  projectDescription: string;
  amount: number;
  currency?: string;
  generatedContent: GeneratedContent;
}
