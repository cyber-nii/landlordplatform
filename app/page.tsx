import Link from "next/link";
import { Building2, ArrowRight } from "lucide-react";

/**
 * Root landing page — redirects authenticated users to /dashboard.
 * Serves as the public entry point for unauthenticated visitors.
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Top nav ────────────────────────────────────────── */}
      <header className="flex items-center justify-between h-20 px-10 bg-surface-container-lowest ambient-shadow">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary rounded-md flex items-center justify-center">
            <Building2 className="text-on-primary" size={18} strokeWidth={1.5} />
          </div>
          <span
            className="text-sm font-bold text-primary"
            style={{ fontFamily: "var(--font-display)" }}
          >
            RentTrack GH
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="h-10 px-6 text-label-sm text-on-surface/60 hover:text-primary transition-colors flex items-center"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="h-10 px-6 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors flex items-center"
          >
            Get started
          </Link>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center space-y-10">
        <div className="space-y-6 max-w-2xl">
          <h1
            className="text-display-lg text-on-surface"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Institutional Property Management for Ghana
          </h1>
          <p className="text-lg text-on-surface/50 font-medium leading-relaxed">
            Track rent payments, onboard tenants, and stay compliant with the 2026 Housing Reform
            Taskforce — all in one secure platform.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/signup"
            className="h-14 px-10 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            Start managing your portfolio <ArrowRight size={16} />
          </Link>
          <Link
            href="/login"
            className="h-14 px-10 bg-surface-container-lowest text-on-surface rounded-md text-label-sm ambient-shadow hover:bg-surface-container-low transition-colors flex items-center"
          >
            Sign in to your account
          </Link>
        </div>

        {/* Tonal stat strip — no borders */}
        <div className="w-full max-w-3xl mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { value: "GH₵ 4.2M", label: "Portfolio value tracked" },
            { value: "94%", label: "Average occupancy rate" },
            { value: "2026", label: "Housing reform compliant" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow space-y-2"
            >
              <p
                className="text-3xl font-bold text-primary"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </p>
              <p className="text-label-sm text-on-surface/40">{stat.label}</p>
            </div>
          ))}
        </div>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="bg-surface-container-low px-10 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-label-sm text-on-surface/30">
          © 2026 RentTrack GH. Built for Compliance.
        </p>
        <div className="flex gap-8 text-label-sm text-on-surface/30">
          <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
        </div>
      </footer>
    </div>
  );
}
