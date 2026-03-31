"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  ShieldCheck,
  Plus,
  HelpCircle,
  LogOut,
  Search,
  Bell,
  User,
} from "lucide-react";

const ROUTE_CONFIG: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Operations Overview", subtitle: "Real-time metrics" },
  "/dashboard/properties": { title: "Portfolio Overview", subtitle: "Residential assets" },
  "/dashboard/tenants": { title: "Tenant Directory", subtitle: "Management portal" },
  "/dashboard/ledger": { title: "Financial Ledger", subtitle: "Transaction history" },
  "/dashboard/compliance": { title: "Compliance Hub", subtitle: "Regulatory tracking" },
  "/dashboard/onboarding": { title: "Tenant Onboarding", subtitle: "Verification pipeline" },
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  const activeConfig =
    Object.entries(ROUTE_CONFIG).find(
      ([route]) => pathname === route || pathname.startsWith(`${route}/`)
    )?.[1] || { title: "Dashboard", subtitle: "Management system" };

  return (
    <div className="flex h-full overflow-hidden">
      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 bg-surface-container-lowest">
        <div className="flex flex-col flex-1 min-h-0">

          {/* Logo mark */}
          <div className="flex items-center h-24 px-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                <Building2 className="text-on-primary" size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-sm font-bold text-primary leading-tight tracking-tight"
                    style={{ fontFamily: "var(--font-display)" }}>
                  RentTrack GH
                </h1>
                <p className="text-label-sm text-on-surface/30 leading-none mt-0.5">
                  Property Management
                </p>
              </div>
            </div>
          </div>

          {/* Primary navigation */}
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            <SidebarLink
              href="/dashboard"
              label="Dashboard"
              icon={LayoutDashboard}
              active={pathname === "/dashboard"}
            />
            <SidebarLink
              href="/dashboard/properties"
              label="Properties"
              icon={Building2}
              active={pathname.startsWith("/dashboard/properties")}
            />
            <SidebarLink
              href="/dashboard/tenants"
              label="Tenants"
              icon={Users}
              active={pathname.startsWith("/dashboard/tenants")}
            />
            <SidebarLink
              href="/dashboard/ledger"
              label="Ledger"
              icon={FileText}
              active={pathname.startsWith("/dashboard/ledger")}
            />
            <SidebarLink
              href="/dashboard/compliance"
              label="Compliance"
              icon={ShieldCheck}
              active={pathname.startsWith("/dashboard/compliance")}
            />
          </nav>

          {/* Sidebar footer */}
          <div className="p-6 space-y-6">
            <button className="w-full h-12 bg-primary text-on-primary rounded-md text-label-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
              <Plus size={18} strokeWidth={2.5} /> New Unit
            </button>

            {/* Secondary links — no borders, just spacing */}
            <div className="space-y-1 pt-2">
              <Link
                href="/help"
                className="flex items-center gap-3 px-4 h-10 text-label-sm text-on-surface/40 hover:text-primary hover:bg-surface-container-low rounded-md transition-all"
              >
                <HelpCircle size={18} /> Help Center
              </Link>
              <Link
                href="/logout"
                className="flex items-center gap-3 px-4 h-10 text-label-sm text-on-surface/40 hover:text-error hover:bg-error-container/30 rounded-md transition-all"
              >
                <LogOut size={18} /> Log Out
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main Content Area ───────────────────────────────── */}
      <div className="flex flex-col flex-1 lg:pl-72">

        {/* Top navigation bar */}
        <header className="sticky top-0 z-10 flex items-center justify-between h-24 px-10 bg-surface-container-low/80 backdrop-blur-md">
          {/* Dynamic page title */}
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-primary tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}>
              {activeConfig.title}
            </h2>
            <p className="text-label-sm text-on-surface/30 leading-none">
              {activeConfig.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-6">
            {/* Search */}
            <button className="p-2 rounded-md text-on-surface/40 hover:text-primary hover:bg-surface-container transition-all">
              <Search size={20} />
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-md text-on-surface/40 hover:text-primary hover:bg-surface-container transition-all">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full" />
            </button>

            {/* User profile — tonal separation, NO border-l */}
            <div className="flex items-center gap-4 pl-6 ml-2 bg-surface-container rounded-xl px-4 py-2">
              <div className="flex flex-col items-end">
                <span className="text-sm font-bold text-primary leading-tight"
                      style={{ fontFamily: "var(--font-display)" }}>
                  Kwame Mensah
                </span>
                <span className="text-label-sm text-on-surface/30 leading-none">
                  Premium Landlord
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors">
                <User size={20} className="text-on-primary" />
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-8 sm:p-12 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function SidebarLink({
  href,
  label,
  icon: Icon,
  active = false,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 h-11 rounded-md text-sm font-semibold transition-all ${
        active
          ? "bg-surface-container text-primary"
          : "text-on-surface/50 hover:bg-surface-container-low hover:text-on-surface"
      }`}
    >
      <span
        className={`w-8 h-8 flex items-center justify-center rounded-md shrink-0 transition-colors ${
          active
            ? "bg-primary text-on-primary"
            : "bg-surface-container-high/60 text-on-surface/40"
        }`}
      >
        <Icon size={18} />
      </span>
      {label}
    </Link>
  );
}
