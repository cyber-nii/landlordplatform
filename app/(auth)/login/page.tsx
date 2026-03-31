"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: replace with real Supabase auth action
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  const handleMagicLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: replace with real Supabase auth action
    setTimeout(() => {
      setIsLoading(false);
      alert("Magic link sent to " + email);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl ambient-shadow overflow-hidden">
      {/* Card header — uses surface-container-low tonal shift, no border */}
      <div className="px-10 pt-10 pb-8 bg-surface-container-low">
        <h1 className="text-headline-sm text-on-surface">Welcome Back</h1>
        <p className="mt-2 text-sm font-medium text-on-surface/50 leading-relaxed">
          Sign in to manage your Ghanaian property portfolio
        </p>
      </div>

      {/* Card body */}
      <div className="px-10 pt-8 pb-10 space-y-8">
        <form onSubmit={handleSignIn} className="space-y-6">
          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-label-sm text-on-surface/60">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="name@example.com"
              autoComplete="email"
              className="flex h-12 w-full rounded-md bg-surface-container-high border-none px-4 text-sm text-on-surface placeholder:text-on-surface/30 transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-label-sm text-on-surface/60">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-[11px] font-bold text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              className="flex h-12 w-full rounded-md bg-surface-container-high border-none px-4 text-sm text-on-surface transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 h-12 px-6 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {isLoading ? <LoadingSpinner /> : "Sign in"}
          </button>
        </form>

        {/* No-Line Rule: tonal spacer instead of a <hr> */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-6 bg-surface-container-high rounded-full opacity-60" style={{ height: "1px", background: "transparent" }} />
          <span className="text-label-sm text-on-surface/30 whitespace-nowrap">
            Or continue with
          </span>
          <div className="flex-1" />
        </div>

        <button
          onClick={handleMagicLink}
          disabled={isLoading || !email}
          className="w-full flex items-center justify-center gap-2 h-12 px-6 bg-surface-container text-on-surface rounded-md text-label-sm hover:bg-surface-container-high transition-colors disabled:opacity-40"
        >
          Email me a login link
        </button>

        <p className="text-center text-sm text-on-surface/50">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-primary font-bold hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
