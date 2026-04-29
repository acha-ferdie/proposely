# Proposely

An AI-powered proposal generation platform. Describe your project in a paragraph, get a beautiful client-ready proposal in seconds. Clients can e-sign and pay directly from a shareable link — no login required.

Built with Next.js 16, Supabase, Stripe, and Claude Opus 4.6 (Anthropic).

---

## Features

- **AI proposal generation** — Describe your project; Claude writes a full, structured proposal
- **Beautiful proposal pages** — Public shareable URLs with a clean, Apple-inspired design
- **E-signature** — Clients draw their signature directly on the proposal page
- **Stripe payments** — Clients pay after signing; you get notified instantly
- **Dashboard** — Track all proposals with Draft → Sent → Signed → Paid status
- **Email notifications** — Get emailed when a client signs or pays (via Resend)
- **Magic link + password auth** — Passwordless sign-in via Supabase

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Database & Auth | Supabase (PostgreSQL + Row Level Security) |
| AI Generation | Anthropic Claude Opus 4.6 |
| Payments | Stripe Checkout |
| Email | Resend |
| Styling | Tailwind CSS v4 + Geist font |
| Animations | Framer Motion |
| E-signature | react-signature-canvas |
| Deployment | Netlify |

---

## Directory Structure

```
proposal-app/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (font, metadata)
│   ├── page.tsx                  # Landing / sign-in page
│   ├── dashboard/
│   │   └── page.tsx              # Proposal list dashboard (protected)
│   ├── new/
│   │   └── page.tsx              # Multi-step proposal creator (protected)
│   ├── p/[slug]/
│   │   ├── page.tsx              # Public proposal page (no auth required)
│   │   └── success/page.tsx      # Post-payment success + confetti animation
│   ├── auth/
│   │   ├── callback/route.ts     # Supabase auth callback (magic link + OTP)
│   │   └── signout/route.ts      # Sign out handler
│   └── api/
│       ├── generate/route.ts     # POST — Claude proposal generation
│       ├── proposals/route.ts    # POST — Save proposal to database
│       ├── proposals/[id]/route.ts # PATCH — Update proposal status
│       ├── sign/route.ts         # POST — Save signature, send email notification
│       └── stripe/
│           ├── checkout/route.ts # POST — Create Stripe Checkout session
│           └── webhook/route.ts  # POST — Handle Stripe payment confirmation
│
├── components/
│   ├── ui/                       # Reusable UI primitives
│   │   ├── Button.tsx            # Button with variants (primary/secondary/ghost)
│   │   ├── Badge.tsx             # Status badge (draft/sent/signed/paid)
│   │   ├── Input.tsx             # Styled text input with label + error
│   │   └── Textarea.tsx          # Styled textarea
│   ├── auth/
│   │   └── MagicLinkForm.tsx     # Email + password / magic link toggle form
│   ├── dashboard/
│   │   ├── DashboardClient.tsx   # Client-side proposal list with mutations
│   │   ├── ProposalCard.tsx      # Individual proposal card with actions
│   │   ├── StatsBar.tsx          # Pipeline value + status counts
│   │   └── EmptyState.tsx        # Empty dashboard prompt
│   ├── new/
│   │   ├── StepOne.tsx           # Input form (client info, description, price)
│   │   ├── StepTwo.tsx           # AI generation loading animation
│   │   ├── StepThree.tsx         # Full proposal preview before saving
│   │   └── StepFour.tsx          # Success screen + shareable URL copy
│   ├── proposal/
│   │   ├── ProposalDocument.tsx  # Assembles all proposal sections
│   │   ├── HeroSection.tsx       # Hero headline + proposal metadata
│   │   ├── ChallengeSection.tsx  # Problem / challenge statement
│   │   ├── SolutionSection.tsx   # Proposed solution overview
│   │   ├── ScopeSection.tsx      # Deliverables grid with lucide icons
│   │   ├── ProcessSection.tsx    # Step-by-step process with timeline
│   │   ├── InvestmentSection.tsx # Pricing line items + total
│   │   ├── TimelineSection.tsx   # Project phases breakdown
│   │   ├── AboutSection.tsx      # About the team (dark section)
│   │   ├── TermsSection.tsx      # Terms & conditions
│   │   ├── SignatureSection.tsx  # Draw e-signature canvas (SSR-safe)
│   │   └── PaymentSection.tsx    # Stripe payment (shown after signing)
│   └── success/
│       └── SuccessAnimation.tsx  # CSS confetti burst + animated checkmark
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser-side Supabase client
│   │   ├── server.ts             # Server-side Supabase client + service role
│   │   └── middleware.ts         # Session refresh for proxy.ts
│   ├── claude.ts                 # Anthropic SDK — generateProposal() with Zod validation
│   ├── stripe.ts                 # Stripe SDK instance
│   ├── resend.ts                 # sendSignedEmail() + sendPaidEmail()
│   ├── slug.ts                   # nanoid 10-character URL slug generator
│   └── utils.ts                  # cn(), formatCurrency(), formatDate()
│
├── types/
│   └── proposal.ts               # Proposal, GeneratedContent, ProposalStatus types
│
├── proxy.ts                      # Next.js 16 route protection (replaces middleware.ts)
├── netlify.toml                  # Netlify build + plugin config
├── .env.example                  # Environment variable template (safe to commit)
└── .gitignore                    # Excludes .env.local, node_modules, .next
```

