"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    setIsLoading(true);
    // TODO: replace with real Supabase auth action
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard/onboarding");
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const inputClass =
    "flex h-12 w-full rounded-md bg-surface-container-high border-none px-4 text-sm text-on-surface placeholder:text-on-surface/30 transition-all duration-150 focus:bg-surface-container-lowest focus:outline-none focus:ring-0 focus:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]";

  return (
    <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl ambient-shadow overflow-hidden">
      {/* Card header — tonal shift, no border */}
      <div className="px-10 pt-10 pb-8 bg-surface-container-low">
        <h1 className="text-headline-sm text-on-surface">Create Account</h1>
        <p className="mt-2 text-sm font-medium text-on-surface/50 leading-relaxed">
          Join RentTrack GH and start managing your properties efficiently
        </p>
      </div>

      {/* Card body */}
      <div className="px-10 pt-8 pb-10">
        <form onSubmit={handleCreateAccount} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-2">
            <label htmlFor="fullName" className="text-label-sm text-on-surface/60">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              required
              placeholder="Kofi Mensah"
              autoComplete="name"
              className={inputClass}
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          {/* Phone — Ghana prefix */}
          <div className="space-y-2">
            <label htmlFor="phone" className="text-label-sm text-on-surface/60">
              Phone Number
            </label>
            <div className="flex rounded-md overflow-hidden bg-surface-container-high transition-all duration-150 focus-within:bg-surface-container-lowest focus-within:[box-shadow:inset_0_-2px_0_0_var(--color-primary)]">
              <span className="inline-flex items-center px-4 text-on-surface/40 text-xs font-bold shrink-0 bg-surface-container-highest/40">
                +233
              </span>
              <input
                id="phone"
                type="tel"
                required
                placeholder="24 123 4567"
                autoComplete="tel"
                className="flex h-12 w-full bg-transparent border-none px-4 text-sm text-on-surface placeholder:text-on-surface/30 focus:outline-none focus:ring-0"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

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
              className={inputClass}
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-label-sm text-on-surface/60">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="new-password"
              className={inputClass}
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-label-sm text-on-surface/60">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              required
              autoComplete="new-password"
              className={inputClass}
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <div className="pt-3">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 h-12 px-6 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isLoading ? <LoadingSpinner /> : "Create account"}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-on-surface/50">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-bold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
