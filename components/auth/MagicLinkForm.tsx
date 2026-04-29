"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

type Mode = "password" | "magic";

export default function AuthForm() {
  const [mode, setMode] = useState<Mode>("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handlePasswordSignIn(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();

    // Try sign in first, then sign up if user doesn't exist
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      // If login fails, try to create account
      const { error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      // Sign up succeeded — try signing in immediately
      const { error: retryError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (retryError) {
        setError("Account created — check your email to confirm, then sign in.");
        setLoading(false);
        return;
      }
    }

    // Success — Next.js will redirect via the server component
    window.location.href = "/dashboard";
  }

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });

    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    setSent(true);
  }

  if (sent) {
    return (
      <div className="text-center space-y-3">
        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto">
          <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <p className="font-medium text-neutral-900">Check your email</p>
          <p className="text-sm text-neutral-500 mt-1">
            We sent a magic link to <strong>{email}</strong>.<br />
            <span className="text-neutral-400">Open it on this laptop — not your phone.</span>
          </p>
        </div>
        <button
          onClick={() => { setSent(false); setEmail(""); }}
          className="text-sm text-neutral-400 hover:text-neutral-600 transition-colors"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Mode toggle */}
      <div className="flex rounded-xl border border-neutral-200 p-1 gap-1">
        <button
          type="button"
          onClick={() => { setMode("password"); setError(""); }}
          className={`flex-1 text-sm py-1.5 rounded-lg font-medium transition-colors ${
            mode === "password"
              ? "bg-neutral-900 text-white"
              : "text-neutral-500 hover:text-neutral-700"
          }`}
        >
          Email & password
        </button>
        <button
          type="button"
          onClick={() => { setMode("magic"); setError(""); }}
          className={`flex-1 text-sm py-1.5 rounded-lg font-medium transition-colors ${
            mode === "magic"
              ? "bg-neutral-900 text-white"
              : "text-neutral-500 hover:text-neutral-700"
          }`}
        >
          Magic link
        </button>
      </div>

      {mode === "password" ? (
        <form onSubmit={handlePasswordSignIn} className="space-y-3">
          <Input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
          <Input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            error={error}
          />
          <p className="text-xs text-neutral-400">
            New here? Just enter a password and we&apos;ll create your account.
          </p>
          <Button type="submit" loading={loading} className="w-full" size="lg">
            Continue
          </Button>
        </form>
      ) : (
        <form onSubmit={handleMagicLink} className="space-y-3">
          <Input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
            error={error}
          />
          <p className="text-xs text-neutral-400">
            Open the link on <strong>this laptop</strong>, not your phone.
          </p>
          <Button type="submit" loading={loading} className="w-full" size="lg">
            Send magic link
          </Button>
        </form>
      )}
    </div>
  );
}
