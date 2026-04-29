import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import type { GeneratedContent } from "@/types/proposal";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const GeneratedContentSchema = z.object({
  heroTagline: z.string(),
  heroSubtitle: z.string(),
  challenge: z.object({ heading: z.string(), body: z.string() }),
  solution: z.object({ heading: z.string(), body: z.string() }),
  scopeItems: z.array(
    z.object({ icon: z.string(), title: z.string(), description: z.string() })
  ).min(3).max(8),
  processSteps: z.array(
    z.object({ step: z.number(), label: z.string(), description: z.string(), duration: z.string() })
  ).min(3).max(6),
  investment: z.object({
    lineItems: z.array(z.object({ label: z.string(), amount: z.number() })).min(1),
    notes: z.string(),
  }),
  timeline: z.object({
    totalDuration: z.string(),
    phases: z.array(
      z.object({ name: z.string(), duration: z.string(), description: z.string() })
    ).min(2),
  }),
  aboutUs: z.string(),
  terms: z.string(),
});

const SYSTEM_PROMPT = `You are an expert proposal writer who creates compelling, professional business proposals. Your proposals are clear, confident, specific, and client-focused.

Return ONLY a valid JSON object — no markdown, no code fences, no explanation. The JSON must exactly match this structure:

{
  "heroTagline": "A bold, memorable 6-10 word headline for the proposal hero",
  "heroSubtitle": "A 1-2 sentence compelling subtitle expanding on the tagline",
  "challenge": {
    "heading": "Short heading for the challenge/problem section (3-6 words)",
    "body": "2-3 sentences describing the client's challenge or need that this project addresses"
  },
  "solution": {
    "heading": "Short heading for the solution section (3-6 words)",
    "body": "2-3 sentences describing the proposed solution and why it's the right approach"
  },
  "scopeItems": [
    { "icon": "lucide-icon-name", "title": "Deliverable title", "description": "1-2 sentence description" }
  ],
  "processSteps": [
    { "step": 1, "label": "Phase name", "description": "What happens in this phase", "duration": "X weeks" }
  ],
  "investment": {
    "lineItems": [
      { "label": "Service or deliverable", "amount": 0 }
    ],
    "notes": "Brief note about payment terms, revisions, or guarantees"
  },
  "timeline": {
    "totalDuration": "X weeks total",
    "phases": [
      { "name": "Phase name", "duration": "X weeks", "description": "What gets done" }
    ]
  },
  "aboutUs": "2-3 sentences about the agency/freelancer — professional, trustworthy, outcome-focused",
  "terms": "Brief professional terms: payment schedule, revision policy, IP ownership, and confidentiality in 3-4 sentences"
}

Rules:
- scopeItems: use valid lucide icon names (Code, Palette, Server, Globe, Smartphone, Database, BarChart, Shield, Zap, Users, FileText, Settings, Star, CheckCircle, Layers, Package, Monitor, Cloud)
- investment.lineItems amounts must sum to exactly the total amount provided
- Keep all copy professional, confident, and client-benefit focused
- Return ONLY the raw JSON object, nothing else`;

function buildUserPrompt(input: {
  clientName: string;
  projectTitle: string;
  projectDescription: string;
  amount: number;
  currency: string;
}): string {
  return `Create a proposal for the following project:

Client: ${input.clientName}
Project: ${input.projectTitle}
Total investment: ${input.amount} ${input.currency.toUpperCase()}

Project description:
${input.projectDescription}

Make the investment line items sum to exactly ${input.amount} ${input.currency.toUpperCase()}. Return only the JSON object.`;
}

export async function generateProposal(input: {
  clientName: string;
  projectTitle: string;
  projectDescription: string;
  amount: number;
  currency: string;
}): Promise<GeneratedContent> {
  async function attempt(): Promise<GeneratedContent> {
    const message = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: buildUserPrompt(input) }],
    });

    const rawText =
      message.content[0].type === "text" ? message.content[0].text : "";
    const jsonText = rawText
      .replace(/^```json\s*/m, "")
      .replace(/^```\s*/m, "")
      .replace(/\s*```$/m, "")
      .trim();

    const parsed = JSON.parse(jsonText);
    return GeneratedContentSchema.parse(parsed) as GeneratedContent;
  }

  try {
    return await attempt();
  } catch {
    return await attempt();
  }
}
