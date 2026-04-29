import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AuthForm from "@/components/auth/MagicLinkForm";

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) redirect("/dashboard");

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-neutral-900 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="font-semibold text-neutral-900 tracking-tight">Proposely</span>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full text-center space-y-10">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
              Proposals that<br />
              <span className="text-neutral-400">close deals.</span>
            </h1>
            <p className="text-lg text-neutral-500 leading-relaxed">
              Describe your project. Get a beautiful, AI-crafted proposal in seconds. Share a link. Get paid.
            </p>
          </div>

          <div className="bg-white border border-neutral-100 rounded-2xl p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <h2 className="font-semibold text-neutral-900">Sign in to your account</h2>
              <p className="text-sm text-neutral-400">No password needed. We&apos;ll email you a link.</p>
            </div>
            <AuthForm />
          </div>

          <div className="flex items-center justify-center gap-8 text-sm text-neutral-400">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-neutral-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              AI-generated
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-neutral-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              E-signature
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-neutral-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Stripe payments
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