---

## Getting Started

### Prerequisites

- Node.js 20 or higher
- A [Supabase](https://supabase.com) project (free tier works)
- An [Anthropic](https://console.anthropic.com) API key with credits
- A [Stripe](https://stripe.com) account (test mode works)
- A [Resend](https://resend.com) account (optional — for email notifications)

---

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/proposely.git
cd proposely
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local` with your keys:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Anthropic (Claude Opus 4.6)
ANTHROPIC_API_KEY=sk-ant-...

# Resend (optional)
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=proposals@yourdomain.com

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Set up the Supabase database

Open your Supabase project → **SQL Editor** → run:

```sql
create extension if not exists "uuid-ossp";

create type proposal_status as enum ('draft', 'sent', 'signed', 'paid');

create table public.proposals (
  id                       uuid primary key default uuid_generate_v4(),
  user_id                  uuid not null references auth.users(id) on delete cascade,
  slug                     text not null unique,
  client_name              text not null,
  client_email             text not null,
  project_title            text not null,
  project_description      text not null,
  generated_content        jsonb,
  amount                   numeric(10,2) not null default 0,
  currency                 text not null default 'usd',
  status                   proposal_status not null default 'draft',
  signature_data           text,
  signed_at                timestamptz,
  stripe_payment_intent_id text,
  stripe_session_id        text,
  paid_at                  timestamptz,
  created_at               timestamptz not null default now(),
  updated_at               timestamptz not null default now()
);

create or replace function update_updated_at_column()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger set_updated_at before update on public.proposals
  for each row execute function update_updated_at_column();

create index proposals_slug_idx on public.proposals(slug);
create index proposals_user_id_idx on public.proposals(user_id);

alter table public.proposals enable row level security;

create policy "owners_all" on public.proposals for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "public_read" on public.proposals for select using (true);
```

### 5. Configure Supabase Auth

In Supabase dashboard → **Authentication → URL Configuration**:

- **Site URL**: `http://localhost:3000`
- **Redirect URLs**: add `http://localhost:3000/auth/callback`

In **Authentication → Providers → Email**: disable **"Confirm email"** for instant sign-up without email confirmation.

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## How It Works

```
1. Sign in (email + password or magic link)
       ↓
2. Dashboard — see all your proposals
       ↓
3. Click "New Proposal"
       ↓
4. Fill in: client name, email, project description (1-2 paragraphs), price
       ↓
5. Claude Opus 4.6 generates a full proposal (~15 seconds)
       ↓
6. Preview → Save → Copy shareable link  (/p/xxxxxxxxxx)
       ↓
7. Send the link to your client (no account needed)
       ↓
8. Client reads proposal → draws e-signature → pays via Stripe
       ↓
9. You receive email notifications for sign + payment
       ↓
10. Dashboard updates to "Paid" 🎉
```

---

## Stripe Webhook (local development)

Install the [Stripe CLI](https://stripe.com/docs/stripe-cli), then run:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the `whsec_...` secret it prints and set it as `STRIPE_WEBHOOK_SECRET` in `.env.local`.

---

## Deploying to Netlify

1. Push this repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import from Git**
3. Select your repo — build settings are auto-detected from `netlify.toml`
4. Add all environment variables under **Site configuration → Environment variables**
5. Set `NEXT_PUBLIC_APP_URL` to your Netlify domain (e.g. `https://proposely.netlify.app`)
6. Add your Netlify URL to Supabase redirect URLs
7. Create a new Stripe webhook pointing to `https://your-app.netlify.app/api/stripe/webhook`

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | ✅ | Supabase service role key (server only) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | ✅ | Stripe publishable key |
| `STRIPE_SECRET_KEY` | ✅ | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | ✅ | Stripe webhook signing secret |
| `ANTHROPIC_API_KEY` | ✅ | Anthropic API key (Claude Opus 4.6) |
| `RESEND_API_KEY` | ☑️ | Resend key for email notifications |
| `RESEND_FROM_EMAIL` | ☑️ | Sender address for notification emails |
| `NEXT_PUBLIC_APP_URL` | ✅ | Your app's public URL (used for Stripe redirects) |

---

## License

MIT
