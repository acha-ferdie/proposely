import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendSignedEmail({
  ownerEmail,
  clientName,
  projectTitle,
  proposalUrl,
}: {
  ownerEmail: string;
  clientName: string;
  projectTitle: string;
  proposalUrl: string;
}) {
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || "proposals@proposely.app",
    to: ownerEmail,
    subject: `[Signed] ${projectTitle} — ${clientName}`,
    html: `
      <div style="font-family: -apple-system, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; color: #0a0a0a;">
        <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 16px;">Proposal signed ✓</h2>
        <p style="color: #525252; margin: 0 0 24px; line-height: 1.6;">
          <strong>${clientName}</strong> has signed the proposal for <strong>${projectTitle}</strong> and is ready to pay.
        </p>
        <a href="${proposalUrl}" style="display: inline-block; background: #0a0a0a; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 500;">
          View proposal
        </a>
      </div>
    `,
  });
}

export async function sendPaidEmail({
  ownerEmail,
  clientName,
  projectTitle,
  amount,
  currency,
}: {
  ownerEmail: string;
  clientName: string;
  projectTitle: string;
  amount: number;
  currency: string;
}) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: 0,
  }).format(amount);

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || "proposals@proposely.app",
    to: ownerEmail,
    subject: `[Paid] ${formatted} received — ${projectTitle}`,
    html: `
      <div style="font-family: -apple-system, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; color: #0a0a0a;">
        <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 16px;">Payment received 💰</h2>
        <p style="color: #525252; margin: 0 0 24px; line-height: 1.6;">
          <strong>${clientName}</strong> has paid <strong>${formatted}</strong> for <strong>${projectTitle}</strong>. Check your Stripe dashboard for payout details.
        </p>
      </div>
    `,
  });
}
