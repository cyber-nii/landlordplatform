"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  UserCheck,
  Banknote,
  AlertCircle,
  UserPlus,
  CheckCircle,
  AlertTriangle,
  PlusCircle,
  Send,
  TrendingUp,
  MapPin,
  Calendar,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

export default function DashboardPage() {
  const [showToast, setShowToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 3000);
  };

  const operations = [
    {
      id: 1,
      type: "New Lease: Ama Serwaa",
      details: "Unit 4B — Cantonments Plaza",
      status: "ONBOARDED",
      statusType: "success",
      date: "Oct 24, 2023",
      amount: "—",
      icon: UserPlus,
    },
    {
      id: 2,
      type: "Rent Paid: Kofi Appiah",
      details: "Unit 12 — Airport Residential",
      status: "VERIFIED",
      statusType: "success",
      date: "Oct 23, 2023",
      amount: "GH₵ 4,200",
      amountType: "success",
      icon: CheckCircle,
    },
    {
      id: 3,
      type: "Overdue: John Mensah",
      details: "Shop 01 — East Legon Mall",
      status: "PENDING",
      statusType: "error",
      date: "Oct 20, 2023",
      amount: "GH₵ 8,500",
      amountType: "error",
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="space-y-12">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-8 right-8 z-50 glass px-8 py-4 rounded-xl ambient-shadow text-on-surface font-bold text-sm">
          {showToast}
        </div>
      )}

      {/* ── Stat Cards ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Portfolio Value"
          value="GH₵ 4.2M"
          subValue="+12.5% vs last year"
          icon={Building2}
          trend="up"
        />
        <StatCard
          title="Occupancy Rate"
          value="94.2%"
          subValue="High performance"
          icon={UserCheck}
          status="success"
        />
        <StatCard
          title="Rent Collected (OCT)"
          value="GH₵ 128,400"
          subValue="82% of target reached"
          icon={Banknote}
          isSignature
        />
        <StatCard
          title="Active Compliance"
          value="18 / 20"
          subValue="2 items need attention"
          icon={AlertCircle}
          isUrgent
        />
      </div>

      {/* ── Body Grid ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

        {/* Main content */}
        <div className="lg:col-span-2 space-y-12">

          {/* Operations Overview */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-headline-sm text-on-surface">Operations Overview</h2>
              <Link
                href="/dashboard/ledger"
                className="flex items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                View Ledger <ChevronRight size={14} />
              </Link>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl ambient-shadow overflow-hidden">
              {/* Table header — tonal shift, no border */}
              <div className="grid grid-cols-12 bg-surface-container-low px-8 py-4">
                <div className="col-span-6 text-label-sm text-on-surface/40">Activity Details</div>
                <div className="col-span-2 text-label-sm text-on-surface/40">Status</div>
                <div className="col-span-2 text-label-sm text-on-surface/40">Date</div>
                <div className="col-span-2 text-label-sm text-on-surface/40 text-right">Amount</div>
              </div>

              {/* Rows — no dividers, spacing creates rhythm */}
              <div>
                {operations.map((op) => (
                  <div
                    key={op.id}
                    className="grid grid-cols-12 items-center px-8 py-6 hover:bg-surface-container-low transition-colors group"
                  >
                    <div className="col-span-6 flex items-center gap-4">
                      <div className="w-11 h-11 rounded-lg bg-surface-container-high flex items-center justify-center group-hover:bg-surface-container-lowest transition-all">
                        <op.icon
                          size={20}
                          className="text-on-surface/40 group-hover:text-primary transition-colors"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{op.type}</p>
                        <p className="text-xs text-on-surface/40 font-medium mt-0.5">{op.details}</p>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <StatusChip status={op.statusType} label={op.status} />
                    </div>
                    <div className="col-span-2 text-sm font-medium text-on-surface/50">
                      {op.date}
                    </div>
                    <div
                      className={`col-span-2 text-sm font-bold text-right ${
                        op.amountType === "success"
                          ? "text-secondary"
                          : op.amountType === "error"
                          ? "text-error"
                          : "text-on-surface/30"
                      }`}
                    >
                      {op.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Quick Action Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <QuickActionCard
              title="Add New Property"
              description="Expand your rental portfolio"
              icon={PlusCircle}
              onClick={() => triggerToast("Navigating to Add Property...")}
            />
            <QuickActionCard
              title="Send Notice"
              description="Bulk message all tenants"
              icon={Send}
              onClick={() => triggerToast("Opening Notice Composer...")}
            />
          </section>
        </div>

        {/* Right sidebar */}
        <div className="space-y-12">

          {/* Market Insight card */}
          <section className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow space-y-8">
            <h2 className="text-headline-sm text-on-surface">Market Insight</h2>

            <div className="relative aspect-[4/3] bg-primary rounded-xl overflow-hidden group">
              <div className="absolute inset-0 bg-signature-gradient opacity-90" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-base font-bold text-on-primary leading-snug">
                  Demand in Cantonments has risen by 15% this quarter.
                </p>
              </div>
              <div className="absolute top-4 right-4 text-on-primary/10 group-hover:scale-110 transition-transform">
                <TrendingUp size={64} strokeWidth={1} />
              </div>
            </div>

            {/* Data rows — no dividers, spacing only */}
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2">
                <span className="text-sm font-medium text-on-surface/40">Avg Rent (2BR)</span>
                <span className="text-sm font-bold text-on-surface">GH₵ 3,200</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm font-medium text-on-surface/40">Yield Target</span>
                <span className="text-sm font-bold text-secondary">8.2% p.a.</span>
              </div>
            </div>
          </section>

          {/* Upcoming events card */}
          <section className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-headline-sm text-on-surface">Upcoming</h2>
              <span className="px-3 py-1 bg-primary text-on-primary text-label-sm rounded-full">
                3 New
              </span>
            </div>

            <div className="space-y-6">
              <UpcomingItem
                month="NOV"
                day="01"
                title="Property Tax Due"
                location="Greater Accra Regional Office"
              />
              <UpcomingItem
                month="NOV"
                day="05"
                title="Maintenance: Roof"
                location="Spintex Heights Block A"
              />
            </div>

            <button className="w-full py-4 bg-surface-container-low text-on-surface/50 text-label-sm rounded-md hover:bg-surface-container transition-colors flex items-center justify-center gap-2">
              <Calendar size={14} /> Manage Calendar
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

/* ── Sub-components ──────────────────────────────────────────── */

function StatCard({
  title,
  value,
  subValue,
  trend,
  status,
  isSignature,
  isUrgent,
  icon: Icon,
}: {
  title: string;
  value: string;
  subValue: string;
  trend?: "up" | "down";
  status?: "success" | "error";
  isSignature?: boolean;
  isUrgent?: boolean;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
}) {
  if (isSignature) {
    return (
      <div className="bg-signature-gradient p-8 rounded-2xl ambient-shadow text-on-primary space-y-4 relative overflow-hidden group">
        <Icon
          size={56}
          strokeWidth={1}
          className="absolute -right-3 -top-3 text-on-primary/8 group-hover:scale-110 transition-transform"
        />
        <p className="text-label-sm text-on-primary/60">{title}</p>
        <div className="space-y-1">
          <h3 className="text-3xl font-bold text-on-primary" style={{ fontFamily: "var(--font-display)" }}>
            {value}
          </h3>
          <p className="text-xs font-medium text-on-primary/60">{subValue}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow space-y-4 relative overflow-hidden group">
      <Icon
        size={56}
        strokeWidth={1}
        className="absolute -right-3 -top-3 text-on-surface/5 group-hover:scale-110 transition-transform"
      />
      <p className="text-label-sm text-on-surface/40">{title}</p>
      <div className="space-y-1">
        <h3
          className="text-3xl font-bold text-on-surface"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {value}
        </h3>
        <div className="flex items-center gap-2">
          {trend === "up" && <ArrowUpRight size={13} className="text-secondary shrink-0" />}
          {isUrgent && <AlertTriangle size={13} className="text-error shrink-0" />}
          {status === "success" && <CheckCircle size={13} className="text-secondary shrink-0" />}
          <p
            className={`text-xs font-bold tracking-tight ${
              status === "success" || trend === "up"
                ? "text-secondary"
                : isUrgent
                ? "text-error"
                : "text-on-surface/40"
            }`}
          >
            {subValue}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusChip({ status, label }: { status: string; label: string }) {
  const styles =
    status === "success"
      ? "bg-secondary-container text-on-secondary-container"
      : "bg-error-container text-on-error-container";

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-label-sm ${styles}`}>
      {label}
    </span>
  );
}

function QuickActionCard({
  title,
  description,
  icon: Icon,
  onClick,
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-6 p-8 bg-surface-container-low rounded-2xl hover:bg-surface-container transition-all text-left group"
    >
      <div className="w-14 h-14 rounded-xl bg-surface-container-lowest flex items-center justify-center ambient-shadow group-hover:scale-110 transition-transform shrink-0">
        <Icon size={28} className="text-primary" strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-base font-bold text-on-surface" style={{ fontFamily: "var(--font-display)" }}>
          {title}
        </p>
        <p className="text-sm text-on-surface/40 font-medium mt-0.5">{description}</p>
      </div>
    </button>
  );
}

function UpcomingItem({
  month,
  day,
  title,
  location,
}: {
  month: string;
  day: string;
  title: string;
  location: string;
}) {
  return (
    <div className="flex items-center gap-4">
      {/* Date badge — tonal, no border */}
      <div className="flex flex-col items-center justify-center w-14 h-14 bg-surface-container-low rounded-lg shrink-0">
        <span className="text-label-sm text-on-surface/40 leading-none">{month}</span>
        <span className="text-lg font-bold text-on-surface leading-none mt-1">{day}</span>
      </div>
      <div>
        <p className="text-sm font-bold text-on-surface">{title}</p>
        <div className="flex items-center gap-1 text-on-surface/40 mt-0.5">
          <MapPin size={11} />
          <p className="text-xs font-medium leading-tight">{location}</p>
        </div>
      </div>
    </div>
  );
}
